# Sổ quyết định

Revision v0.12.1 — 03/11/2026. Chỉ nội dung dưới nhãn OWNER_LOCKED là lựa chọn đã được người dùng chốt. Nội dung kỹ thuật do agent thiết kế phải giữ nhãn riêng.

## Nguồn quyết định

| Nguồn | Nội dung trong cuộc trao đổi |
| --- | --- |
| U1 | Yêu cầu tạo thư mục/dự án/Git repo riêng cho trợ lý cá nhân; có thể thay Claude bằng AGY hoặc Codex |
| U2 | Yêu cầu tiếp tục khóa tài liệu, cách dùng, định hình sản phẩm và kỹ thuật |
| U3 | Trả lời chọn host đầu tiên: “Claude desktop dùng được first” |
| U4 | Trả lời luồng dùng: “Chỉ bảng dịch trực tiếp trước, hỏi đáp làm sau” |
| U5 | Trả lời lưu dữ liệu: “Tự lưu lịch sử text trên máy; audio chỉ tạm thời” |
| U6 | Điều chỉnh mô hình: xây tools quanh trợ lý để nó kích hoạt tham gia hỗ trợ họp; nghĩ theo AGENTIC AI |
| U7 | Làm rõ tham gia họp: “Hỗ trợ cuộc họp đã mở: tự bật bộ tai, lấy ngữ cảnh và hiển thị dịch” |
| U8 | Yêu cầu dựng runtime vừa đủ để Claude hỗ trợ phiên họp chiều nay; cung cấp ảnh agenda |
| U9 | Làm rõ: “Chiêu nay chỉ có tiếng Việt không cần Phiên dịch” |
| U10 | Chọn nguồn phát Zoom: G243FW — âm thanh qua màn hình NVIDIA |
| U11 | Với đề nghị restart Claude/thu thử mẫu công khai, chọn “Tôi sẽ tự khởi động lại Claude sau” |
| U12 | 28/10: chọn chạy theo dõi họp Zoom qua Claude Code (MCP local), nguồn G243FW |
| U13 | 28/10: “khi tôi gửi link họp + nội dung thì nghe cho tôi sau đó có RAW + Summarize + task sau họp” |
| U14 | 28/10: bộ công cụ được giao cho người dùng không dùng Claude; audit và chỉnh sửa |
| U15 | 28/10: “update bộ nghe được tiếng hỗn hợp nhé VIỆT LÀO” |
| U16 | 28/10: trả lời 4 câu hỏi backlog: host Claude Desktop tab Code; micro ưu tiên nếu được; chỉ mã nguồn mở có cộng đồng; chỉ AI Claude, không AI/dịch vụ ngoài; họp dài không ngắt giữa chừng; không cồng kềnh, mọi thứ qua Claude; học có chọn lọc |
| U17 | 28/10: “sao không dựng và update đi nhỉ?” — làm ngay, áp dụng cho cuộc họp đang diễn ra |
| U18 | 28/10: “MCP là phương án ban đầu không phải phương án tốt nhất audit nhé” → duyệt “Làm M1–M6” |
| U19 | 30/10: “micro tôi mặc định nhé, luôn nghe đi nhưng làm sao bạn lấy đúng mic của zoom để khi tôi k bật thì nó cx k nghe”; phần chưa làm được thì đưa vào issue chờ thêm dữ liệu họp |
| U20 | 30/10 chiều, sau buổi thử thật trên Google Meet: “Gôm cả 3 đợt lại Plan và làm song song”; “Về mic thì biết tôi nói vào mic là được k phụ thuộc nền tảng”; Opus quyết kiến trúc, Sonnet làm; duyệt lưu âm thanh opt-in (B3) và màn hình chung có bản dịch (B1/B5) |
| U21 | 30/10: “Màn hình chung cho người dự → bỏ nó nhé vì ta đang họp trên session không phải một web nữa” |
| U22 | 31/10: “các đoạn là phần dịch theo dõi, còn wav phải ghi được đầy đủ” |
| U23 | 31/10, audit thiết kế: "có vẻ bạn đang làm sai thiết kế"; WAV là âm thanh thật cả buổi để audit/nghe lại, runtime ưu tiên không sót/ngắt; "đừng thiết kế nó giống như dịch vụ", Claude phải biết đang hỗ trợ ai, trạng thái, context; ba ngôn ngữ Việt/Thái/Lào, lỗi chủ yếu do thuật ngữ thiếu context; audit → plan → hỏi một lần → build → push |
| U24 | 31/10, trả lời câu hỏi: sống theo phiên họp, chuẩn bị context là việc chính, không thi đấu AI của Zoom/Meet; thêm tiếng Thái, đạt khi dịch ra Việt không đổi nghĩa; ghi từ lúc kích hoạt bắt đầu họp, cải tiến tới khi không thể mới bắt mở sớm; WAV giữ tới khi người dùng xoá; dừng khi gõ kết thúc; giữ hai phiên (dịch thô = "màn hình" share cho người dự, tổng hợp = chat với owner); micro khi mute vẫn ghi nhưng phân loại; dọn tài liệu |
| U25 | 31/10: "nghe lại dành cho bạn không phải cho người"; "đừng dùng màn hình như cách build thêm"; "claude ở phiên này dùng công cụ đó phục vụ cho tôi và phiên họp"; "sổ phiên thường là context trước họp"; kiểm qua lần họp tiếp theo, không tự kiểm mình; hỏi Fable như hỏi người giỏi, Opus độc lập; đem R2 A/B về dự án này, không hoàn thiện trong repo công khai |
| U26 | 31/10, sau buổi thử trên máy: "lô 60s là phải đảm bảo được toàn bộ cảnh họp liên tục ra gì chứ không phải chỉ đóng khung 60s"; "tôi chỉ /họp để bạn biết chuẩn bị vào nghe… ta không xây hệ thống riêng mà nó được sử dụng ngay trên máy này" |
| U27 | 01/11, qua phiên điều phối Codex (`OWNER-MIC-SHARE-DECISION.md`): "lời của anh lúc mic tắt không nhé vì phòng có khi nhiễu tiếng ồn k cần thiết hoặc âm thanh nhwungx người ngồi chung phòng"; với câu hỏi trạng thái không rõ (UNKNOWN): "đúng ẩn nhé" |
| U28 | 01/11, trong phiên này: "bạn sửa đi tôi duyệt cho" — duyệt thu hẹp luật cấm ghi file của dự án để mở 4 worktree `v5-*` cho bản 0.12 |
| U29 | 03/11 (sau họp thầu): 02:49Z chọn một phiên trung tâm, Sonnet tổng hợp và Haiku dịch chạy nền; 03:06:10Z: "hoặc có insight phân tích ngắn như tôi nói đấy thay vì mất3phút thì phải có một background task làm việc này nếu nó chặn phần tổng hợp ra giữa ... chạy ẩn thôi nhưng khi hỏi thì vẫn lôi ra được ... dịch thô cách cũ chạy nền không chạy ra session"; 03:31:27Z: cuộc họp phải tự chủ khi được kích hoạt, lệnh là việc của Agent chứ không phải của owner. Nguồn: phiên điều phối PMA (nnc-bidops-agent-78, personal-meeting-assistant-9e) chuyển lời và đối chiếu message gốc; phiên này không thấy trực tiếp |
| U30 | 03/11, trong phiên này, sau đề xuất có ý kiến Codex: "Giữ chặn, qua host" (câu hỏi: file nháp và owner.json đi đường nào khi Claude bị chặn ghi `.local`) |
| U31 | 10/11, trong phiên build, trả lời các phương án sau audit A1 (mất chữ cả file 10 phút): "tôi tưởng là công cụ ? còn skill chỉ là điều hướng tới công cụ"; "audit lại nhé lỗi này là lỗi về kiến trúc và cách làm"; "Phiên họp neo ở bắt đầu và kết thúc nhưng bộ công cụ tự ý tắt hoặc do thiết kế chưa update kịp với các quyết định"; chọn gộp sửa vào 0.12.1; sau audit: neo đầu "oke", quy trình vào công cụ "oke", "mở luôn fix merge thành 1 thể nhé" |
| U32 | 11/11, qua phiên BidOps HỌP rồi chọn trực tiếp trong phiên build: giữ nhánh "dòng lệnh pma + kỹ năng /hop", bỏ hướng MCP; chọn 1a (một dòng chính + thẻ lưu), 2a (xoá MCP, giữ thẻ), 3a (`pma doctor` gọi doctor.py); cho push lên github.com/dungvo-svg và cài kỹ năng chỉ đường cho BidOps; chưa cho gỡ đăng ký MCP trong `~/.claude.json` |
| U34 | 30/11, trong phiên build sau họp: "task và sumarize có gán mã nội bộ khá nhiều việc nên cần tiết giảm và đưa dạng nhìn như cách đã triển khai claude doc nhé (update Sumarize vs tasks bản public ra ngoài người đọc và nhiều người đọc giảm note nội bộ hoặc key kỹ thuật đối chiếu của App nhé)"; "lần sau tôi gửi link cho bạn cứ thế theo dõi làm rồi sau khi họp xong build là được" |
| U33 | 27/11, trong phiên build: "phụ đề để hỗ trợ thôi -> chúng ta cần xây dựng để nó tốt nhất có thể. vì sau này không có phụ đề thì sao, nên hiện tại có bản cho bạn đối chiếu"; cập nhật cách làm theo bản phương pháp mới (nghiên cứu/A-B trước khi khoá, đổi phạm vi thì làm phần nối tiếp giữ bằng chứng còn hợp, nghiệm thu theo tiêu chí và sản phẩm thật, không tự kiểm mình, các luồng độc lập chạy song song) |

