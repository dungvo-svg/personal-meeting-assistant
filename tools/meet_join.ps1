# Join a Google Meet call the way the owner would, before a meeting is recorded (0.13.14, owner 30/11: "các thao tác trên Chrome…
# bấm tham gia… là setup chuẩn bị ban đầu, công cụ cần làm được, không để người làm").
# What it does, through Windows UI Automation on the owner's own Chrome profile (no other browser, no remote debugging):
#   open the link in the chosen profile, turn the microphone and the camera OFF before joining, click "Join now" or "Ask to join",
#   report while the host has not let us in, close a Meet notice about the camera/microphone, turn captions on, keep the Meet tab
#   in front, and report what holds: in the call, microphone off, captions on.
# What it never does: turn the microphone (or camera) on, speak, type in the chat, record, invite, change settings or permissions,
# leave the call. Only buttons whose names are on the lists below are pressed.
# Output: one JSON object per line ({"event": …}); the last line is {"event":"result", …}.
param(
  [string]$Link = '',
  [string]$ProfileDir = '',
  [string]$Chrome = '',
  [int]$TimeoutSec = 180,
  [switch]$Probe,
  [switch]$Trace,
  [switch]$Library   # tests: define the pure functions below and return
)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes
Add-Type @'
using System; using System.Runtime.InteropServices; using System.Text;
public static class MeetWin {
  public delegate bool EnumProc(IntPtr h, IntPtr p);
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc f, IntPtr p);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c);
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h);
}
'@
function Emit([hashtable]$e) { [Console]::Out.WriteLine(($e | ConvertTo-Json -Compress -Depth 5)); [Console]::Out.Flush() }

# A Chrome tab (or window title, " - Google Chrome" taken off) that is this meeting: 'code' when the name holds the meeting code,
# 'titled' when it is a Meet tab named after a calendar event ("Meet - <event title>", real meeting 01/12: the code is
# not in the name, so the tab was never found and every retry opened one more tab) — that one is this meeting only if its page URL
# holds the code (Test-MeetUrl). Anything else: $null.
function Test-MeetTabName([string]$name, [string]$meetCode) {
  if (-not $name -or -not $meetCode) { return $null }
  $n = $name -replace '\s*[-–]\s*Google Chrome$', ''
  if ($n -like "*$meetCode*") { return 'code' }
  if ($n -match '^Meet\s*[-–]\s+\S') { return 'titled' }
  return $null
}
function Test-MeetUrl([string]$url, [string]$meetCode) { return [bool]($url -and $meetCode -and $url -match ('meet\.google\.com/' + [regex]::Escape($meetCode) + '(?:[/?#]|$)')) }
# What to do about captions in the call (0.13.17: captions sometimes ended "off" because the result was emitted after 3 tries while
# the page had not yet shown the change; running join again turned them on). 'done' = report now (captions on, tries used up, or
# nothing to press for too long); 'press' = the "turn on captions" button is there; 'menu' = open the captions menu; 'wait' = read the
# page again, do not report yet. A toggle is pressed only while the page shows its "turn on" name, so it is never pressed twice
# without the page showing the change.
function Get-CaptionStep([bool]$ccOn, [int]$tries, [bool]$hasOnButton, [bool]$hasMenu, [int]$waits, [int]$maxTries = 6, [int]$maxWaits = 8) {
  if ($ccOn -or $tries -ge $maxTries) { return 'done' }
  if ($hasOnButton) { return 'press' }
  if ($hasMenu) { return 'menu' }
  if ($waits -ge $maxWaits) { return 'done' }
  return 'wait'
}
if ($Library) { return }

$code = ([regex]::Match($Link, 'meet\.google\.com/([a-z]{3}-[a-z]{4}-[a-z]{3})')).Groups[1].Value
if (-not $code) { Emit @{ event = 'result'; ok = $false; error = 'NOT_A_MEET_LINK' }; exit 2 }

