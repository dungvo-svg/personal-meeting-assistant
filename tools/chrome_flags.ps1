<#
.SYNOPSIS
  Make Chrome keep painting a covered window (0.13.17). Chromium stops painting a window's video when other windows fully cover it
  (native window occlusion), so the screen watcher captured black while the owner worked in other apps. The fix is the Chrome flag
  --disable-features=CalculateNativeWinOcclusion. Chrome is usually already running (one browser process for all profiles), so
  the flag only takes effect after Chrome is closed and opened again from a shortcut that carries it. This tool never closes,
  kills or restarts Chrome; it only reads process command lines and edits the .lnk shortcuts that start Chrome.
    -Check                          one JSON line {running, flagged, commandLine}
    -Setup [-DryRun] [-BackupDir d] add the flag to the user's Chrome shortcuts (Quick Launch/taskbar, Start menu, Desktop); backs each
                                    up first; and creates the user's own "Chrome - hop PMA" Start-menu shortcut that carries the flag
    -Undo -BackupDir d              put the backed-up shortcuts back and remove the created one
  Real machine 08/12: Chrome pinned to the taskbar from a running window has no .lnk (Windows keeps Chrome's own relaunch command),
  and the Start-menu/Public-desktop Chrome shortcuts are the machine's (admin only). So the dependable way in is a shortcut of the
  user's own: open Chrome from it once (and pin it), and every window of that Chrome keeps painting when covered.
  -Roots overrides the folders searched (tests point it at a temp folder). Output: one JSON object on stdout.
#>
param(
  [switch]$Check,
  [switch]$Setup,
  [switch]$Undo,
  [switch]$DryRun,
  [string]$BackupDir = '',
  [string[]]$Roots = @(),
  [string]$NewShortcutDir = '',   # where "Chrome - hop PMA.lnk" goes (default: the user's Start menu Programs; tests: a temp folder)
  [string]$ChromeExe = '',        # the Chrome to start (default: the installed one; tests: a fake path)
  [switch]$Library   # tests: define the functions and return
)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$script:Flag = 'CalculateNativeWinOcclusion'
$script:ChromeTail = '\Google\Chrome\Application\chrome.exe'

# Arguments of a shortcut with the flag added: $null when it is already there (nothing to change). An existing
# --disable-features=X becomes --disable-features=X,CalculateNativeWinOcclusion; otherwise the flag is appended.
function Merge-ChromeArgs([string]$arguments) {
  $a = if ($arguments) { $arguments } else { '' }
  if ($a -match ('--disable-features=[^\s"]*' + $script:Flag)) { return $null }
  if ($a -match '--disable-features=(?<v>[^\s"]+)') {
    $v = $Matches['v']
    return $a.Substring(0, $Matches.Index) + '--disable-features=' + $v + ',' + $script:Flag + $a.Substring($Matches.Index + $Matches[0].Length)
  }
  if ($a.Trim()) { return $a.TrimEnd() + ' --disable-features=' + $script:Flag }
  return '--disable-features=' + $script:Flag
}
# Does a Chrome browser-process command line carry the flag (a --disable-features value that lists it)?
function Test-ChromeFlagged([string]$commandLine) {
  return [bool]($commandLine -and $commandLine -match ('--disable-features=[^\s"]*' + $script:Flag))
}
function Get-DefaultRoots {
  $r = @()
  if ($env:APPDATA) {
    $r += (Join-Path $env:APPDATA 'Microsoft\Internet Explorer\Quick Launch')   # its User Pinned\TaskBar too (recursive)
    $r += (Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs')
  }
  $r += [Environment]::GetFolderPath('Desktop')
  return $r
}
# .lnk files under the roots whose target is the installed Chrome.
function Get-ChromeShortcuts([string[]]$roots) {
  $shell = New-Object -ComObject WScript.Shell
  $out = @()
  foreach ($root in $roots) {
    if (-not $root -or -not (Test-Path -LiteralPath $root)) { continue }
    foreach ($f in (Get-ChildItem -LiteralPath $root -Filter *.lnk -Recurse -File -ErrorAction SilentlyContinue)) {
      try { $l = $shell.CreateShortcut($f.FullName) } catch { continue }
      if ($l.TargetPath -and $l.TargetPath.EndsWith($script:ChromeTail, [StringComparison]::OrdinalIgnoreCase)) {
        $out += [pscustomobject]@{ path = $f.FullName; arguments = [string]$l.Arguments }
      }
    }
  }
  return $out
}
function Invoke-ChromeCheck {
  $procs = @(Get-CimInstance Win32_Process -Filter "Name='chrome.exe'" -ErrorAction SilentlyContinue | Where-Object {
      $_.CommandLine -and $_.CommandLine -notmatch '--type=' -and $_.ExecutablePath -and $_.ExecutablePath.EndsWith($script:ChromeTail, [StringComparison]::OrdinalIgnoreCase) })
  $flagged = @($procs | Where-Object { Test-ChromeFlagged $_.CommandLine }).Count -gt 0
  $first = if ($procs.Count) { $procs[0].CommandLine } else { $null }
  return @{ running = [bool]$procs.Count; flagged = $flagged; commandLine = $first }
}
$script:OwnName = 'Chrome - hop PMA.lnk'
function Invoke-ChromeSetup([string[]]$roots, [bool]$dry, [string]$backupDir, [string]$newDir = '', [string]$chromeExe = '') {
  if (-not $backupDir) { $backupDir = Join-Path $env:LOCALAPPDATA ('pma\chrome-lnk-backup\' + (Get-Date -Format 'yyyyMMdd-HHmmss')) }
  $changed = @(); $skipped = @(); $manifest = @(); $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'; $n = 0
  $shell = New-Object -ComObject WScript.Shell
  foreach ($s in (Get-ChromeShortcuts $roots)) {
    $new = Merge-ChromeArgs $s.arguments
    if ($null -eq $new) { $skipped += @{ path = $s.path; reason = 'already has the flag' }; continue }
    if (-not $dry) {
      New-Item -ItemType Directory -Force $backupDir | Out-Null
      $n++
      $bak = Join-Path $backupDir ([IO.Path]::GetFileNameWithoutExtension($s.path) + '.' + $stamp + '.' + $n + '.lnk')
      Copy-Item -LiteralPath $s.path -Destination $bak
      $manifest += @{ backup = $bak; original = $s.path }
      $l = $shell.CreateShortcut($s.path); $l.Arguments = $new; $l.Save()
    }
    $changed += @{ path = $s.path; before = $s.arguments; after = $new }
  }
  # The user's own shortcut with the flag (created once; found again later as an already flagged shortcut).
  $created = $null; $createSkipped = $null
  if (-not $newDir) { $newDir = if ($env:APPDATA) { Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs' } else { '' } }
  if (-not $chromeExe) {
    $found = @(Get-ChromeShortcuts $roots | ForEach-Object { $shell.CreateShortcut($_.path).TargetPath } | Where-Object { $_ -and (Test-Path -LiteralPath $_) })
    $chromeExe = if ($found.Count) { $found[0] } elseif ($env:ProgramFiles -and (Test-Path -LiteralPath (Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe'))) { Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe' } else { '' }
  }
  $own = if ($newDir) { Join-Path $newDir $script:OwnName } else { '' }
  if (-not $own) { $createSkipped = 'no Start menu folder' }
  elseif (-not $chromeExe) { $createSkipped = 'Chrome not found' }
  elseif (Test-Path -LiteralPath $own) { $createSkipped = 'already there' }
  else {
    if (-not $dry) {
      New-Item -ItemType Directory -Force $newDir | Out-Null
      $l = $shell.CreateShortcut($own); $l.TargetPath = $chromeExe; $l.Arguments = '--disable-features=' + $script:Flag
      $l.WorkingDirectory = Split-Path -Parent $chromeExe; $l.Description = 'Chrome for meetings: keeps painting a covered window (pma meet setup)'; $l.Save()
      New-Item -ItemType Directory -Force $backupDir | Out-Null
      $manifest += @{ created = $own }
    }
    $created = $own
  }
  if ($manifest.Count) {
    $mp = Join-Path $backupDir 'manifest.json'
    $old = if (Test-Path -LiteralPath $mp) { @(ConvertFrom-Json (Get-Content -LiteralPath $mp -Raw -Encoding UTF8) | ForEach-Object { $_ }) } else { @() }
    $all = @($old | ForEach-Object { if ($_.created) { @{ created = $_.created } } else { @{ backup = $_.backup; original = $_.original } } }) + $manifest
    [IO.File]::WriteAllText($mp, (ConvertTo-Json -InputObject @($all) -Compress), (New-Object Text.UTF8Encoding $false))
  }
  return @{ changed = $changed; skipped = $skipped; created = $created; createSkipped = $createSkipped; backupDir = $backupDir }
}
function Invoke-ChromeUndo([string]$backupDir) {
  $mp = Join-Path $backupDir 'manifest.json'
  if (-not $backupDir -or -not (Test-Path -LiteralPath $mp)) { throw 'NO_MANIFEST' }
  $restored = @(); $missing = @(); $removed = @()
  foreach ($m in @(ConvertFrom-Json (Get-Content -LiteralPath $mp -Raw -Encoding UTF8) | ForEach-Object { $_ })) {
    if ($m.created) { if (Test-Path -LiteralPath $m.created) { Remove-Item -LiteralPath $m.created -Force; $removed += $m.created }; continue }
    if (Test-Path -LiteralPath $m.backup) { Copy-Item -LiteralPath $m.backup -Destination $m.original -Force; $restored += $m.original }
    else { $missing += $m.backup }
  }
  return @{ restored = $restored; missing = $missing; removed = $removed; backupDir = $backupDir }
}
if ($Library) { return }

$rootList = if ($Roots.Count) { $Roots } else { Get-DefaultRoots }
# With -Roots (tests) the new shortcut goes to the first root, never to the real Start menu.
$ownDir = if ($NewShortcutDir) { $NewShortcutDir } elseif ($Roots.Count) { $Roots[0] } else { '' }
if ($Check) { $r = Invoke-ChromeCheck }
elseif ($Setup) { $r = Invoke-ChromeSetup $rootList ([bool]$DryRun) $BackupDir $ownDir $ChromeExe }
elseif ($Undo) { $r = Invoke-ChromeUndo $BackupDir }
else { [Console]::Error.WriteLine('use -Check, -Setup [-DryRun] or -Undo -BackupDir <dir>'); exit 2 }
[Console]::Out.WriteLine(($r | ConvertTo-Json -Compress -Depth 6))