Ảnh định hướng trong U1 và tài liệu b15f178 của repo AIOS chỉ cung cấp bối cảnh hai sản phẩm độc lập. Không nhập runtime, quyền phiên họp hoặc tiêu chí nghiệm thu của repo đó vào đây.

## Khóa theo chủ sản phẩm

| ID | Nguồn | Nội dung |
| --- | --- | --- |
| OWN-001 | U1 | Dự án/repository cá nhân độc lập AIOS |
| OWN-002 | U1 | Claude/AGY/Codex thay thế được theo lựa chọn người dùng |
| OWN-003 | U3 | Claude Desktop trước |
| OWN-004 | U4 | Bảng dịch trực tiếp trước, hỏi đáp sau |
| OWN-005 | U5 | Lưu text cục bộ mặc định; audio tạm |
| OWN-006 | U6 | Agent chủ động dùng tools; không thiết kế thành app gọi hàm dịch |
| OWN-007 | U7 | Hỗ trợ cuộc họp đã mở, không cần tự mở lời mời/Join trong V1 |
| OWN-008 | U8/U9 | Pilot hiện tại nghe tiếng Việt, không phiên dịch; tools/context/transcript phục vụ phiên chiều nay |
| OWN-009 | U13 | Người dùng gửi link Zoom + nội dung họp; trợ lý mở link và nghe. Thay phần “không tự mở lời mời/Join” của OWN-007: trợ lý được mở link người dùng gửi, người dùng vẫn tự bấm Join/Join Audio |
| OWN-010 | U13 | Sau họp có RAW transcript, Summary và Task |
| OWN-011 | U14 | Bộ công cụ dùng được với host không phải Claude (Codex, Antigravity…), cùng bộ MCP tools |
| OWN-013 | U16 | Host chính: Claude Desktop, tab Code (Claude Code) |
| OWN-014 | U16 | Chỉ Claude là AI; âm thanh/ASR/dịch dùng công cụ mã nguồn mở có giấy phép mở và cộng đồng, chạy trên máy; không AI hay dịch vụ ngoài Claude |
| OWN-015 | U16 | Claude theo dõi đến khi người dùng nói kết thúc/đóng; không ngắt giữa cuộc họp |
| OWN-016 | U16 | Không cồng kềnh: mọi thao tác qua Claude; bảng web chỉ là tùy chọn. Micro dùng khi được, không thì chỉ loa |
| OWN-012 | U15 | Bộ tai nghe cuộc họp nói lẫn tiếng Việt và tiếng Lào. Thay phần “chỉ tiếng Việt” của OWN-008; vẫn không phiên dịch |
| OWN-017 | U19, U20 | Micro “Tôi” luôn mở, không hỏi lại mỗi phiên, **không phụ thuộc nền tảng họp**: lời người dùng nói vào micro là “Tôi”, tiếng loa lọt vào bị bỏ. U20 thay phần “chỉ lấy tiếng khi micro Zoom bật” của U19 (bản 0.9.0 làm mất hết lời người dùng trên Google Meet) |
| OWN-018 | U20, U22 | Âm thanh được lưu trên máy, tự xoá sau số ngày đặt (mặc định 7). Thay một phần OWN-005 “audio tạm”. U22: **lưu mặc định** (tắt bằng `pma listen --no-save-audio` hoặc `PMA_SAVE_AUDIO=0`), vì các đoạn chữ chỉ để theo dõi/dịch còn WAV phải đủ; `--save-audio` còn nhận nhưng không còn tác dụng |
| OWN-020 | U22 | Khi ngừng nghe (pause/stop), tự ghép file loa + micro của lượt đó thành `<lượt>-mix.wav` (16 kHz) để `pma replay`: ứng dụng họp không phát lại giọng người dùng ra loa nên file loa thiếu lời “Tôi”. Micro chỉ được cộng vào ở những khoảng 0,1 s đúng là giọng người dùng (cùng luật với bộ tai); ghép chạy tiến trình riêng, không làm chậm pause/stop |
| OWN-019 | U20, U21 | Không có màn hình chung/trang web cho người dự: theo dõi họp trong phiên Claude. Bản dịch Lào→Việt do Claude viết ngay trong phiên, ghi rõ “(Claude dịch)” và lưu vào RAW |
| OWN-021 | U24 | Sống theo phiên họp: không có tiến trình chờ sẵn khi không họp; Claude dùng công cụ phục vụ owner và cuộc họp; việc chính là chuẩn bị context trước họp. Hạ ưu tiên OWN-002/OWN-011 (host khác) |
| OWN-022 | U23, U24 | WAV là âm thanh thật cả buổi (hộp đen), ghi từ `pma start` tới khi owner gõ kết thúc; runtime ưu tiên không sót/ngắt; nghe real-time được phép thiếu nhưng phải báo. Thay OWN-005 |
| OWN-023 | U24 | WAV giữ tới khi người dùng tự xoá. Thay phần tự xoá 7 ngày của OWN-018 |
| OWN-024 | U25 | Nghe lại là việc của Claude: chưa nghe rõ thì tự nghe lại từ WAV hoặc đánh dấu `[chưa nghe rõ]`, không đoán |
| OWN-025 | U24, U25 | Hai phiên khi họp: dịch thô (Haiku, effort low, lô 15 s) là "màn hình" owner share cho người dự; tổng hợp (Sonnet, lô 60 s) chat với owner. Không build màn hình/trang web. Giữ OWN-019. **Phần "phiên dịch thô hiện ra để share" đã thay bởi OWN-031**; hai vai logic giữ nguyên |
| OWN-026 | U23, U24 | Ba ngôn ngữ Việt/Lào/Thái (Tai-Kadai). Đạt khi người nói Lào mà máy ra chữ Thái, dịch ra tiếng Việt không đổi nghĩa. Thay OWN-012 |
| OWN-027 | U24 | Micro "Tôi" khi mute vẫn ghi nhưng phân loại: mic bật / mic tắt (nói riêng) / không rõ |
| OWN-028 | U24 | Kết thúc phiên khi owner gõ kết thúc trong chat; học câu chào cuối buổi sau khi có thêm buổi họp |
| OWN-029 | U26 | Phiên tổng hợp giữ **bức tranh cả cuộc họp** liên tục (đang bàn, diễn tiến, đã chốt, việc–người–hạn, câu hỏi mở, chỗ chưa nghe rõ), viết lại sau mỗi lô, không chỉ tóm khung 60 s; owner chỉ gõ `/hop`, mọi thứ chạy ngay trên máy và trong phiên Claude |
| OWN-030 | U27 | Lời trên micro "Tôi" khi **mic tắt** hoặc **không rõ trạng thái** không được đưa tới phiên dịch thô đang share: không chữ gốc, không phương án `↳`, không bản dịch, không trích lại. Tiếng loa (người dự khác, âm hệ thống) vẫn nghe và dịch bình thường. Không đổi WAV/RAW/ghi âm (OWN-022, OWN-023, OWN-027); không suy ra quyền lưu thêm hay danh tính người nói |
| OWN-031 | U29 | Một phiên trung tâm (`/hop`) xúc tiến cuộc họp, tổng hợp, trả lời owner. Dịch thô (vai `dich`) tuỳ chọn, chạy nền, không mở phiên chat hiện ra; bản dịch lưu và đọc khi được hỏi. Phân tích dài chạy nền, không chặn tổng hợp. Owner nói ý định (bắt đầu, hỏi, sửa, kết thúc); lệnh và tiến trình là việc của agent. Giữ OWN-027 (micro ghi), OWN-030 (mic tắt/không rõ không tới vai dịch) |
| OWN-032 | U30 | Giữ chặn Claude ghi file vào `.local` (drafts, context, runtime). Nội dung nháp của cuộc họp đi qua host (`pma … --file -` từ stdin, hoặc tham số trực tiếp); host là nơi lưu chính. `owner.json` tạm bỏ; tên chủ chỉ là thông tin, không cấp quyền |
| OWN-033 | U31 | Công cụ là một thể thống nhất: quy trình họp nằm trong công cụ và đi cùng phiên bản của nó (`pma guide`, `guide/hop.md`); kỹ năng `hop` ở mọi dự án chỉ là vài dòng chỉ đường tới đó, không chép quy trình |
| OWN-034 | U31 | Phiên họp neo ở lúc owner bắt đầu và lúc owner kết thúc: không đường nào trong công cụ tự kết thúc cuộc họp, tự tắt nghe, bỏ cuộc khi bộ ghi/bộ nghe chết, hay bỏ âm thanh không báo. Dừng host (`pma shutdown`, tín hiệu) không kết thúc cuộc họp. Mỗi quyết định này có kiểm thử giả (tests/no_self_stop.test.mjs). Neo đầu giữ như OWN-021/OWN-022: bắt đầu từ `pma start`, không có tiến trình chờ sẵn. Thực hiện OWN-015, OWN-022, OWN-028 |
| OWN-035 | U32 | Bỏ MCP: công cụ chỉ có CLI `pma` (qua host /rpc) và kỹ năng `hop`. Xoá `src/server.ts`, `tools/install_claude.py`, `tools/mcp_config.py`, `tools/probe.mjs`, thư viện MCP; mã cuối ở thẻ `archive/mcp-adapter-0.12.1`. Thay OWN-011 và phần MCP của OWN-002. Một lệnh kiểm môi trường `pma doctor` cho mọi máy |
| OWN-036 | U33 | Phụ đề Google Meet (và mọi bản nghe của bên thứ ba) chỉ là **hỗ trợ và bản đối chiếu**. Máy nghe của công cụ phải tự đúng nhất có thể khi không có phụ đề: mỗi lỗi phụ đề chỉ ra (mất câu, nghe sai tên, xếp nhầm ngôn ngữ) được đo trên dữ liệu thật rồi sửa ở máy nghe; cách dùng phụ đề trực tiếp (tên người nói, chọn lại ngôn ngữ) là lớp phụ, không được thay cho việc sửa máy nghe. |
| OWN-038 | U34 | Sau mỗi buổi họp có **biên bản cho người đọc** (`BIEN-BAN.md`): cùng nội dung SUMMARY/TASKS nhưng lời thường, việc theo bảng Người · Việc · Hạn, không mã nội bộ (#id, mã mục, cách nghe, khoá đối chiếu App). SUMMARY/TASKS vẫn là bản của chủ máy để đối chiếu và lên App. |
| OWN-037 | U33 | Cách làm: việc chưa rõ đi qua nghiên cứu/A-B trước khi khoá; bản mới là phần nối tiếp của bản trước, giữ bằng chứng còn hợp; nghiệm thu theo tiêu chí ghi trước và sản phẩm thật (họp thật, WAV), không lấy test của chính người làm làm nghiệm thu; luồng độc lập không chờ nhau; kết quả chưa rõ thì đọc lại trước khi thử lại. |

U10 là lựa chọn nguồn cho phiên hiện tại, không mặc định mọi máy. U11 là ranh giới vận hành lần này: không restart Claude hoặc thực hiện đề nghị thu thử thay người dùng. Claude đã ghi đè lần chỉnh config khi còn chạy; installer hiện yêu cầu app đóng trước khi apply. Host/device acceptance vẫn chờ. Hỏi đáp/ghi chú trong Claude khi người dùng yêu cầu là hỗ trợ theo scope pilot, không phải đã hoàn thành giao diện hỏi đáp hoặc V1 phiên dịch.

## Baseline kỹ thuật do agent lập

| ID | Lựa chọn ENGINEERING_BASELINE | Lý do / điều kiện xem lại |
| --- | --- | --- |
| ENG-01 | Local MCP tools là đường tích hợp Claude Desktop đầu tiên để chứng minh | Có đường desktop extension được công bố; kiểm tra host thật trước khi gọi là khả dụng |
| ENG-02 | TypeScript/Node cho tool server và bảng web cục bộ; đóng gói extension sau phép thử | Một hệ ngôn ngữ cho tool và panel; phiên bản SDK/runtime được pin khi triển khai |
| ENG-03 | ~~Bảng web chỉ bind loopback~~ — **đã thay** bởi ENG-29 (0.12 gỡ bảng web). Text/history vẫn thuộc máy người dùng | Phục vụ một người và không cần dịch vụ AIOS |
| ENG-04 | Agent điều phối nhiệm vụ; tools giữ state, resource bounds và STOP độc lập | Agent bận không được làm tai dừng đọc hoặc làm mất quyền dừng của người dùng |
| ENG-05 | Text lưu bền theo session; audio tạm có giới hạn và cleanup khi hết phiên/crash | Thực hiện OWN-005; dung lượng/TTL cụ thể cần phép đo trước khi bật capture |
| ENG-06 | Phiên bản snapshot tài liệu + SHA-256 + lịch sử Git | Phát hiện tài liệu bị đổi ngoài revision; không phải khóa bất biến hoặc bằng chứng sản phẩm |
| ENG-07 | Windows là máy kiểm chứng đầu tiên theo workspace hiện tại | Mở rộng OS sau; không suy từ Windows thành đã hỗ trợ mọi máy |
| ENG-08 | Pilot VI dùng faster-whisper small CPU int8, PyAudioWPatch, audio RAM và SQLite text | Công cụ nhận dạng hỗ trợ agent; không có backend dịch; test file công khai chưa là device/Human UAT |
| ENG-09 | Node 24.14.0 + SDK 1.32.2 + dependency/model locks; PyAV 16.0.1 | Pin PyAV sau lỗi decode API ở 19.0.2; không auto-download model trong cuộc họp |
| ENG-10 | Loopback có đo mức âm khi liệt kê nguồn và phát im lặng giữ khung âm khi nghe; tràn bộ đệm không làm dừng phiên | 28/10 G243FW không nhận khung âm nào vì Zoom phát ra Realtek; loopback WASAPI không có khung khi thiết bị im lặng |
| ENG-11 | RAW.md do tool ghi khi kết thúc; SUMMARY.md/TASKS.md do agent của host viết và lưu qua tool, bắt buộc source ID; file chỉ lưu cục bộ | Thực hiện OWN-006/OWN-010: không gọi thêm LLM/API; host nào cũng dùng được (OWN-011) |
| ENG-13 | Mỗi đoạn âm chọn vi hoặc lo (chỉ so hai ngôn ngữ của phiên), dò trong cùng lượt mã hóa; ngôn ngữ ngoài phiên mới chạy lại; gắn nhãn ngôn ngữ từng đoạn; cờ khi tiếng Lào bị ghi bằng chữ Thái | 28/10: whisper small viết tiếng Lào bằng chữ Thái; chất lượng tiếng Lào cần model/ASR khác và phép đo trên mẫu Lào trước khi dựa vào nội dung |
| ENG-14 | Stop hook Claude Code theo project (`.claude/settings.local.json` → `tools/meeting_stop_hook.mjs`) chặn kết thúc lượt khi phiên họp còn chạy; chỉ áp dụng cho phiên đã gọi hearing_start/source_next | Thực hiện OWN-015; 28/10 phải nhắn “tiếp tục theo dõi” ~12 lần |
| ENG-15 | `source_select` cho agent cấp quyền nguồn loa sau khi người dùng đồng ý trong chat; micro bị từ chối ở tool này | Thực hiện OWN-016; thay quyền chỉ-trên-bảng của bản 0.2/0.3 |
| ENG-16 | Quá tải ASR: giữ khối tới 30 s rồi ghi khoảng trống rõ ràng thay vì dừng bộ thu; câu ảo/lặp từ gắn cờ, không xóa | 28/10 một lần ASR_BACKLOG_LIMIT làm dừng phiên |
| ENG-17 | **Đã thay** bởi host sống theo phiên họp (OWN-021, 0.11); phần còn giữ: CLI `pma` + skill `hop` + Monitor trên `pma follow`, MCP chỉ là lớp chuyển tiếp. Bản gốc: lõi là dịch vụ nghe chạy nền một bản mỗi máy + CLI `pma` + skill `hop` + Monitor trên `pma follow`; MCP chỉ là lớp chuyển tiếp | Audit 28/10 (E1–E6): server mỗi phiên làm hỏng trạng thái phiên khác, bộ thu chết theo host, chỉ kéo được không đẩy được, 233 lần hỏi vòng/1,5 giờ |
| ENG-18 | Tiếng Lào: Whisper small nhận diện vi/lo (th tính là lo), đoạn Lào sang BuzzASR/lao (MIT) trên CUDA; model Lào không chạy trên CPU khi họp trực tiếp | FLEURS 28/10: CER Lào 100,2% → 36,3%, chữ Thái → chữ Lào; nhận diện ngôn ngữ 100% trên 80 clip. Đáp ứng OWN-014 (mã nguồn mở, chạy trên máy) |
| ENG-19 | GPU: Whisper large-v3-turbo là model chính (nhận diện vi/lo + tiếng Việt); PhoWhisper-large chỉ là tùy chọn `vi` | FLEURS vi 4,8% (small 9,9%); PhoWhisper-large 3,9% nhưng trên họp thật đọc số thành chữ, mất viết hoa/viết tắt, 5,4 GB VRAM |
| ENG-20 | Micro “Tôi” (0.10): bỏ đọc nút mute (UI Automation) của 0.9.0. `tools/mic_in_use.ps1` (Core Audio, chỉ đọc) tìm micro mà ứng dụng họp (Zoom, trình duyệt, Teams…) đang giữ, kiểm lại mỗi 30 s và báo khi đổi, không đổi giữa chừng; không có thì micro mặc định Windows. `mic_is_own_voice` bỏ tiếng loa lọt vào | Thực hiện OWN-017 (U20); 0.9.0 cho `NO_MEETING` trên Google Meet. Hệ quả chấp nhận: lời nói khi đang tắt mic trong Zoom/Meet vẫn vào “Tôi” |
| ENG-21 | Model Lào BuzzASR bị CTranslate2 coi là English-only (vocab 53.474), `language='lo'` thành `<|en|>` từ 0.6 tới 0.9; 0.10 bọc model để giữ `<|lo|>`, đo lại FLEURS | Xác minh 30/10 bằng `model.is_multilingual == False` và cảnh báo của faster-whisper |
| ENG-22 | `pause` giữ worker và model trong máy (vòng lặp chờ nguồn mới); `modelLoadSeconds` chỉ tính thời gian nạp, thời gian chờ nguồn tách thành `waitedForSourceSeconds` | Buổi 30/10: quãng trống ~55 s sau pause; “nạp 1.273 s” thực ra là chờ họp |
| ENG-23 | Bản dịch Claude lưu bảng `translations` qua `pma translate`, chỉ cho đoạn `lo` của phiên đang mở, ghi vào RAW dưới đoạn Lào. Trang `/live` (agent D làm) đã bỏ theo U21 | Thực hiện OWN-019 không thêm AI ngoài Claude |
| ENG-24 | 0.11: bộ ghi riêng `tools/recorder.py` (không model) ghi loa + micro thành khúc 10 phút + `timeline.jsonl` (giờ thật ↔ mẫu, mất mẫu, đổi thiết bị, trạng thái micro); sống khi host chết, chỉ dừng khi có `stop`/file `STOP`/trần 12 giờ; ghép `meeting-mix.wav` theo giờ thật | Audit 31/10: 13 điểm mất âm vì bản ghi chung tiến trình với ASR |
| ENG-25 | 0.11: bộ nghe đọc WAV của bộ ghi (`--follow`) từ giây 0, đuổi kịp; lỗi ASR một đoạn thành khoảng trống rồi chạy tiếp; `stop` đọc nốt; `--recheck` nhận dạng lại một khoảng giờ thật, trả các phương án vi/lo/th | Nạp model không còn làm mất lời; nghe lại cho Claude (OWN-024) |
| ENG-26 | 0.11: nhãn micro theo `tools/mic_state.ps1` (UI Automation đọc nút micro Zoom và Meet trong Chrome/Edge, chỉ đọc) + `pma me --on/--off/--auto`; gắn `MIC_STATE_ON/OFF/UNKNOWN` cho đoạn "Tôi" | OWN-027; Meet cần kiểm ở họp thật |
| ENG-27 | 0.11: context trước họp `pma brief` (≤ 2 KB: tôi là ai, người dự, mục tiêu, thuật ngữ, một dòng tình trạng), `pma participants`, `.local/context/owner.json` | OWN-021 |
| ENG-12 | `meeting_open` chỉ nhận link Zoom, dựng lại URL từ phần đã kiểm tra, không lưu passcode; chế độ test không mở Zoom | Thực hiện OWN-009 mà không đưa chuỗi tùy ý tới trình mở URL của hệ điều hành |
| ENG-28 | 0.12: lọc chia sẻ ở **host** trước khi giao cho mọi vai khác `chinh` (`next`, `read --as`). Một dòng chỉ được giao khi: nhập tay/khoảng trống; dòng loa có nguồn gốc nghe trực tiếp `SOURCE_LIVE_FOLLOW` (host gắn lúc ingest theo worker của nó); dòng micro có `MIC_SHARE_OK` (bộ nghe chỉ gắn khi **cả đoạn** là mic bật, không theo đa số). Dòng ẩn mất cả chữ lẫn `↳`; con trỏ vẫn đi qua. Replay file trộn không được giao (kênh loa của file trộn có thể chứa giọng owner). `as` là quy ước định tuyến, không phải ranh giới bảo mật | Thực hiện OWN-030; review độc lập S4 01/11 (5 điểm) |
| ENG-29 | 0.12: gỡ bảng web cũ (`web/index.html`, `GET /`, cookie, `/api/*`, SSE, `panel.json`); mọi đường ngoài `/rpc` trả 404. Nhập chữ tay giữ nguyên bằng `pma say --text` (RPC `manual`, nguồn `operator_text`, RAW ghi "nhập tay"); probe/doctor/stop hook dùng `/rpc` | OWN-019/OWN-025: không có màn hình nào ngoài phiên Claude; giữ chức năng trước khi gỡ |
| ENG-30 | 0.12: `follow` tin cậy hơn mà bề mặt model không đổi: con trỏ vai = chỗ đã **in** (`ack`), không phải chỗ đã xin; một tiến trình một vai (`lease`, hết hạn 90 s; MCP không lease thì không đổi tiến độ của vai đang có người giữ); `release` khi thoát; vai share bật lại chỉ chiếu lại 40 dòng gần nhất (phần cũ in `BỎ QUA`, không nội dung); `pma picture` lưu lại cùng nội dung không tạo bản mới. Tiến độ: xem ENG-31 | Lỗi thật trên HEAD 0.11 (G1/G2/G3/G5); G6, G9–G12 của pilot không đưa lại |
| ENG-31 | 0.12.1: tiến độ từng vai (`cursor` đã ack, `at`) ghi thêm vào bảng SQLite `followers`. Host mới nhận lại cuộc họp còn ghi (bộ ghi sống) thì mỗi vai đọc tiếp từ con trỏ đã lưu; không khôi phục nhịp tim hay lease, nên tiến trình follow còn chạy giành lại vai ngay ở lần gọi sau và Stop hook không coi có người đọc cho tới lúc đó. Cuộc họp mới bắt đầu không có vai nào | Giới hạn còn mở của 0.12.0 ("tiến độ follower không bền qua host restart"), nghiên cứu cursor 31/10 (con trỏ đã commit theo vai) |
| ENG-32 | 0.12.1: CLI và MCP adapter gọi host qua `node:http` thay cho `fetch`; mỗi lệnh chỉ bị giới hạn bởi thời gian của chính nó (recheck 15 phút, stop 20 phút) | `fetch` bỏ chờ sau 300 s không có header (`UND_ERR_HEADERS_TIMEOUT`), gây "fetch failed" ở `pma recheck` trong họp thầu 03/11 |
| ENG-33 | 0.12.1: bộ nghe đang `LISTENING` mà 90 s không gửi dòng nào thì host báo `asrStalledSeconds`, `follow` in `BỘ NGHE ĐỨNG`; chỉ báo, không tự dừng/khởi động lại bộ nghe hay bộ ghi | Họp thầu 03/11: host thử thứ hai làm đầy GPU, bộ nghe đứng ~20 phút mà status vẫn báo trễ 1,2 s |
| ENG-34 | 0.12.1: bức tranh cuộc họp (`pma picture`) tối đa 30.000 ký tự; ghi chú khác vẫn 8.000 | Họp thầu 03/11: họp 30 phút đã chạm 8.000 |
| ENG-35 | 0.12.1: `summary`, `tasks`, `raw`, `recheck`, `coverage` không kèm `--session` lấy cuộc họp đang mở, nếu không có thì cuộc họp gần nhất; lệnh khác báo `NO_OPEN_SESSION` bằng lời | Họp thầu 03/11: sau `pma stop` host mới không có cuộc họp, `pma summary` báo lỗi zod khó hiểu |
| ENG-36 | 0.12.1: khoá máy toàn cục (`runtime.lock` ngoài mọi checkout): một host lấy trước khi prepare (không phải fixture), select, listen, replay, reattach và recheck; host khác bị `RUNTIME_BUSY`. Khoá không hết hạn theo giờ; hết hiệu lực khi PID chết hoặc giờ khởi động PID khác; host chết mà bộ ghi/bộ nghe còn sống thì chỉ host cùng thư mục dữ liệu nhận lại | Họp thầu 03/11: host thử thứ hai ghi trùng loa và làm đầy GPU |
| ENG-37 | 0.12.1: `pma status`, MCP `session_status` và việc MCP adapter khởi động không tự bật host; không có host thì báo `NOT_RUNNING` và ai giữ máy | 03/11: một lệnh status từ phiên khác đã bật host |
| ENG-38 | 0.12.1: `committed` theo vai, tính từ đầu ra đã lưu (bức tranh cho `chinh`, bản dịch cho vai dịch), liền mạch, không vượt chỗ đã giao; lưu lỗi không tiến; follow bật lại đọc từ `committed`. Khoá máy: giành khoá cũ qua khoá phụ rồi đọc lại trước khi dời; chỉ nhả khi không còn bộ nghe, bộ ghi, recheck hay dọn dẹp chưa xác nhận | Họp thầu 03/11: bản dịch in ra mà không lưu được; review Codex 5e903de điểm a, b |
| ENG-39 | 0.12.1: mốc thời gian của đoạn nhận dạng được kiểm trước khi dùng cho timeline, vị trí nhận dạng và chia sẻ micro; mốc không tin được thì giữ chữ, bỏ mốc, ghi giá trị thô và lý do, không kẹp | Đợt kiểm âm thanh offline 03/11: đoạn báo 19,46–49,44 s cho file vào 20 s |
| ENG-40 | 0.12.1: lưu lại bản dịch khác chữ thì giữ bản bị thay trong `translation_history`; cùng chữ thì không đổi | Phản biện Astra C: thay thế xoá mất nguồn gốc bản dịch đầu |
| ENG-41 | 0.12.1: việc có `ownerBasis` (nói rõ / người dùng xác nhận / suy luận); suy luận được đánh dấu và không vào "Việc của tôi" | Phản biện Astra B: suy luận không được thành người chịu trách nhiệm |
| ENG-42 | 0.12.1: khoá phụ nguyên vẹn, không lấy từ người giữ còn sống; bộ ghi không chịu dừng giữ PID và khoá; `committed` của `chinh` là mốc cao chốt lúc lưu bức tranh; `status` không ghi; đoạn nhận dạng đối chiếu khúc ghi thật, không tin được thì không chia sẻ; skill dừng ghi ngay khi owner kết thúc | Review Codex 1def228 (điểm 1–4) và ee528c1 (thứ tự dừng) |
| ENG-43 | 0.12.1: khoá phụ đóng an toàn (không host nào gỡ khoá phụ, kể cả của host đã chết; báo đúng file); tín hiệu dừng bộ ghi đi trước mọi lần ghi đĩa; điều khiển tiến trình qua điểm chèn để test không chạm tiến trình thật | Review Codex 13cd5e8 điểm 1–3 |
| ENG-44 | 0.12.1: host kiểm lại bằng chứng micro (luật `share_ok`) ngay trước khi giao dòng micro cho vai chia sẻ; không đủ thì gắn `MIC_SHARE_REVOKED` vĩnh viễn, không đổi RAW/WAV | Phản biện Astra (gap 1): bằng chứng micro có thể đổi sau lúc nhận dạng |
| ENG-45 | 0.12.1: gói context (`context_pack.ts`) có phiên bản sha256 và nguồn gốc từng mục; mỗi tiến trình follow gắn với phiên bản đã đọc; trạng thái sẵn sàng theo phiên + vai + người đọc + thế hệ + phiên bản; context đổi thì tự đọc lại | Mục tiêu tự chủ (owner 03/11 qua phiên điều phối): context đúng cuộc họp, đúng người đọc |
| ENG-46 | 0.12.1: sổ việc nền, câu hỏi chờ chủ, suy giảm (`jobs.ts`); nhắc một lần, quá hạn thì xếp lại, im lặng không phải trả lời; `stop` dừng việc dở và liệt kê | Bảng ngoại lệ 0.12 (còn thiếu) |
| ENG-47 | 0.12.1: client tìm host theo thứ tự thư mục dữ liệu của mình rồi host giữ khoá máy; không mở host thứ hai khi có người giữ còn sống | Họp thầu 03/11: host thứ hai từ checkout khác |
| ENG-48 | 0.12.1: ở chế độ thử, khoá máy không bao giờ là khoá của người dùng và client chỉ nói chuyện với host thử; host khác chỉ nhận ping | Review Astra 75feff5: test có thể điều khiển host thật qua đường nối vào |
| ENG-49 | 0.12.1: sổ quyết định (`decisions.ts`): thẩm quyền chỉ do chủ giao (`grant`), đề xuất khác quyết định, chốt cần bằng chứng và người có thẩm quyền, thay quyết định chặn việc cũ, việc có kết quả/hoàn tác; thiếu thẩm quyền thì hỏi đúng người, phần khác vẫn chạy. Biên nhận context là `pma brief --as`; id phải thuộc đúng cuộc họp | Owner 03/11 (qua phiên điều phối): công cụ họp để xúc tiến, nghe hiểu và thực thi nhanh quyết định với hai người cấp cao; review Astra/Codex các lỗ chức năng |
| ENG-50 | 0.13.0: recheck do host chạy cho phiên khác bị dừng khi họp mới mở/nghe (`yieldHeavyJobs`), ghi vào sổ việc (khoảng còn nợ), chạy lại tuần tự sau `stop` (`resumeYielded`); recheck phiên khác trong lúc họp bị hoãn; host chờ `heavyPending()` trước khi thoát; worker của tiến trình khác chỉ do khoá máy xử lý; điều khiển tiến trình qua điểm chèn `spawnRecheck` | Họp thầu 23/11: recheck OTC chiếm GPU, chữ trễ 47 giây; AGENTS.md: không chạy việc nặng khi đang theo dõi họp |
| ENG-51 | 0.13.0: `translate` và `savePicture` nhận phiên vừa đóng trong 10 phút (đồng hồ chèn được); các lệnh nháp khác giữ nguyên | Bộ dịch nền mất lô cuối (#6338–#6394) vì `NO_OPEN_SESSION` sau `stop` |
| ENG-52 | 0.13.0: lệnh lưu in biên nhận (`line`) hoặc lỗi tiếng Việt (`messages.ts`; `SAVE_NEEDS_FILE`, `SOURCES_REQUIRED`, `CONTENT_EMPTY`, `JSON_INVALID`, `SAVE_NOT_CONFIRMED`); role/owner/due rỗng là không có | `pma picture --base 26` không in gì; "Too small"; participants BAD_LENGTH |
| ENG-53 | 0.13.0: mục đích họp (`purpose.ts`) lưu trong context của phiên và context pack (đổi thì phiên bản đổi, các vai đọc lại); dòng đầu của `pma brief`; capability `meeting-purpose/1`. Họp thông báo/hướng dẫn: việc làm mẫu không vào TASKS | Họp 14:00 23/11 đưa nhầm việc làm mẫu vào TASKS (owner 23/11) |
| ENG-54 | 0.13.1: bức tranh cộng dồn là các mục có cấu trúc, có nguồn, trong bảng chỉ-thêm `picture_events` (trigger chặn UPDATE/DELETE); host dựng Markdown; không so sánh Markdown | Nguyên tắc 3 của kế hoạch 23/11 (owner); tham khảo Codex 23/11 |
| ENG-55 | 0.13.1: sửa là mục mới có `supersedes`, cần `expectedOld`, lý do và nguồn; đóng việc/trả lời câu hỏi là sửa có `status`; bất biến không-mất-mục `assertNoLoss` (tương tự CONFIRMED_OVERRIDE) | OTC 23/11: số từng người mất giữa bản 12 và 26 |
| ENG-56 | 0.13.1: `pma picture update` nguyên tử (mục + bản chụp + số bản trong một giao dịch); base cũ là xung đột; cùng khoá cùng nội dung trả biên nhận cũ; giới hạn theo mục/lần gửi; đọc theo trang, không cắt | Lần lưu cuối buổi OTC thất bại mất phần thưởng năm |
| ENG-57 | 0.13.1: `pma picture --file` giữ làm bản chụp cũ (`legacy`), bị từ chối khi đã có mục; `committed` của `chinh` vẫn là min(nguồn trích, nguồn đã giao); capability `picture-items/1` | Không phá cuộc họp đang dở và host cũ |
| ENG-58 | 0.13.2: tiếng loa lọt micro được xét ở cả bộ nghe (đường bao âm, r ≥ 0,88, chỉ gắn cờ) và host (trùng chữ trigram: chứa ≥ 0,8 và dice ≥ 0,35; micro sát nền ồn: chứa gộp ≥ 0,5 với chữ ≥ 16 ký tự); dòng `MIC_BLEED` không bao giờ là "Tôi", không tới vai dịch; chữ, WAV, cờ MIC_STATE giữ nguyên (OWN-027/030). Luật âm lượng cũ `mic_is_own_voice` không siết, vì mẩu bị nó loại thì mất chữ hẳn (issue #8) | Họp 14:00 23/11: ~10 dòng loa thành "Tôi (mic tắt)"; micro rất nhỏ (rms ~0,005, loa ~0,07) nên chỉ so âm không đủ |
| ENG-59 | 0.13.2: tên người nói từ bot họp Claude chỉ ghép ngoài PMA (`tools/bot_speaker_join.py`, chỉ đọc): tên từ bot, chữ từ PMA, không có lượt trong `--near` giây thì "?" | Bot Claude có tên người nói nhưng ghi tiếng Lào bằng chữ Thái |
| ENG-60 | 0.13.2: `pma screen` chế độ Meet: quyết định (chọn cửa sổ, đọc người trình bày, ẩn/hiện, đổi ảnh, phát sự kiện) là hàm thuần trong `tools/meeting_screen.ps1 -Library`, kiểm bằng dữ liệu giả; phần đọc trợ năng/chụp mỏng. Vùng trống 3 nhịp liên tiếp = `MÀN HÌNH ẨN`, không lưu ảnh trống; tự chia sẻ không chụp | Họp thầu 23/11 ảnh trống vì khung "Mọi người" che; họp 14:00 chiếu app 11 phút không có ảnh |
| ENG-61 | 0.13.3: phiên có vi + lo chạy cả hai mô hình mỗi mẩu (tuần tự trên GPU), không chọn sớm; giữ hai bản trong `alternatives` `rv:1`; điểm mô hình không so trực tiếp giữa hai mô hình; chế độ hai bản không đọc `th` (issue #10) | Kế hoạch 23/11 nguyên tắc 1; tham khảo Codex; đo RTX 3050: RTF ≤ 0,31, VRAM 4,2 GB |
| ENG-62 | 0.13.3: ngưỡng chọn đo từ FLEURS và họp 23/11: Lào khi LP_lo − LP_vi ≥ 0,15; rõ ràng khi ≤ 0 hoặc ≥ 0,25, giữa là `READINGS_UNDECIDED`; bản Lào dùng được khi LP ≥ −0,55. Tỷ lệ âm tiết Việt không dùng để chọn | Đo: chữ Việt vô nghĩa nghe từ tiếng Lào vẫn là âm tiết hợp lệ (q10 = 0,78) |
| ENG-63 | 0.13.3: bảng tên có `kind` nằm ở `context.names`; `context.participants` chỉ giữ người dự; sửa theo ngữ cảnh chỉ cho `weakVariants` (liền sau là động từ giao việc, có cờ); biệt danh không sửa trong chữ | Không tự thay tên khi chưa chắc; "Ta", "dùng" cũng là từ thường |
| ENG-64 | 0.13.3: hotwords tắt mặc định, bật bằng `pma start --hotwords`; khi bật thì theo ngôn ngữ qua `hotwords.json` của phiên, đọc lại mỗi mẩu, mô hình Lào chỉ nhận tên chữ Lào | A/B offline 23/11: 16/77 mẩu bịa tên, 62/77 mẩu đổi chữ |
| ENG-65 | 0.13.3: giữ lô 60 giây cho phiên trung tâm; `--batch 20` khi chiếu cửa sổ Claude cho cả phòng; độ trễ đo lại ở họp tới | Owner 23/11: 35–45 giây chấp nhận được, ưu tiên đúng |
| ENG-66 | 0.13.4: repo không ghi đường dẫn của máy nào; `pma connect` ghi đường dẫn pma + node của máy đang cài vào kỹ năng `hop` và Stop hook của thư mục họp; doctor kiểm trỏ đúng bản này; CAI-DAT.md để Claude tự kiểm máy và đề xuất chỗ cài cho người dùng duyệt | Owner 25/11: máy họ khác máy tôi, đừng hardcode; Claude tự kiểm môi trường, đề xuất hợp lý |
| ENG-67 | 0.13.5: biên bản chung là một Claude Doc người dùng đưa link và tự chia sẻ; phiên tổng hợp đẩy phần vừa lưu của mỗi lô `picture update` vào tài liệu, chỉ cộng dồn, giữ bản người dự sửa; không đưa dữ liệu nhạy cảm; không dùng bot họp Claude song song | Owner 25/11: bot họp Claude trùng công cụ; một link cả phòng theo dõi; chọn loại tài liệu Claude sửa được thời gian thực (Google Docs qua kết nối Drive không sửa được nội dung) |
| ENG-68 | 0.13.6: biên bản chung (trong tổ chức) ghi đủ dữ liệu như báo cáo, kể cả giá vốn, công nợ, lương, danh sách khách hàng và lời mic tắt có nhãn; nội dung họp không bao giờ đưa lên git; bộ dịch nền vẫn không nhận lời mic tắt | Owner 25/11: "đưa lên bình thường, đừng đưa lên git là được" |
| ENG-69 | 0.13.7: biên bản chung có tab Transcript; mỗi lô chèn các dòng follow vừa in (bản dịch tiếng Việt cho dòng Lào/Thái), chỉ chèn thêm | Owner 25/11: "update transcript ở local thì đợt update lên Claude Doc update lên 1 tab nữa, mọi người theo dõi ở đó" |
| ENG-70 | 0.13.8: người nói ở Meet lấy từ chữ phụ đề Meet (có tên) và ảnh trang, do pma screen ghi trên máy; không dùng bot Claude meeting; tab Transcript là bản tổng hợp theo lượt nói, 1–3 người mỗi đoạn | Owner 25/11: "cần đảm bảo bắt đúng người đang nói"; "thường 1 người nói chính, thảo luận nhiều thì gom 2 3 người"; "transcript là phần được tổng hợp lại không phải raw" |
| ENG-71 | 0.13.9: biến thể một chữ là một chữ của họ tên (tên gọi) chỉ được mở thành họ tên khi người đó có trong context buổi họp; các cách nghe sai khác giữ nguyên | Họp thật 25/11: "Trang", "Quốc", "Linh" bị đổi thành người của buổi khác; owner: "fix luôn để chuẩn bị cho họp DeeDee" |
| ENG-75 | 0.13.14: `pma meet join` tự vào Google Meet bằng UI Automation trên hồ sơ Chrome công việc của chủ máy (không remote debugging, không trình duyệt khác); chỉ bấm các nút trong danh sách, chỉ trong trang Meet | Chủ dự án 30/11 (qua Operator, trích nguyên văn): thao tác Chrome lúc chuẩn bị là việc của công cụ. Giới hạn: không mở mic, không phát biểu, không đổi phòng. Chủ phòng duyệt vẫn cần người |
| ENG-74 | 0.13.12–0.13.13: biên bản cho người đọc (`pma minutes`, không mã nội bộ); tên Lào người Việt đọc theo âm Việt nhận bằng khoá âm (`glossary --sounds`, dấu "(≈ Tên?)" là gợi ý, không sửa chữ) | Chủ dự án 30/11 (U34). Đo trên RAW 21 buổi trước khi chọn ngưỡng 30% + luật từ thường; danh sách tên chuẩn để trong bảng tên chung trên máy, không đưa lên git (repo công khai) |
| ENG-73 | 0.13.11: nhãn ô video và nhãn bị cắt của Meet không còn là phụ đề; dòng xếp vào tiếng Lào được chọn lại tiếng Việt khi phụ đề Meet cùng lúc chứa ≥ 60% âm tiết (≥ 2) của cách nghe tiếng Việt | Họp thật 26/11: 3 nhãn thành câu phụ đề; câu Việt của người nói hai thứ tiếng xếp vào tiếng Lào dù phụ đề đúng. chủ dự án 26/11 yêu cầu sửa. Ngưỡng 60% để tiếng Lào dưới phụ đề tiếng Việt (cả hai đều nhiễu) hiếm khi khớp; đánh đổi: câu nghe Việt sai nhiều chữ vẫn giữ tiếng Lào (#8064). Theo OWN-036 đây là lớp phụ; lỗi gốc (máy chọn Lào cho câu Việt) phải sửa ở máy nghe, đo bằng phụ đề làm bản đối chiếu |
| ENG-72 | 0.13.10: phụ đề Google Meet là cách nghe thứ hai có tên người nói (follow, read, RAW); người nói của dòng ASR lấy từ phụ đề; dòng xếp nhầm vào tiếng Lào được chọn lại theo người nói và theo luật mới của máy nghe (câu Việt bịa + Lào yếu → không lấy Lào; Việt sạch cần Lào hơn 0,20); recheck không chọn cách nghe lặp | Họp thật 25/11: 9/43 đoạn xếp nhầm tiếng Lào, RAW không có tên, biên bản chung ghi nhầm người nói; Dũng 25/11 "Sửa biên bản + làm 1–2". Đo lại FLEURS (Lào 160 đoạn, Việt 62) trước khi đổi ngưỡng; đánh đổi: 4/120 đoạn Lào cắt ngắn ≤ 2,5 giây, chữ Lào vẫn in kèm |

Các cap/timeout cụ thể cho pilot được ghi ở [runbook](history/PILOT_RUNTIME_20261026.md), chưa là ngưỡng nghiệm thu sản phẩm chung. Nguồn ASR/metadata thực không đưa vào Git.

## Điểm còn mở, ai giải quyết và bằng chứng cần có

Từ 0.11, điểm mở và nghiệm thu theo [PRODUCT_BASELINE.md](PRODUCT_BASELINE.md) mục "Ranh giới hoàn thành" và issue GitHub (nhãn "cần dữ liệu họp"); danh sách dưới đây là lịch sử.

| ID | Điểm mở | Cách đóng | Ảnh hưởng |
| --- | --- | --- | --- |
| OPEN-01 | Claude Desktop thật có tiếp tục vòng tools khi nguồn đến mới và khi turn kết thúc không? | FP-02/FP-03 với client/version/surface cụ thể | Chặn tuyên bố dịch trực tiếp tự vận hành |
| OPEN-02 | Audio trực tiếp hay ASR riêng; chất lượng Việt/Lào và nơi dữ liệu được gửi | FP-04 trên nguồn được phép, ghi rõ thành phần/quota | Chặn đường audio thật |
| OPEN-03 | Nguồn audio trên máy họp, quyền OS và phụ thuộc native | Kiểm tra thiết bị/source binding và mất/đổi nguồn | Chặn capture thật |
| OPEN-04 | Thời lượng chunk, dung lượng audio tạm, timeout, backlog và cleanup deadline | Phép đo FP-05 rồi pin profile; không có giá trị ngầm/unbounded | Chặn bật capture dài |
| OPEN-05 | Mục tiêu độ trễ/chất lượng có ích cho người dùng | Đo theo AT-05/AT-10, xem bản mẫu và chốt tiêu chí | Chặn nghiệm thu V1 |
| OPEN-06 | Cách cài/package và đúng surface của Claude Desktop trên máy người dùng | FP-01; không đồng nhất plugin với desktop extension | Chặn tuyên bố cài được |

Thay thế định hướng cũ: kiến trúc “app tự điều phối provider dịch” và cách dùng “ô hỏi trợ lý ngay trong V1” không còn là baseline. Lịch sử commit khởi tạo vẫn giữ nguyên để truy xuất.

## Kế hoạch triển khai ra công ty (30/11/2026)

Căn cứ: lãnh đạo công ty chốt "cố gắng triển khai" trợ lý họp ở buổi họp ứng dụng AI 30/11. Chủ dự án yêu cầu kế hoạch hành động cụ thể, tự chủ, tự mở rộng. Quy chế ghi nhận công cụ nội bộ cần đủ bốn thứ: người dùng thật, nhật ký, đầu ra, định mức. Nhật ký và số liệu chỉ để trên máy chủ dự án, không đưa vào repo này.

| Mô hình | Cách dùng | Giới hạn | Nhật ký / KPI |
| --- | --- | --- | --- |
| (a) Một máy theo dõi hộ | Người khác gửi link họp. Máy chủ dự án tự vào Meet (`pma meet join`, mic tắt), họp xong gửi `BIEN-BAN.md` | Chỉ một GPU nên mỗi lúc một buổi. Máy phải bật ở công ty | Mỗi buổi một dòng: ai yêu cầu, số phút, số việc, đầu ra, giờ gửi. Quy đổi theo định mức "lập 1 báo cáo" của quy chế |
| (b) Cài từng máy | Chạy `pma hardware`, rồi cài theo `docs/CAI-DAT.md` (bậc `day-du` hoặc `tieng-viet`) | Máy không có NVIDIA CUDA thì không họp trực tiếp được | Số máy đã cài; số buổi trên mỗi máy |
| (c) Gộp phiên dịch họp | PMA là nền duy nhất. Từ dự án phiên dịch cũ chỉ chuyển sang phần còn dùng được (bộ thử tiếng Lào, fixtures) | Dự án cũ đang DEGRADED_PILOT; phần dịch qua chat đã dừng | Tỉ lệ dòng tiếng Lào dịch đúng trên bộ thử |

| Mốc | Hành động | Nghiệm thu |
| --- | --- | --- |
| 30/11 ✅ | Gộp 0.13.14 `pma meet join` vào nhánh chính, dùng ở họp thật | Trong họp thật: vào phòng được, mic tắt, phụ đề bật |
| 30/11 ✅ | Lập nhật ký cục bộ, ghi bù các buổi đã có biên bản | Có sổ trên máy chủ dự án |
| 01–05/12 | Buổi đầu tiên do bộ phận khác gửi link (mô hình a) | Có một dòng nhật ký mà người yêu cầu không phải chủ dự án |
| 05/12 | `pma stop` tự ghi một dòng nhật ký cục bộ (ngày, số phút, số việc, đầu ra) | Test xanh; dòng tự ghi khớp với buổi họp kế tiếp |
| 12/12 | Khảo sát máy theo bậc; đối chiếu dự án phiên dịch cũ với PMA | Có danh sách máy theo bậc; có bảng đối chiếu và PR chuyển phần cần |
| 19/12 | Cài máy thứ hai đủ cấu hình, nếu có người đăng ký | `pma doctor` báo SẴN SÀNG; một buổi họp thật chạy trên máy đó |
| 31/12 | Tổng kết tháng: số buổi, số người yêu cầu, số việc, số ngày có buổi trên số ngày làm việc | Bảng tổng có chủ dự án duyệt |

Rủi ro chính:
- Chỉ một GPU nên không theo dõi được hai buổi trùng giờ.
- Nếu chỉ chủ dự án dùng thì chưa đạt tiêu chí dùng đều theo ngày làm việc.

## Chụp màn hình khi chủ máy tự trình bày (30/11/2026, bản 0.13.15)

Căn cứ: họp thật 30/11, chủ máy trình bày từ chính máy đang theo dõi; công cụ chỉ chụp tab Meet nên phần trình bày đó không có ảnh nào, và nhãn ô của chủ máy bị đọc thành người khác. Chủ dự án giao làm ngay trong tối 30/11.

- Quyết định: khi chính máy này trình bày, công cụ chụp **cửa sổ đang ở trên cùng** (cắt theo màn hình chứa nó), lưu ảnh khi nội dung đổi, ghi tiêu đề cửa sổ. Bật mặc định; tắt bằng `-NoOwnFrames` của `tools/meeting_screen.ps1`.
- Không chọn: đọc luồng Meet gửi đi (không có đường đọc từ ngoài trình duyệt) và chụp cả màn hình mọi lúc (chụp cả khi không trình bày, quá rộng).
- Đánh đổi đã chấp nhận: chia sẻ một tab/cửa sổ mà để cửa sổ khác lên trên thì ảnh là cửa sổ kia. Ảnh vẫn chỉ trên máy; khi tab Meet ở trên cùng thì không chụp.
- Nhãn "(Bạn" / "(You" / "(Tôi", kể cả khi bị cắt, là tài khoản của chính trình duyệt: `self: true`. Test cũ coi "(You)" là một phần tên đã được sửa theo.
- Nghiệm thu: buổi họp thật kế tiếp mà chủ máy tự trình bày có ảnh trong `screen/frames/` của buổi đó.
- Mốc "`pma stop` tự ghi nhật ký" trong kế hoạch triển khai chuyển sang bản sau 0.13.15.

## Bản thể của trợ lý họp: tên gọi, phần cố định, phần linh động (08/12/2026)

Căn cứ: 08/12 chủ dự án hỏi một phiên điều phối "tại sao bạn không dùng MCP cho họp zoom?". Phiên đó hiểu "MCP" là connector meetings của claude.ai ("Add Claude"), coi `pma` là đường dự phòng và hỏi chủ chọn một trong hai. Chủ dự án: "bạn định nghĩa công cụ của mình là như vậy hả? sửa lại nhé", "cái tên đang nhầm", "sửa bản thể trước … để chúng ta cố định hoặc linh động nhé vì ta còn chức năng xúc tiến trực diện khi nghe họp nữa".

- OWNER_LOCKED: "MCP họp", "MCP cho họp Zoom", "repo họp", "PMA", `/hop` là một thứ: Claude ở phiên trung tâm dùng `pma`. Chữ "MCP" là tên cũ (mặt MCP đã bỏ, OWN-035).
- OWNER_LOCKED: xúc tiến trực diện trong lúc nghe họp là việc chính và cố định; ghi chép, biên bản đi theo.
- OWNER_LOCKED: ghi WAV là phần cố định của mọi buổi; không có buổi chỉ dùng bot meetings mà không ghi WAV (chủ dự án duyệt đề xuất này qua phiên điều phối: "theo đề xuất nhé").
- Thiết kế (agent): phần cố định là xúc tiến trực diện, một phiên trung tâm, WAV cả buổi do `pma` ghi, context trước và báo cáo sau, không nói thay chủ. Phần linh động là cấu hình theo hồ sơ họp và các nguồn nghe thêm: phụ đề Meet, ảnh màn hình, connector meetings khi chủ máy đã gửi bot vào phòng. Nguồn nghe thêm là tai phụ của chính phiên trung tâm, không phải công cụ thay `pma`. Ghi ở mục "Bản thể" của `guide/hop.md`.
- Nghiệm thu: lần tới chủ máy nói "dùng MCP cho họp", phiên chạy `/hop` theo `pma guide`, không hỏi chọn "MCP hay PMA".

## Mặc định mỗi buổi, hồ sơ họp, nhật ký sử dụng (08/12/2026, bản 0.13.17)

Căn cứ: sau họp thật 08/12 chủ dự án chọn trong danh sách chức năng: vào họp (tự vào Meet, canh màn hình tự bật, cửa sổ Meet chống đen — "chọn hướng theo dõi được mà không báo che", ghi micro Tôi); trong họp (Claude Doc trực tiếp, lô 20 giây, "chỉ giữ module dịch Lào như thường lệ, không bật thêm Thái", "ghi nhớ thói quen của từng chỗ … bật hoặc tắt các chức năng không dùng"); sau họp (tách việc của chủ máy, ghi sổ chờ lên app, báo người giao việc, nháp gửi nhóm; "ghi sổ là ghi ứng dụng đang có nhật ký sử dụng" theo quy định báo cáo trợ lý AI); "Xanh thì làm luôn" cho gộp, cài, push đợt này.

- OWNER_LOCKED: các mặc định trên cho mọi buổi; hồ sơ họp đổi được từng mục cho từng loại họp; cờ của `start` thắng hồ sơ.
- OWNER_LOCKED: chống đen bằng cách để Chrome không coi cửa sổ bị che là ẩn (cờ `CalculateNativeWinOcclusion`), không chỉ báo "bị che".
- Thiết kế (agent): cờ chỉ có hiệu lực khi trình duyệt khởi động, mà Chrome của chủ máy luôn đang chạy, nên công cụ tạo lối tắt riêng "Chrome - hop PMA" có cờ và sửa lối tắt Chrome của người dùng (có bản lưu, `--undo`); chủ máy tự mở lại Chrome từ lối tắt đó lúc tiện và ghim nó. Chrome ghim từ cửa sổ không có lối tắt để sửa (máy thật 08/12). Không chọn: đóng/mở lại Chrome hộ (mất việc đang dở), một hồ sơ Chrome riêng (phải đăng nhập lại), đổi registry mở link.
- Thiết kế (agent): nhật ký sử dụng chỉ số đếm, trong thư mục dữ liệu; không nội dung họp, không danh sách người dự. Tên chủ máy có vì quy định cần "ai đang dùng".
- Thiết kế (agent): ảnh tối được coi như vùng trống (không lưu), vì ảnh đầu mỗi lượt chia sẻ luôn đen và ảnh đen làm phiên báo sai "màn hình đen".
- Bỏ tiếng Thái khỏi mặc định: lời Tai chỉ còn được đọc bằng mô hình Lào (một lần giải mã thay vì hai). Họp có tiếng Thái thì `--languages vi,lo,th` hoặc hồ sơ.
- Nghiệm thu: buổi họp thật kế tiếp, `start` in `HỒ SƠ HỌP`, canh màn hình tự chạy, không có ảnh đen trong `screen/frames/`; sau khi Chrome mở lại từ lối tắt đã sửa, `meet join` báo Chrome đang chạy với cờ chống đen và ảnh share có cả khi cửa sổ Meet bị che; `pma usage` có buổi đó.

## Nghe tới khi kết thúc hoặc họp im lặng; phòng Meet tạo từ lịch (01/12/2026, bản 0.13.16)

Căn cứ: họp thật 01/12. `pma meet join` không vào được phòng có tên theo lịch, phần canh màn hình báo dồn mỗi 2 giây khi tab Meet bị che, và phiên phải bật lại theo dõi sau mỗi 30 phút. Chủ dự án giao sửa ngay sau họp, dặn "nghe đến khi nhận lệnh kết thúc hoặc họp im lặng" và "họp im lặng -> chỉ khi cuộc họp thật sự bắt đầu".

- Quyết định: họp kết thúc khi chủ máy gõ kết thúc, **hoặc** khi họp đã thật sự bắt đầu (20 câu nói trong phòng) rồi 10 phút không có câu nào. Khi đó `follow` in `IM LẶNG` một lần và phiên chạy `pma stop`. Lúc chờ người vào, điểm danh, tiếng thử, câu ảo không tính. Đổi hoặc tắt bằng `follow --silence-stop <phút>` (0 = tắt).
- Không chọn: công cụ tự dừng bộ ghi từ bên trong `follow` (bộ ghi chỉ dừng qua một lệnh `stop` rõ ràng, có báo cáo sau đó); đếm im lặng từ lúc mở phiên (lúc chờ trước họp có thể im 20 phút).
- Đánh đổi đã chấp nhận: họp có giờ nghỉ dài hơn 10 phút sẽ bị coi là xong; chủ máy dặn trước thì tắt bằng `--silence-stop 0`.
- Giới hạn 30 phút là của Monitor trong Claude, không phải của `pma`. `follow` vẫn tự thoát ở phút 29; phiên bật lại ngay và không báo người dùng. Bộ ghi không dừng nên không mất lời.
- `meet join` nhận tab Meet tên theo lịch qua địa chỉ trang có mã phòng, không mở thêm tab. Phần canh màn hình báo "không thấy Meet" một lần.
- Nghiệm thu: buổi họp Meet tạo từ lịch kế tiếp, `meet join` vào được phòng; buổi đó kết thúc bằng lệnh kết thúc hoặc bằng dòng `IM LẶNG` sau phần nội dung, không bị dừng trong lúc chờ trước họp.