# Button names, Vietnamese and English Meet. Prefixes: Meet appends the shortcut ("Tắt micrô (CTRL + D)").
$MIC_OFF   = '^(Tắt micrô|Turn off microphone)'          # shown while the microphone is ON: pressing it turns it off
$MIC_ON    = '^(Bật micrô|Turn on microphone)'           # shown while it is OFF: never pressed
$CAM_OFF   = '^(Tắt máy ảnh|Turn off camera)'
$JOIN      = '^(Tham gia ngay|Join now|Yêu cầu tham gia|Ask to join)( mà không dùng (camera|máy ảnh)| without (camera|video))?$'  # camera off: "Tham gia ngay mà không dùng camera"
$LEAVE     = '^(Rời khỏi cuộc gọi|Leave call)'
$CC_ON     = '^(Bật phụ đề|Turn on captions)'
$CC_OFF    = '^(Tắt phụ đề|Turn off captions)'
$CC_MENU   = '^(Phụ đề và bản dịch|Captions and translations|Captions & translations)$'
$DISMISS   = '^(Đóng|Close|Dismiss|Đã hiểu|Got it|Bỏ qua)$'
$NOTICE    = '(máy ảnh|camera|micrô|microphone)'
$WAITING   = '(Đang yêu cầu tham gia|Asking to join|sẽ sớm cho bạn tham gia|should let you in soon|Đang chờ)'
$DENIED    = '(Bạn không thể tham gia|You can''t join|Ai đó trong cuộc gọi đã từ chối|denied your request|Yêu cầu tham gia của bạn đã bị từ chối)'

function Find-MeetWindows {
  $found = New-Object System.Collections.ArrayList
  [MeetWin]::EnumWindows({ param($h, $p)
    if ([MeetWin]::IsWindowVisible($h)) { $sb = New-Object System.Text.StringBuilder 512; [void][MeetWin]::GetWindowText($h, $sb, 512); $t = $sb.ToString()
      if ($t -match 'Google Chrome$') { [void]$found.Add(@{ hwnd = $h; title = $t }) } }
    return $true }, [IntPtr]::Zero) | Out-Null
  return $found
}
function Get-Elements($root, $type) {
  $cond = New-Object System.Windows.Automation.PropertyCondition([System.Windows.Automation.AutomationElement]::ControlTypeProperty, $type)
  try { return $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, $cond) } catch { return @() }
}
# A button pressed through UI Automation. A button the page has not enabled yet (the camera still starting) fails: false, and the
# loop tries again on a later tick.
function Press($el) {
  $p = $null
  try {
    if (-not $el.Current.IsEnabled) { return $false }
    if ($el.TryGetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern, [ref]$p)) { $p.Invoke(); return $true }
    if ($el.TryGetCurrentPattern([System.Windows.Automation.TogglePattern]::Pattern, [ref]$p)) { $p.Toggle(); return $true }
  } catch { Emit @{ event = 'press_failed'; button = $el.Current.Name; error = $_.Exception.GetType().Name } }
  return $false
}
# The page of the Meet tab (the Document element whose name is the meeting), not the browser window around it.
function Get-MeetPage($root) {
  foreach ($doc in (Get-Elements $root ([System.Windows.Automation.ControlType]::Document))) {
    $v = $null; $url = ''
    if ($doc.TryGetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern, [ref]$v)) { $url = $v.Current.Value }
    if ($url -like "*meet.google.com/$code*" -or $doc.Current.Name -like "*$code*" -or $doc.Current.Name -like 'Meet*') { return $doc }
  }
  return $null
}
# The URL of the page shown in a Chrome window (its Document element), '' when it cannot be read.
function Get-PageUrl($root) {
  foreach ($doc in (Get-Elements $root ([System.Windows.Automation.ControlType]::Document))) {
    $v = $null
    if ($doc.TryGetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern, [ref]$v) -and $v.Current.Value) { return [string]$v.Current.Value }
  }
  return ''
}
# The Chrome window whose tab list has this meeting, and that tab brought to the front. A tab named with the code is taken at once;
# a Meet tab named after a calendar event is taken only when its page URL holds the code (it is selected to read the URL, so only
# Meet tabs are ever brought to the front).
function Select-MeetTab {
  $titled = New-Object System.Collections.ArrayList
  foreach ($w in (Find-MeetWindows)) {
    $root = [System.Windows.Automation.AutomationElement]::FromHandle($w.hwnd)
    $front = Test-MeetTabName $w.title $code
    if ($front -eq 'code' -or ($front -eq 'titled' -and (Test-MeetUrl (Get-PageUrl $root) $code))) { return @{ hwnd = $w.hwnd; root = $root; title = $w.title } }
    foreach ($tab in (Get-Elements $root ([System.Windows.Automation.ControlType]::TabItem))) {
      $kind = Test-MeetTabName $tab.Current.Name $code
      if ($kind -eq 'code') {
        $p = $null; if ($tab.TryGetCurrentPattern([System.Windows.Automation.SelectionItemPattern]::Pattern, [ref]$p)) { $p.Select() }
        Start-Sleep -Milliseconds 400
        return @{ hwnd = $w.hwnd; root = $root; title = $w.title; switched = $true }
      }
      if ($kind -eq 'titled') { [void]$titled.Add(@{ w = $w; root = $root; tab = $tab }) }
    }
  }
  foreach ($c in $titled) {
    $p = $null; if ($c.tab.TryGetCurrentPattern([System.Windows.Automation.SelectionItemPattern]::Pattern, [ref]$p)) { $p.Select() } else { continue }
    Start-Sleep -Milliseconds 400
    if (Test-MeetUrl (Get-PageUrl $c.root) $code) { return @{ hwnd = $c.w.hwnd; root = $c.root; title = $c.w.title; switched = $true } }
  }
  return $null
}

# 1. The tab: an open one for this meeting, else the link opened in the chosen profile.
$tab = Select-MeetTab
if (-not $tab) {
  if (-not $Chrome) { $Chrome = (Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\chrome.exe' -ErrorAction SilentlyContinue).'(default)' }
  if (-not $Chrome -or -not (Test-Path $Chrome)) { Emit @{ event = 'result'; ok = $false; error = 'CHROME_NOT_FOUND' }; exit 3 }
  # One quoted string: Windows PowerShell 5.1 does not quote list items, and "Profile 9" split in two opens a new empty profile.
  $chromeArgs = ''; if ($ProfileDir) { $chromeArgs = '"--profile-directory=' + $ProfileDir + '" ' }; $chromeArgs += '"' + $Link + '"'
  Start-Process -FilePath $Chrome -ArgumentList $chromeArgs | Out-Null
  Emit @{ event = 'opened'; code = $code; profile = $ProfileDir }
}

$deadline = (Get-Date).AddSeconds($TimeoutSec)
$state = @{ ccTries = 0; ccWaits = 0; micAt = [datetime]::MinValue; camAt = [datetime]::MinValue; joinPressed = $false; micTurnedOff = $false; camTurnedOff = $false; ccTurnedOn = $false; noticesClosed = 0; waitingSaid = $false }
$last = $null; $toggled = $false
while ((Get-Date) -lt $deadline) {
  Start-Sleep -Milliseconds 1200
  $tab = Select-MeetTab
  if (-not $tab) { continue }
  if ([MeetWin]::IsIconic($tab.hwnd)) { [MeetWin]::ShowWindow($tab.hwnd, 9) | Out-Null }
  [MeetWin]::SetForegroundWindow($tab.hwnd) | Out-Null
  # Only the web page: the window's own buttons ("Đóng" closes the window, real test 30/11) are never looked at.
  $page = Get-MeetPage $tab.root
  if (-not $page) { continue }
  $buttons = @(Get-Elements $page ([System.Windows.Automation.ControlType]::Button))
  $names = @($buttons | ForEach-Object { $_.Current.Name } | Where-Object { $_ })
  $texts = @(Get-Elements $page ([System.Windows.Automation.ControlType]::Text) | ForEach-Object { $_.Current.Name } | Where-Object { $_ })
  if ($Probe) { Emit @{ event = 'probe'; title = $tab.title; buttons = $names; texts = @($texts | Select-Object -First 60) }; break }

  $inCall = [bool]($names | Where-Object { $_ -match $LEAVE })
  if (($texts + $names) | Where-Object { $_ -match $DENIED }) { Emit @{ event = 'result'; ok = $false; error = 'DENIED'; detail = 'người tổ chức không cho vào' }; exit 4 }

  # A Meet notice about the camera or microphone ("Không dùng được camera"): its close button, only when the notice text is there.
  if (($texts | Where-Object { $_ -match $NOTICE -and $_ -match '(Không|không|Can''t|can''t|blocked|chặn)' })) {
    foreach ($b in $buttons) { if ($b.Current.Name -match $DISMISS) { if (Press $b) { $state.noticesClosed++; Emit @{ event = 'notice_closed'; button = $b.Current.Name } }; break } }
  }
  # Microphone and camera OFF, before and after joining. Never the other way: each is a toggle, so one press per 4 seconds at most
  # (a press the page has not shown yet is never pressed again, which would turn it back on).
  $now = Get-Date
  foreach ($b in $buttons) {
    $n = $b.Current.Name
    if ($n -match $MIC_OFF -and ($now - $state.micAt).TotalSeconds -ge 4) { if (Press $b) { $state.micAt = $now; $state.micTurnedOff = $true; $toggled = $true; Emit @{ event = 'mic_off'; inCall = $inCall } } }
    elseif ($n -match $CAM_OFF -and ($now - $state.camAt).TotalSeconds -ge 4) { if (Press $b) { $state.camAt = $now; $state.camTurnedOff = $true; $toggled = $true; Emit @{ event = 'camera_off'; inCall = $inCall } } }
  }
  # The page changes after a toggle (the join button is renamed, briefly disabled): read it again before anything else.
  if ($toggled) { $toggled = $false; continue }
  if (-not $inCall) {
    $join = $buttons | Where-Object { $_.Current.Name -match $JOIN } | Select-Object -First 1
    $micIsOff = [bool]($names | Where-Object { $_ -match $MIC_ON })
    if ($Trace) { Emit @{ event = 'trace'; join = $(if ($join) { $join.Current.Name } else { $null }); micIsOff = $micIsOff; joinPressed = $state.joinPressed; n = $names.Count } }
    if ($join -and -not $state.joinPressed -and $micIsOff) {
      $label = $join.Current.Name
      if (Press $join) { $state.joinPressed = $true; Emit @{ event = 'join_pressed'; button = $label } }
      else { Emit @{ event = 'press_failed'; button = $label; error = 'NOT_ENABLED_OR_NO_PATTERN' } }
    } elseif ($join -and -not $micIsOff) { Emit @{ event = 'waiting_mic_state'; note = 'chưa thấy micrô ở trạng thái tắt; chưa bấm tham gia'; mic = @($names | Where-Object { $_ -match 'micr|microphone' }); since = ($now - $state.micAt).TotalSeconds } }
    if ($state.joinPressed -and -not $state.waitingSaid -and (($texts + $names) | Where-Object { $_ -match $WAITING })) {
      $state.waitingSaid = $true; Emit @{ event = 'waiting_host'; note = 'đang chờ người tổ chức cho vào' }
    }
    continue
  }
  # In the call: captions on, then done.
  $ccOn = [bool]($names | Where-Object { $_ -match $CC_OFF })
  if (-not $ccOn) {
    $cc = $buttons | Where-Object { $_.Current.Name -match $CC_ON } | Select-Object -First 1
    # Meet 2026: "Phụ đề và bản dịch" opens a small menu that holds "Bật phụ đề"; open it, the next tick presses the item.
    $menu = $buttons | Where-Object { $_.Current.Name -match $CC_MENU } | Select-Object -First 1
    $step = Get-CaptionStep $ccOn $state.ccTries ([bool]$cc) ([bool]$menu) $state.ccWaits
    if ($step -eq 'press') { if (Press $cc) { $state.ccTries++; $state.ccTurnedOn = $true; Emit @{ event = 'captions_on' }; Start-Sleep -Milliseconds 1500 }; continue }
    if ($step -eq 'menu') {
      $p = $null
      if ($menu.TryGetCurrentPattern([System.Windows.Automation.ExpandCollapsePattern]::Pattern, [ref]$p)) { $p.Expand(); $state.ccTries++; Emit @{ event = 'captions_menu' }; Start-Sleep -Milliseconds 1500; continue }
      $state.ccWaits++; continue
    }
    if ($step -eq 'wait') { $state.ccWaits++; continue }
  }
  $micOff = [bool]($names | Where-Object { $_ -match $MIC_ON })
  $title = $tab.title
  $state.Remove('micAt'); $state.Remove('camAt')
  Emit @{ event = 'result'; ok = $true; inCall = $true; captions = $ccOn; micOff = $micOff; front = ($title -like "*$code*"); code = $code; actions = $state }
  exit 0
}
if (-not $Probe) { $state.Remove('micAt'); $state.Remove('camAt'); Emit @{ event = 'result'; ok = $false; error = 'TIMEOUT'; joinPressed = $state.joinPressed; waitingHost = $state.waitingSaid; actions = $state } ; exit 5 }
