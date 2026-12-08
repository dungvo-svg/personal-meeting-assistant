# Changelog

## 0.13.17 — 08/12/2026 (mặc định mỗi buổi, hồ sơ từng loại họp, nhật ký sử dụng, ảnh share không còn đen)

Sau họp thật 08/12, chủ dự án chọn các chức năng bật mặc định mỗi buổi và giao sửa các lỗi gặp ở ba buổi 03, 07, 08/12.

- **Mặc định của chủ máy** (`src/profiles.ts`): tiếng vi, lo (Lào giữ, không bật Thái), lô 20 giây cho phiên trung tâm, canh màn hình tự bật, Claude Doc trực tiếp, không bật agent dịch nền.
- **Hồ sơ họp** `pma profile [list|show|set|remove]`: mỗi loại họp nhớ ngôn ngữ, lô, Doc, canh màn hình, dịch nền, mục đích, việc của ai tách riêng, nơi soạn nháp gửi biên bản, dự án app và các thói quen đã ghi. Lưu ở thư mục dữ liệu, không vào git. `pma start` chọn hồ sơ khớp tên họp/nội dung/link (chỉ khớp nguyên từ, không dấu; từ dài nhất thắng) hoặc `--profile`, in `HỒ SƠ HỌP`, và nhớ hồ sơ của phiên cho `listen`/`meet join`.
- **Canh màn hình tự bật** ở `pma listen` và khi `pma meet join` báo `SẴN SÀNG`, trừ khi hồ sơ tắt. Ba buổi liền chủ máy phải nhắc.
- **Nhật ký sử dụng** (`src/usage.ts`, `pma usage [--month] [--json]`): theo quy định báo cáo trợ lý AI của công ty, mỗi trợ lý tự ghi số lần dùng và số dòng xử lý. Một dòng JSON cho mỗi `stop`, `summary`, `minutes`, `tasks`, `meet join`, chỉ số đếm; báo cáo tháng theo ngày giờ Lào, mỗi buổi tính bản ghi cuối.
- **`pma start --help` mở một phiên thật** (08/12): `--help`/`-h` và `pma help <lệnh>` chỉ in trợ giúp; `start` từ chối cờ lạ (`START_UNKNOWN_FLAG`) và hồ sơ không có (`PROFILE_UNKNOWN`) trước khi mở phiên. `--no-select` cũ được nhận và không làm gì.
- **Ảnh share đen** (`tools/meeting_screen.ps1`): ảnh đầu mỗi lượt chia sẻ/đổi người trình bày là đen, và khi cửa sổ Meet bị che thì Chrome ngừng vẽ video. Chữ ký tối (trung bình < 20 và ≥ 90% ô < 25) được coi như vùng trống: không lưu ảnh, tính vào `MÀN HÌNH ẨN` với lý do "tối (đang tải hoặc cửa sổ Meet bị che)". Lượt chủ máy tự trình bày cũng bỏ ảnh tối.
- **Chống đen tận gốc** (`tools/chrome_flags.ps1`, `pma meet setup [--dry-run|--undo]`): tạo lối tắt riêng của người dùng "Chrome - hop PMA" (Start) có `--disable-features=CalculateNativeWinOcclusion`, và thêm cờ vào các lối tắt Chrome của người dùng (Quick Launch/thanh tác vụ, Start, Desktop); lưu bản cũ kèm manifest để trả lại. Trên máy thật 08/12 Chrome ghim từ cửa sổ không có lối tắt nào để sửa, còn lối tắt chung của máy cần quyền quản trị, nên lối tắt riêng là đường vào chắc chắn. Có hiệu lực từ lần Chrome đóng hẳn rồi mở lại từ lối tắt đó; công cụ không đóng Chrome. `meet join` báo Chrome đang chạy có cờ chưa (`chongDen`).
- **Phụ đề Meet đôi khi chưa bật** (`tools/meet_join.ps1`): quyết định bước phụ đề tách thành `Get-CaptionStep`; thử tới 6 lần, chờ 1,5 giây sau mỗi lần bấm, không báo kết quả khi phụ đề còn tắt mà còn lượt thử.
- `guide/hop.md`: mặc định mỗi buổi, hồ sơ họp và cách học thói quen, canh màn hình tự bật, ảnh đen và `meet setup`, lô 20 giây, Claude Doc mặc định, nhật ký sử dụng.
- Test: `tests/profiles_usage.test.mjs`, `tests/chrome_flags.test.mjs`, thêm ở `tests/screen_meet.test.mjs`, `tests/meet.test.mjs`. 410/410 xanh. Chưa kiểm ở họp thật; `meet setup` chưa chạy trên lối tắt thật trong test.

## 0.13.16 — 01/12/2026 (nghe tới khi kết thúc hoặc họp im lặng; vào được phòng Meet tạo từ lịch)

Họp thật 01/12 (cải cách kế toán của một pháp nhân khác trong nhóm): `pma meet join` không vào được phòng, phần canh màn hình báo dồn, và chủ dự án dặn: "nghe đến khi nhận lệnh kết thúc hoặc họp im lặng", "họp im lặng -> chỉ khi cuộc họp thật sự bắt đầu".

- `tools/meet_join.ps1`: phòng tạo từ lịch có tab tên theo sự kiện ("Meet - <tên họp>"), không có mã phòng, nên lệnh không thấy tab và mỗi lần chạy lại mở thêm một tab. Nay tab tên có mã được nhận ngay; tab Meet tên theo lịch chỉ được nhận khi địa chỉ trang có mã phòng (`Test-MeetTabName`, `Test-MeetUrl`, `Get-PageUrl`; chỉ tab Meet được đưa lên để đọc địa chỉ). Thêm `-Library` cho test.
- `tools/meeting_screen.ps1`: khi tab Meet không còn ở trên cùng, dòng "cửa sổ Google Meet không thấy" ra mỗi 2 giây (cửa sổ trước đó không được quên). Nay báo một lần, báo lại khi Meet hiện ra rồi mất lần nữa.
- `src/silence.ts`, `pma follow`: phiên trung tâm đếm câu nói trong phòng (loa, hoặc micro chủ máy khi mic bật; bỏ câu ảo, tiếng loa lọt mic, câu dưới 3 chữ). Sau 20 câu thì họp được coi là đã bắt đầu; lúc chờ người vào, điểm danh không bao giờ tính. Đã bắt đầu mà 10 phút không có câu nào thì in một lần `IM LẶNG …` để phiên chạy `pma stop` như khi người dùng gõ kết thúc. `--silence-stop <phút>`, `0` = tắt. Follow bật lại giữa họp (vòng 29 phút) coi họp đã bắt đầu khi phiên đã có từ 60 dòng.
- `guide/hop.md`: nghe tới khi kết thúc; Monitor 30 phút là giới hạn của Claude, bật lại ngay không báo người dùng; dòng `IM LẶNG` → `pma stop`; phòng Meet tạo từ lịch.
- Test: `tests/meet.test.mjs` (tên tab, địa chỉ trang), `tests/screen_meet.test.mjs`, `tests/silence.test.mjs`. Chưa kiểm ở họp thật.

## 0.13.15 — 30/11/2026 (chụp được màn hình khi chính máy này trình bày)

Họp thật 30/11: chủ máy trình bày từ chính máy đang ở trong phòng Meet, nên tab Meet chỉ hiện khung giữ chỗ "đang chia sẻ màn hình"; công cụ không có ảnh nào của phần trình bày đó, và nhãn ô của chủ máy "<tên> (Bạn, đang trình bày, …)" bị đọc thành một người khác tên "<tên> (Bạn".

- `tools/meeting_screen.ps1`: nhãn ô có dấu "(You" / "(Bạn" / "(Tôi" (đóng ngoặc hoặc bị cắt bởi chữ sau) là tài khoản của chính trình duyệt này → `self: true`, tên giữ lại không kèm dấu; thêm mẫu "<tên> (You, presenting)" / "<tên> (Bạn, đang trình bày".
- Khi chính máy này trình bày: mỗi lượt chụp cửa sổ đang ở trên cùng (cắt theo màn hình chứa nó, `CopyFromScreen`), lưu `frames/HHmmss.png` khi nội dung đổi như các lượt chia sẻ khác; sự kiện `frame` có `self: true` và `source` (tiêu đề cửa sổ). Bỏ qua khi tab Meet đang ở trên cùng (chỉ có khung giữ chỗ), cửa sổ thu nhỏ, cửa sổ nhỏ (khung hình trong hình của Chrome, menu). Không có phán "MÀN HÌNH ẨN" cho lượt của chính mình. Tắt bằng `-NoOwnFrames`.
- Giới hạn: ảnh là cửa sổ đang ở trên cùng, không phải đúng thứ Meet gửi đi; chia sẻ một tab/cửa sổ mà để cửa sổ khác lên trên thì ảnh là cửa sổ kia. Ảnh chỉ trên máy, như mọi ảnh màn hình.
- `src/screen.ts`: dòng `follow` cho lượt của chủ máy nói công cụ đang chụp cửa sổ trên cùng, và dòng ảnh ghi "ảnh màn hình Tôi (chủ máy) đang chia sẻ — cửa sổ …". `guide/hop.md` cập nhật.
- Test: `tests/screen_meet.test.mjs` (nhãn tiếng Việt/Anh của chính mình, ảnh khi đổi, không ảnh từ ảnh phẳng, chọn cửa sổ nguồn). Thử thật trên máy: chụp được cửa sổ trên cùng 1920×1040, không phẳng; chưa thử trong họp thật.

## 0.13.14 — 30/11/2026 (công cụ tự vào Google Meet)

Chủ dự án 30/11: các thao tác Chrome lúc chuẩn bị (bấm tham gia, bật phụ đề…) là việc của công cụ, không để người làm.

- `pma meet join "<link>"` (`src/meet.ts`, `tools/meet_join.ps1`, Windows UI Automation trên hồ sơ Chrome của chủ máy): mở link trong hồ sơ công việc (chọn một lần bằng `--account`/`--profile`, nhớ trong thư mục dữ liệu), tắt micrô và máy ảnh trước khi vào, bấm "Tham gia ngay"/"Yêu cầu tham gia" (kể cả "… mà không dùng camera") chỉ khi micrô đang tắt, báo khi đang chờ chủ phòng hoặc bị từ chối, đóng thông báo Meet về máy ảnh/micrô, bật phụ đề (qua menu "Phụ đề và bản dịch" của Meet 2026), giữ tab Meet hiện, rồi báo `SẴN SÀNG`.
- Không bao giờ bật micrô/máy ảnh, nói, chat, ghi hình, mời người, rời cuộc gọi. Mỗi nút bật/tắt bấm cách nhau ít nhất 4 giây và đọc lại trang sau mỗi lần bấm.
- Chạy thử thật trong một phòng Meet thử (chỉ chủ máy): lần đầu nút "Đóng" của cửa sổ Chrome bị bấm nhầm (đóng cửa sổ) → từ nay chỉ tìm nút trong trang Meet; Meet tạo phòng mới vào thẳng với micrô bật → lệnh tắt micrô cả khi đã trong cuộc gọi.
- `guide/hop.md`: Meet dùng `pma meet join` thay cho nhắc người dùng bấm tham gia và bật CC.

## 0.13.13 — 30/11/2026 (tên Lào người Việt đọc theo âm Việt)

Chủ dự án 30/11: tên riêng tiếng Lào (bệnh viện, địa danh, người, biệt danh) do người Việt nói theo âm Việt nên máy nghe ra chữ Việt khác nhau mỗi lần; danh sách cách nghe sai không đủ.

- `src/sounds.ts`: mỗi tên trong bảng tên chung có thể có `sounds` (cách người Việt đọc, ví dụ "na khon luong") và `lao` (chữ Lào). Cụm 1–4 chữ nghe gần âm đó được đánh dấu `(≈ Tên?)` ngay sau cụm, không sửa chữ. Luật: cùng âm đầu, âm cuối của tên kết thúc cụm, khác nhau tối đa 30% khoá âm, cụm không mở đầu bằng từ thường ("này", "nào", "mà"…).
- Đo trên RAW của 21 buổi họp thật: 63 cụm được đánh dấu, đều là cách đọc của tên (Mahosot, Mittaphab, Komsenahak, Nakhonluang, Trung tâm Phục hồi chức năng…); với ngưỡng 30% mà không có luật từ thường thì có ~15 cụm nhận nhầm ("này số lượng").
- `pma glossary add <Tên> --sounds "…" [--lao "…"]`; follow/read/RAW hiện dấu `(≈ Tên?)`. `guide/hop.md`: cách ghi tên Lào và đọc dấu này.

## 0.13.12 — 30/11/2026 (biên bản cho người đọc, không mã nội bộ)

Chủ dự án 30/11: SUMMARY và TASKS gắn nhiều mã nội bộ; bản cho người dự và nhiều người đọc cần gọn, nhìn như biên bản chung, bỏ ghi chú nội bộ và khoá đối chiếu của App.

- `pma minutes --file - --receipt … --base …` lưu `BIEN-BAN.md` cạnh SUMMARY/TASKS (có số bản như các báo cáo khác; `status` có `revisions.minutes`).
- Lệnh từ chối biên bản còn mã nội bộ: số dòng `#123`, mã mục bức tranh (`T3`, `D1`…; "Q4/2026" là chữ thường), `(nghe: …)`, biên nhận `rcpt-…`, `[×N]`, `⚠`.
- `guide/hop.md`: bước viết biên bản sau SUMMARY/TASKS: khung tóm tắt · quyết định · bảng Người | Việc | Hạn · lịch · câu hỏi mở; tên Lào ghi đúng, tên chưa chắc gom một dòng; không ghi lời mic tắt và ghi chú kỹ thuật.

## 0.13.11 — 26/11/2026 (nhãn giao diện Meet không còn lọt vào phụ đề; chọn tiếng Việt theo phụ đề Meet cùng giờ)

Họp thật 26/11: (1) nhãn ô video Meet ("Người tổ chức cuộc họp", "Huy hiệu khách truy cập") và nhãn bị cắt ("Bảng điều khiển bên") hiện thành `PHỤ ĐỀ MEET` của người trong ô; (2) một câu tiếng Việt của người nói cả hai thứ tiếng bị xếp vào tiếng Lào, trong khi phụ đề Meet cùng lúc ghi đúng câu tiếng Việt đó.

- `src/screen.ts`: thêm nhãn ô video Meet (Việt, Anh); một chuỗi từ 10 chữ trở lên là phần đầu của một nhãn giao diện cũng là nhãn (Meet cắt chữ). Chữ đi sau một nhãn như vậy ("Cho phép …") cũng không còn được coi là câu tiếp theo. `captionsDuring`: các câu phụ đề hiện trong lúc nói mỗi dòng ASR.
- `src/speakers.ts`: `repickByCaption`: dòng xếp vào tiếng Lào mà ≥ 60% âm tiết (ít nhất 2) của cách nghe tiếng Việt có trong phụ đề Meet cùng lúc thì in cách nghe tiếng Việt, ghi "chọn tiếng Việt theo phụ đề Meet cùng giờ". Cách nghe Việt là câu bịa thì không chọn.
- `src/cli.ts`, `src/runtime.ts`: `follow`/`read` và RAW dùng luật này sau luật chọn theo người nói.
- Dữ liệu 26/11: 3 nhãn bỏ; #8063 chọn lại tiếng Việt; #8064 vẫn là tiếng Lào (cách nghe Việt chỉ chung 2/12 âm tiết với phụ đề). Hai buổi 25/11: chỉ nhãn giao diện bị bỏ (10 dòng), không mất câu thật.

## 0.13.10 — 25/11/2026 (phụ đề Google Meet thành cách nghe thứ hai có tên người nói; chọn tiếng Việt/Lào đúng hơn)

Họp thật 25/11 (không ai nói tiếng Lào): 9/43 đoạn có hai cách nghe bị xếp vào tiếng Lào, cả 9 sai; RAW không có tên người nói; phụ đề Meet nghe được câu ASR làm mất và có tên người nói, nhưng phiên tổng hợp phải tự lục file, và biên bản chung ghi nhầm người nói của một câu trả lời.

- `src/screen.ts`: tách `screen/meet_text.jsonl` thành câu phụ đề `{first, last, speaker, text}`: bỏ chữ giao diện Meet (Việt, Anh), tên người lấy từ ô video, câu bị viết lại giữ giờ đầu và chữ mới nhất, câu đã có trên trang lúc bắt đầu ghi đánh dấu `early`. Người nói của mỗi dòng ASR = người có phụ đề trong lúc đó (`A→B` khi đổi người); phụ đề của chính chủ máy không gán cho dòng kênh loa.
- `src/cli.ts`: `follow` gắn `[Tên]` từ phụ đề và in `PHỤ ĐỀ MEET HH:MM:SS–HH:MM:SS [Tên]: …` sau mỗi lô (câu đã thôi viết lại 4 giây, mỗi câu một lần); `read` in phụ đề cùng khoảng giờ; `read --session` của buổi đã đóng tìm thư mục âm thanh dưới thư mục dữ liệu.
- `src/speakers.ts`: dòng bị xếp vào tiếng Lào mà người nói (theo phụ đề, hoặc chủ máy ở micro) chỉ nói tiếng Việt theo danh sách người dự thì in cách nghe tiếng Việt, ghi rõ "chọn tiếng Việt theo người nói".
- `src/runtime.ts`: RAW có "người nói: …" trên từng dòng, phụ đề Meet chen theo giờ, dòng chọn lại theo người nói; dòng câu bịa còn cách nghe khác ở lại trong phần chính kèm cách nghe đó (trước đây xuống phụ lục mất chữ Lào).
- `tools/audio_worker.py`: (1) dưới câu tiếng Việt bịa ("Hãy subscribe…"), cách nghe tiếng Lào dưới −0,68 không thành dòng chính (buổi họp đó 8/8 đúng; FLEURS Lào đủ dài 40/40 như cũ, 3/120 đoạn cắt 1,5–2 giây đổi); (2) cách nghe tiếng Việt sạch (≥ 90% âm tiết Việt, ≥ 4 âm tiết) chỉ thua tiếng Lào khi Lào hơn 0,20 (trước 0,15); (3) `recheck`: điểm lặp đo trước khi gộp "[×16]", cách nghe chủ yếu là vòng lặp không được chọn (25/11 một câu Thái lặp 16 lần thắng câu Việt sạch).
- `guide/hop.md`: cách đọc dòng `PHỤ ĐỀ MEET` cùng dòng ASR, dòng chọn lại theo người nói, ghi `languages` cho từng người dự; cuối buổi sửa dòng đầu biên bản theo giờ và người dự thật.
- Test: `tests/captions.test.mjs` (dữ liệu tự đặt, không có nội dung họp), thêm ca ở `tests/follow.test.mjs`, `tests/test_readings.py`.

## 0.13.9 — 25/11/2026 (bảng tên không đổi tên gọi một chữ thành người của buổi khác)

Họp thật 25/11 (Đào tạo Claude Vimart): bảng tên chung của máy đổi "Trang" (chị Trang Hoàng, người dự) thành "Hoàng Thị Thu Trang", "Quốc" (máy nghe "Cowork") thành "Hoàng Nam Quốc", "Linh" thành "Hoàng Khánh Linh" — người của các buổi khác.

- `src/text.ts`: biến thể một chữ là chính một chữ trong họ tên ("Linh" của "Hoàng Khánh Linh") chỉ là tên gọi; chỉ mở thành họ tên khi người đó có trong context của buổi đang xem (người dự, người được nhắc, biệt danh trỏ tới người đó). Biến thể nghe sai khác (Cloudy → Claude, Nam Phủ → Namfon) giữ nguyên. Không có buổi họp thì giữ cách cũ.
- `src/runtime.ts`: `shown()` đưa tên của buổi họp (cùng bộ đệm với luật tên yếu) vào bảng tên.
- Test: `tests/no_self_stop.test.mjs` dựng lại đúng các dòng sai của buổi 25/11.

## 0.13.8 — 25/11/2026 (người nói ở Google Meet; transcript chung là bản tổng hợp)

Owner 25/11: phải bắt đúng người đang nói; thường một người nói chính, lúc bàn nhiều thì một đoạn gom 2–3 người. Tab Transcript là phần đã tổng hợp, không phải dòng thô.

- `tools/meeting_screen.ps1` (chế độ Meet): mỗi nhịp ghi chữ **mới** trên trang Meet vào `screen/meet_text.jsonl` (phụ đề Meet có tên người nói khi người dùng bật CC, dòng chat khi khung chat mở, thông báo vào/ra); tên ô, nút, menu giống nhịp trước thì không ghi lại. Ảnh cả trang mỗi `-TileSeconds` (mặc định 3 giây, JPEG ≤ 1280 px, khoảng 20 KB) vào `screen/frames/meet/HHmmss.jpg`. Tất cả chỉ ở trên máy. Hàm tách chữ mới là hàm thuần, có test; đã chạy thử trên một trang giả tiêu đề "Meet - …" trong Edge; **chưa kiểm ở họp Meet thật** (chưa biết Meet đưa phụ đề vào cây trợ năng thế nào).
- `guide/hop.md`: tab Transcript là transcript **đã biên tập** theo lượt nói (`HH:MM Người: lời`, gom mẩu liền nhau, 2–3 người khi bàn sôi nổi, sửa chữ nghe sai theo ngữ cảnh, giữ đủ ý và số, Lào dịch sang Việt, `[chưa nghe rõ]` chỗ không chắc); bản thô vẫn là RAW trên máy. Mục mới "Người nói ở Google Meet": nhắc bật phụ đề, mỗi lô đọc `meet_text.jsonl` trong khoảng giờ của lô, không có thì xem ảnh `frames/meet/`.

## 0.13.7 — 25/11/2026 (tab Transcript trên biên bản chung)

Owner 25/11: transcript ở máy cập nhật tới đâu thì biên bản chung có tới đó, ở một tab riêng; mọi người theo dõi ở đó. Chỉ đổi hướng dẫn.

- `guide/hop.md`: biên bản chung có tab **Transcript**. Mỗi lô, cùng lần ghi biên bản, chèn các dòng `follow` vừa in (`HH:MM:SS Người: lời`; dòng Lào/Thái ghi bản dịch tiếng Việt kèm `[Lào]`; bỏ câu ảo, tiếng loa lọt mic, đoạn lặp ghi một lần; nghe lại thì thêm dòng `(nghe lại)`, không sửa dòng cũ). Tab chỉ chèn thêm, không viết lại.

## 0.13.6 — 25/11/2026 (biên bản chung ghi đủ dữ liệu; nội dung họp không lên git)

Owner 25/11: giá vốn, công nợ, lương, danh sách khách hàng và lời lúc tắt mic đưa lên biên bản chung bình thường, chỉ không đưa lên git. Chỉ đổi hướng dẫn.

- `guide/hop.md`: mục "Dữ liệu trên biên bản chung" thay cho danh sách "Không đưa lên biên bản chung" của 0.13.5; lời mic tắt giữ nguyên nhãn `Tôi (mic tắt — nói riêng)`; biên bản chỉ chia sẻ trong tổ chức, không link công khai. Quy tắc mới: nội dung họp (RAW, SUMMARY, TASKS, WAV, ảnh màn hình, biên bản) không bao giờ đưa lên git. Bộ dịch nền vẫn không nhận lời mic tắt (OWN-030 giữ nguyên).

## 0.13.5 — 25/11/2026 (biên bản chung trên Claude Doc)

Owner 25/11: bot họp Claude trùng công cụ với trợ lý họp; cả phòng theo dõi một link biên bản do phiên tổng hợp cập nhật trong lúc họp. Chỉ đổi hướng dẫn, không đổi mã. Đã thử ghi cộng dồn trên một Claude Doc nháp (thêm tab, chèn dòng, sửa đúng một cụm, thêm hàng bảng, đọc phần đổi); chưa dùng ở họp thật.

- `guide/hop.md` có mục **"Biên bản chung cho người dự (Claude Doc)"**: chỉ làm khi người dùng đưa link và bảo dùng; mỗi lô, sau `picture update`, đẩy đúng phần vừa lưu vào tài liệu (việc theo mẫu `Tên: việc – hạn dd/mm`, quyết định Chốt/Tạm, câu hỏi mở, số liệu, bảng tiếng Lào có cột Chấm, Đang bàn, Diễn tiến); chỉ ghi cộng dồn, giữ chỗ người dự đã sửa; không đưa giá vốn, công nợ, lương, danh sách khách hàng, lời mic tắt; dòng chat Meet người dùng dán vào đi qua `pma say` để có `#id`.
- Sau họp: ô Tóm tắt lấy từ SUMMARY, "Việc được giao" đối chiếu với TASKS; câu trả lời cuối có link biên bản.
- Quy tắc "không gửi gì cho người khác" có một ngoại lệ: biên bản chung người dùng đã đưa link.

## 0.13.4 — 25/11/2026 (cài trên máy người khác: không ghi cứng đường dẫn)

Owner 25/11: máy mỗi người một khác, không ghi cứng đường dẫn; Claude của người dùng tự kiểm máy và đề xuất chỗ cài. Chưa ai cài thử trên máy khác.

- **`pma connect [--project <thư mục>]`**: nối một thư mục họp vào bản pma đang cài. Chép kỹ năng `hop` với đường dẫn đầy đủ của máy đó, thêm Stop hook bằng node của máy đó (không cần `node` trên PATH). Chạy lại không đổi gì; Stop hook đang trỏ tới bản pma khác được trỏ lại, không thành hai; các hook và khoá khác giữ nguyên; `settings.local.json` hỏng thì từ chối, không ghi gì.
- **Kỹ năng `hop` trong repo không còn đường dẫn máy Dũng**: dùng `"./pma" guide` (trong thư mục PMA); bản ở thư mục họp khác do `pma connect` tạo.
- **`pma doctor --project`** kiểm kỹ năng và Stop hook trỏ đúng bản pma này (báo "trỏ tới bản pma khác" nếu không), cách sửa là lệnh `pma connect` cụ thể.
- **`docs/CAI-DAT.md` viết lại**: câu mồi người dùng dán vào Claude Code; Claude tự kiểm máy (Git/Node/Python/gh, GPU, RAM, ổ đĩa), đề xuất chỗ cài (ổ không phải hệ thống, ≥ 15 GB trống, đường dẫn không dấu, không nằm trong OneDrive/Drive vì WAV chỉ ở trên máy) và chờ người dùng duyệt; repo riêng nên clone bằng `gh`, lỗi 404 là chưa được mời.
- Bỏ `Hoan-tat-cai-Claude.cmd` (gọi `tools/install_claude.py` đã xoá từ khi bỏ MCP, ghi cứng node và thư mục cấu hình của máy Dũng). `docs/RUNBOOK_AGENT_CONTROL.md` không còn ghi cứng node của máy Dũng.

## 0.13.3 — 23/11/2026 (việc 1a, 1b, 8, 9: hai cách nghe Việt/Lào, bảng tên theo context, độ trễ)

Họp OTC 23/11: lời Lào bị ghi thành chữ Việt vô nghĩa, mất ba con số % theo kênh; ba buổi 23/11 nghe sai tên ("Dũng" → "dùng", Claude, Mittaphab, OKR, Vimart). Chưa nghiệm thu ở họp thật.

- **Hai cách nghe mỗi mẩu** (việc 1a): phiên có cả vi và lo (đã cài mô hình Lào) thì mỗi mẩu chạy lần lượt turbo-vi rồi BuzzASR-lo, giữ cả hai bản trong `alternatives` (`rv:1`: ngôn ngữ, mô hình, chữ, điểm riêng từng mô hình, tỷ lệ âm tiết Việt hợp lệ n/d, phạt vòng lặp, trạng thái). Dòng chính vẫn là một bản; chọn Lào khi điểm Lào hơn Việt ≥ 0,15; vùng 0–0,25 gắn "chưa phân định" (`READINGS_UNDECIDED`). `follow`/`read`/RAW/recheck in đủ hai bản; bản đọc không còn bị cắt ở 2.000 ký tự. Phiên chỉ vi, chỉ lo, thiếu mô hình Lào giữ đường cũ. Đo offline trên RTX 3050 6 GB: VRAM đỉnh 4,2 GB, RTF 0,24–0,31, p95 ≤ 4,6 s mỗi mẩu; tiếng Việt họp thầu không tụt. **Chưa đạt** nghiệm thu OTC: bản Lào chưa ra ba con số % (issue #10). Tỷ lệ âm tiết Việt chỉ để hiển thị, không dùng để chọn.
- **Tổng hợp đọc hai cách nghe** (việc 1b): `guide/hop.md` có mục "Hai cách nghe của một đoạn" (điểm hai mô hình không cùng thang, đọc cả hai, đặt vào đúng ô theo màn hình/bảng tên/số, không tin bản nào chỉ vì điểm cao, cả hai vô nghĩa thì `[chưa nghe rõ]` + recheck; hai ví dụ Lào). `coverage` đưa đoạn "chưa phân định" vào nhóm CHƯA CHẮC; `follow` không giấu cách nghe thứ hai của dòng bị nghi câu ảo.
- **Bảng tên theo context** (việc 8): file người dự nhận thêm `kind` (người dự, người được nhắc không dự, biệt danh kèm `of`, tên hệ thống) và `weakVariants`; file cũ chạy như trước. Brief có dòng "Được nhắc / biệt danh / hệ thống"; chủ việc ghi bằng biệt danh được đổi về tên thật. Chữ nghe sai mà cũng là từ thường ("dùng") chỉ được sửa khi liền sau là động từ giao việc, kèm `(sửa theo bảng tên)`; biệt danh không bao giờ bị sửa trong chữ.
- **Từ khoá cho bộ nghe (hotwords) có sẵn nhưng tắt mặc định**, bật bằng `pma start --hotwords`: đo offline 23/11 với bảng tên 9 mục, 16/77 mẩu có tên bịa và 62/77 mẩu bị đổi chữ; "Dũng" chỉ ra đúng 1/3 dòng thử, "Claude" 0/3.
- **Độ trễ** (việc 9): giữ lô 60 giây; chiếu cửa sổ Claude cho cả phòng thì `follow --batch 20`; ghi độ trễ đầu/giữa/cuối buổi vào SUMMARY.

## 0.13.2 — 23/11/2026 (việc 2 và 3: tiếng loa lọt micro, tên người nói từ bot Claude, màn hình Google Meet)

Ba buổi Meet 23/11: tiếng loa lọt vào micro bị ghi "Tôi (mic tắt)" khoảng 10 lần trong buổi 14:00; buổi OTC ngoài chủ họp không đoạn nào có tên; họp thầu và họp 14:00 không có ảnh màn hình chia sẻ. Chưa nghiệm thu ở họp thật.

- **Tiếng loa lọt micro không còn là "Tôi"** (việc 2): bộ nghe so đường bao âm micro với âm loa cùng giờ (`MIC_BLEED_ENV`, r ≥ 0,88); host so chữ dòng micro với dòng loa trong ±2 giây (trigram ký tự, chạy được cả chữ Lào/Thái; trùng mạnh → `MIC_BLEED #id`, các dòng cùng khúc theo nhau). Dòng bị cờ hiện "Tiếng loa lọt vào mic (trùng #id)", không vào vai dịch, không vào "Tôi"; chữ và WAV giữ nguyên. Thử lại trên dữ liệu buổi 14:00: bắt 6/10 dòng lọt; 4 dòng Lào/Thái còn lại cần chủ quyết cách làm (issue #8).
- **`tools/bot_speaker_join.py`**: ghép tên người nói từ bản ghi của bot họp Claude (connector meetings) vào dòng PMA theo giờ: tên từ bot, chữ từ PMA; micro là chủ họp; không có lượt nói gần đó thì "?", không đoán. Chỉ đọc.
- **`pma screen` cho Google Meet** (việc 3): tự nhận Zoom hay Meet (`--mode auto|zoom|meet`). Meet: tìm tab "Meet - …" của Chrome/Edge, đọc tên người trình bày từ cây trợ năng, ghi `share_start`/`share_stop` đúng người, chụp vùng trình bày khi ảnh đổi. Vùng trình bày trống hoặc bị che 3 nhịp liên tiếp thì ghi `MÀN HÌNH ẨN` thay vì lưu ảnh trống. Tự chia sẻ thì chỉ ghi bắt đầu/dừng. Zoom giữ nguyên. Chuỗi trợ năng của Meet (nhất là tiếng Lào) và ảnh chụp tab Chrome chưa kiểm trên họp thật.
- `guide/hop.md`: Meet trong `pma screen`, dòng "Tiếng loa lọt vào mic", cách lấy tên từ bot Claude.

## 0.13.1 — 23/11/2026 (việc 10: bức tranh cuộc họp cộng dồn)

Họp OTC 23/11: bản 12 của bức tranh có doanh số từng người, tới bản 26 chỉ còn số tổng; phần thưởng năm 08:49–08:53 không vào bức tranh vì lần lưu cuối thất bại. Chưa nghiệm thu ở họp thật.

- **Host giữ bức tranh thành các mục có nguồn** (quyết định D, việc T, số liệu N, câu hỏi Q, ghi nhận F) trong bảng chỉ-thêm `picture_events` (không sửa, không xoá) và tự dựng Markdown: Mục đích họp · Đang bàn · Đã chốt · Việc–người–hạn · Số liệu · Câu hỏi mở / đã trả lời · Ghi nhận khác.
- **`pma picture update --file - --base N --receipt R [--key K]`**: mỗi lô phiên trung tâm chỉ gửi `add` (mục mới), `fix` (sửa có `expectedOld`, lý do, nguồn; hiện "đã sửa: cũ → mới", mục cũ vẫn giữ) và `dangBan` (thay theo lô). Một giao dịch cho cả mục, bản chụp và số bản; base cũ thì báo xung đột; gửi lại cùng `--key` trả biên nhận cũ. Mục trùng được bỏ qua và báo lại.
- Giới hạn theo từng mục/lần gửi, không theo cả bức tranh; bức tranh lớn đọc theo trang (`--page`), `--json` cho các mục kèm lịch sử sửa. Không bao giờ cắt hay bỏ mục.
- `pma picture --file` (viết lại cả bức tranh) vẫn chạy cho cuộc họp chưa có mục; có mục rồi thì bị từ chối. Nhắc của `follow` và `guide/hop.md` (bức tranh, SUMMARY) chuyển sang lệnh mới. Capability `picture-items/1`.

## 0.13.0 — 23/11/2026 (đợt 1 kế hoạch cải tiến: gỡ lỗi vận hành sau ba buổi họp 23/11)

Kế hoạch: `docs/KE-HOACH-CAI-TIEN-2311.md`, việc 4, 5, 6, 7, 11. Chưa nghiệm thu ở họp thật.

- **Việc nặng nhường GPU cho họp mới** (việc 4): khi `pma start`/`listen` mở họp, host dừng recheck do chính nó chạy cho buổi khác, ghi khoảng còn nợ vào "Chưa làm xong" của buổi đó (`RECHECK_YIELDED`) và tự chạy lại sau `pma stop`. Recheck buổi khác yêu cầu trong lúc họp bị hoãn, không chiếm GPU. Host không tự thoát khi còn recheck. `pma transcribe` chạy trong CLI nên chưa nhường (issue #9).
- **Lệnh lưu không im lặng** (việc 5): picture, translate, participants, summary, tasks, job done in biên nhận ("ĐÃ LƯU … bản N, X ký tự, nguồn #…") hoặc lỗi tiếng Việt nói cần sửa gì (thiếu `--file` / `--sources`, nội dung rỗng, JSON hỏng, #id sai). `pma picture --base N` không có `--file` trước đây rơi vào nhánh đọc nên không in gì; nay báo `SAVE_NEEDS_FILE`. Câu zod "Too small" được dịch thành lời.
- **Role rỗng** (việc 6): `participants` nhận role rỗng là không có role; owner/due rỗng của task cũng vậy.
- **Ân hạn 10 phút** (việc 7): `translate` và `picture` còn lưu được tới 10 phút sau `pma stop` (lô dịch cuối của agent nền); sau đó báo như cũ.
- **Mục đích họp** (việc 11): `pma start --purpose` / `pma purpose` (thông báo, hướng dẫn, giao việc, bàn quyết định). Dòng đầu của `pma brief`; nằm trong context pack (đổi thì các vai đọc lại). Họp thông báo/hướng dẫn: việc, tên, số nêu khi làm mẫu là ví dụ, không vào TASKS. `guide/hop.md` cập nhật theo.
- Test: 7 test cũ (attach, follow, harness) chưa theo hợp đồng 0.12.1 đã được sửa theo đúng hành vi hiện hành; `npm test` 300/300.

## 0.12.8 — 21/11/2026 (chuyển file ghi âm thành chữ; chặn câu Lào bịa)

Họp định kỳ 21/11 (anh Quân chủ trì): giao tìm công cụ chuyển ghi âm WhatsApp / app của Lê Hoàng Duy thành chữ; cùng buổi, 34 dòng chữ Lào là câu bịa của mô hình Lào trên mẩu ngắn trong khi không ai nói tiếng Lào.

- **`pma transcribe <file…> [--out f.md] [--languages vi,lo,th]`** (`tools/transcribe_recording.py`): file ghi âm (.opus/.ogg WhatsApp, .m4a, .mp3, .wav, .mp4) thành chữ trên máy, không mở cuộc họp. Câu bịa bị bỏ và đếm; đoạn Lào/Thái không chắc in kèm bản đọc khác (`↳ lo`); mặc định vi,lo,th (trước đây lỗi khi máy chọn tiếng Thái). Thử 21/11: tiếng Lào thật có bản Lào đúng nghĩa dưới dòng chữ Thái phiên âm; mẩu ngắn 4 giây ra đúng tiếng Việt.
- **Câu tin tức tiếng Lào bị coi là bịa** (`LAO_STOCK_PHRASES`, log-prob < −0,55): "ທ່ານກ່າວວ່າ…", "…ໄດ້ຮັບຜົນກະທົບ…", bầu cử, bộ trưởng… — trong họp trực tiếp, nghe lại và chuyển file; phương án phụ `↳ lo` như vậy không còn in ra. Lời Lào thật (−0,32 ngày 21/11) không bị chạm.
- `docs/GHI-AM-THANH-CHU.md`: tài liệu cho anh Duy (làm được gì, kết quả thử, cách dùng, câu hỏi cần trả lời).

## 0.12.7 — 21/11/2026 (host báo đúng phiên bản; doctor --project)

- Host đọc phiên bản từ `package.json`: trước đây viết cứng `0.12.1`, host 0.12.5 vẫn báo 0.12.1 nên không phân biệt được host cũ/mới (`pma status`, `daemon.json`, `pma doctor`).
- `pma doctor --project <thư mục>` kiểm đúng thư mục đó (trước đây luôn kiểm thư mục đang đứng).
- Thư mục BidOps vẫn còn bản chép kỹ năng hop cũ (PMA 0.11, 04/11): cần thay bằng bản chỉ đường tới `pma guide` thì `/hop` ở đó mới theo quy trình mới.

## 0.12.6 — 21/11/2026 (bảng phần cứng: cài đúng theo máy, không cho chạy khi không đủ)

Owner 21/11: khi triển khai, người cài là Claude trên máy của từng người, nên bảng phần cứng phải nằm trong công cụ.

- **`pma hardware [--json] [--languages …]`** (`tools/hardware.py`, chỉ đọc: nvidia-smi, RAM, đĩa, Windows, mô hình đã cài): bậc `day-du` (NVIDIA CUDA ≥ 6 GB VRAM, RAM ≥ 16 GB: tiếng Việt + Lào), `tieng-viet` (VRAM 4–6 GB hoặc RAM 8–16 GB: không tiếng Lào), `khong-du` (không NVIDIA CUDA / VRAM < 4 GB / RAM < 8 GB / đĩa < 10 GB / không phải Windows). Đã thử: RTX 3050 6 GB, i5-12400F, 16 GB.
- **`pma start` từ chối** (`HARDWARE_NOT_ENOUGH`, trước khi có host hay phiên) khi máy `khong-du`, hoặc họp có tiếng Lào mà máy là `tieng-viet` hay chưa cài mô hình Lào; kèm cách sửa (`--languages vi`, `sh tools/setup_lao_gpu.sh`).
- **`pma doctor`** có dòng `phần cứng` (bậc, máy, lý do); `khong-du` là THIẾU; JSON có `hardware`.
- **`docs/CAI-DAT.md`**: các bước cài cho Claude của người dùng theo bậc máy; `CLAUDE.md` trỏ tới.

## 0.12.5 — 21/11/2026 (nghe lại: bỏ câu ảo từng câu, chọn bản tự tin hơn)

Nghe lại buổi 21/11 bằng mô hình Lào mới dựng: đoạn 09:26:30–09:27:15 có lời Lào thật, BuzzASR đọc đúng ("ລາຄາຖືກ… ເພິ່ນເລືອກສອງແບບນີ້ເວລາປະເມີນ", điểm −0,32), nhưng chữ chính vẫn là bản tiếng Việt có đuôi bịa "Hãy subscribe cho kênh Ghiền Mì Gõ…", và cả bản tiếng Việt cưỡng bức bị bỏ hẳn chỉ vì đuôi đó.

- `recheck`: câu bịa của Whisper (`SILENCE_PHRASES`, câu chào trống, `no_speech_prob` cao) bị bỏ từng câu, phần còn lại của bản đọc được giữ.
- `recheck`: bản cưỡng bức theo một ngôn ngữ tự tin hơn bản máy chọn ít nhất 0,1 (log-prob trung bình) thì thành chữ chính, kèm `pickedBy: "score"`.
- Mô hình đã dựng lại trên máy (không thuộc git): `whisper-large-v3-turbo-ct2` (chính), `buzzasr-lao-ct2` (Lào); FLEURS Lào: CER 20% khi chọn đúng Lào, 49% tính cả các khúc bị chọn sang Thái.

## 0.12.4 — 21/11/2026 (tiếng Lào khi thiếu mô hình Lào: nói rõ, không im lặng)

Họp thầu BV chung 21/11 có người nói tiếng Lào; máy chỉ có large-v3 (mô hình Lào mất 11/11 chưa dựng lại). 57/594 dòng ra chữ Thái, kể cả nhánh `lo`; chị Oanh báo đó là phiên âm chữ Thái, nghĩa sai (khớp ENG-13: CER 100%). Không chỗ nào cảnh báo ngoài một dòng "chú ý" của doctor.

- Bộ nghe: dòng `lo`/`th` khi không có mô hình Lào mang cờ `LAO_MODEL_MISSING`; `read`/`follow` hiện "thiếu mô hình Lào: chữ Thái phiên âm, nghĩa chưa tin"; RAW ghi "chưa có mô hình Lào: chữ Thái phiên âm, nghĩa chưa đáng tin"; `coverage` đưa các dòng đó vào danh sách cần nghe lại.
- `follow` in một lần `CẢNH BÁO TIẾNG LÀO …` ở dòng Lào đầu tiên như vậy.
- `pma doctor`: thiếu mô hình Lào thì dòng cuối là `SẴN SÀNG cho tiếng Việt; CHƯA cho tiếng Lào`, chỉ lệnh `sh tools/setup_lao_gpu.sh`; JSON có `laoReady`.
- `pma guide`: họp có người nói Lào mà doctor báo chưa sẵn sàng tiếng Lào thì báo người dùng trước họp.
- Dòng của buổi 21/11 (trước bản này) không có cờ; nghe lại sau khi dựng mô hình Lào.

## 0.12.3 — 21/11/2026 (báo cáo sau họp theo chỗ mạnh của ghi chú họp Claude 18/11)

Owner 21/11 so ghi chú họp Claude trong Meet (18/11) với SUMMARY/TASKS của pma. Ghi chú đó mạnh hơn ở: mức của quyết định, đề xuất tách khỏi câu hỏi, một danh sách dài sự kiện và số liệu tự hiểu được, nội dung màn hình chia sẻ, việc "tạm" và việc chưa rõ người làm vẫn được ghi. pma giữ chỗ mạnh của mình: mỗi ý dẫn `#id` về đoạn transcript và WAV, nghe lại, độ phủ.

- **SUMMARY** (`pma guide`, mục 6): Tóm tắt một đoạn; Quyết định có mức `Chốt:` / `Tạm:` / `Đồng ý nguyên tắc:`; Câu hỏi mở với `Đề xuất:` cho ý chưa quyết; **Sự kiện & số liệu** (mỗi dòng một sự kiện, giữ nguyên số, kèm `#id`/ảnh); **Màn hình chia sẻ** từ `pma screen`; tên không chắc ghi tại chỗ "(tên chưa chắc, có thể …)".
- **TASKS**: trường mới `certainty: "tentative"` hiện "(tạm)" trước việc; việc chưa rõ người làm vẫn ghi ("Chưa nêu trong họp"); việc mở đầu bằng động từ.

## 0.12.2 — 21/11/2026 (canh màn hình Zoom: ai nói, ai chia sẻ; dựng và thử ngay trong họp thầu BV chung)

Owner 21/11: dùng cuộc họp thật làm nơi dựng và kiểm. Mọi thứ dưới đây chạy trong buổi "Họp thầu BV chung 21/11" với host 0.12.1 đang chạy (chỉ CLI đổi, host không khởi động lại).

- **`pma screen start|stop|status|name`** (`tools/meeting_screen.ps1`, chỉ đọc, chạy trên máy): mỗi 2 giây chụp cửa sổ họp Zoom bằng PrintWindow (bị che vẫn chụp được, thu nhỏ thì không), biết đang chia sẻ qua khung `Share Content` trong cây trợ năng, đọc tên người chia sẻ ("<tên>'s screen") và tên ô có viền "đang nói" #00FF91 bằng OCR có sẵn của Windows, lưu ảnh màn hình chia sẻ khi nội dung đổi. Ghi `screen/screen.jsonl` + `screen/frames/` cạnh WAV. Tự thoát sau 15 phút không thấy cửa sổ họp. `stop`/`status`/`name` dùng được sau khi họp đã đóng (`--session` hoặc cuộc họp gần nhất).
- **`[Tên]` trên dòng chữ** (`read`, `follow`): tài khoản Zoom có viền "đang nói" trong lúc câu đó được nói; `[A→B]` khi viền đổi giữa câu; không viền trong 30 giây thì không ghi tên; dòng micro vẫn là `Tôi`. Tên OCR được làm sạch (biểu tượng micro đọc thành "%"), các biến thể của một người gộp làm một, `pma screen name "<máy đọc>" "<tên đúng>"` sửa dấu (máy chưa có gói OCR tiếng Việt).
- **`MÀN HÌNH …` trong `follow` vai chinh**: ai bắt đầu/dừng chia sẻ, đường dẫn ảnh màn hình chia sẻ để Claude mở và đưa vào bức tranh.
- **Giờ từng câu** (`SEG_RANGE a-b` trong boundary): bộ nghe ghi chỗ của câu trong khúc theo giờ đoạn của Whisper; start/end và host không đổi. Câu cũ không có thì ước theo độ dài chữ.
- Lỗi gặp khi chạy thật, đã sửa: ảnh vùng chia sẻ đôi khi đen (bỏ qua, báo `frame_unreadable`); tiến trình nền khởi bằng Node `detached` chết ngay (dùng `Start-Process`); bộ canh chạy tiếp sau `pma stop`.
- Chưa có: Google Meet; OCR tiếng Việt cần gói ngôn ngữ của Windows; viền xanh là micro của tài khoản, nhiều người chung micro chỉ ra một tên.

## 0.12.1 — 10/11/2026 (gộp: audit A1, không tự tắt, quy trình trong công cụ)

Audit 10/11 (owner U31, OWN-033, OWN-034): 5/8 buổi họp 04–10/11 mất nguyên một file thu 10 phút có tiếng mà không ra chữ, không báo gì.

- **Bộ nghe không còn bỏ file 10 phút** (A1): hai luồng đọc (loa, micro) dùng chung một `Timeline` không khoá nên mất dòng `open` của file mới; thiếu dòng đó bộ đọc lấp im lặng cả file. Nay `Timeline.update` có khoá; bộ đọc tự đối chiếu với file trên đĩa (file kế tiếp có mà timeline chưa thấy thì đọc lại timeline); số file nhảy cóc thì báo `[KHOẢNG TRỐNG ASR] … file thu số N` (`SEGMENT_NOT_READ`) kèm lệnh `recheck`. Một `open` sau `end` (bộ ghi chạy lại) không còn bị coi là hết bản ghi.
- **Canh gác bộ nghe** (K4): bộ nghe gửi nhịp tim mỗi 5 giây kèm trạng thái từng kênh. Host tự chạy lại bộ nghe khi nó im 90 giây, hoặc khi kênh loa chờ âm 90 giây trong khi bộ ghi đã ghi trước; chạy lại tiếp đúng vị trí, không bỏ 10 giây, không tính là lỗi chết. Chờ vì ASR chậm (`waiting_asr`) không phải đứng.
- **Không tự kết thúc, không bỏ cuộc** (T2–T6): `pma shutdown`/tín hiệu dừng host không kết thúc cuộc họp (bộ ghi ghi tiếp, `takeover.json`, host sau tiếp quản); bộ ghi kết thúc vì lỗi (`interrupted`) được chạy lại, chỉ `stop` của owner mới kết thúc; bộ nghe đọc tới `end` mà bộ ghi vẫn chạy thì được chạy lại; bộ nghe/bộ ghi chết nhiều lần thì thử chậm lại (60 giây) với lỗi hiện rõ, không còn `ERROR` dừng hẳn; phần chữ chưa xả xong khi kết thúc được ghi thành khoảng trống `ASR_DRAIN_CUT`.
- **Tiếp quản không đụng tiến trình chưa xác minh** (review 4c21d07): PID còn sống mà giờ khởi động không khớp (hoặc không biết) thì `recorder.state UNVERIFIED`: không gửi tín hiệu, không file STOP, không chạy bộ ghi thứ hai; khi tiến trình đó thoát bộ ghi tự chạy lại. Cùng danh tính mà thiếu chế độ micro thì tiếp quản với `micMode UNKNOWN`. Năng lực `mic-session/2` bắt buộc trước khi gửi `prepare` không micro.
- **Nhật ký bộ nghe** (K6): `asr-log.jsonl` cạnh WAV ghi mọi sự kiện của bộ nghe (khởi động, nhịp tim, khoảng trống, lỗi, đứng, thoát), không ghi chữ.
- **`pma recheck` khoảng dài tự chia đoạn 5 phút**, mỗi đoạn một dòng kết quả (A2; khoảng 10–20 phút từng hỏng).
- **`pma coverage` đủ danh sách**: chữ in hết mọi trang; `--json --after N --limit M` theo trang (B3, trước dừng ở 200).
- **Bảng tên**: biến thể một chữ chỉ khớp đúng như viết ("quân y" không thành "Hoàng Văn Quân") (C1).
- **Quy trình trong công cụ** (OWN-033): `pma guide` in quy trình họp của bản đang cài với đường dẫn đầy đủ (chạy được từ mọi thư mục); `pma guide dich` phần cho agent dịch nền. Kỹ năng `hop` chỉ còn vài dòng chỉ đường; dự án khác dùng đúng bản kỹ năng đó.
- **Bỏ MCP** (OWN-035, owner 11/11): chỉ còn CLI `pma` + kỹ năng `hop`. Đã xoá `src/server.ts`, `tools/install_claude.py`, `tools/mcp_config.py`, `tools/probe.mjs`, `tests/mcp_smoke.test.mjs`, thư viện `@modelcontextprotocol/sdk`; `npm start` chạy daemon. Mã cuối ở thẻ `archive/mcp-adapter-0.12.1`. Đăng ký MCP cũ trong `~/.claude.json` chưa gỡ (chờ owner): phiên mở ở thư mục này sẽ báo MCP không kết nối được, vô hại.
- **`pma doctor`**: một lệnh, mọi máy, chỉ đọc: Node, bản build, `.venv` và gói Python, CUDA/GPU, mô hình (mã băm), nguồn âm, đĩa, host và khoá máy, kỹ năng `hop` + Stop hook của thư mục đang đứng; mỗi mục thiếu có cách sửa; `--json`.
- Kiểm thử: tests/no_self_stop.test.mjs (mỗi quyết định OWN-015/022/028/034 một bài), tests/test_follow_rotation.py (đổi file khi đang đọc với hai kênh, khoá, mất dòng, file thiếu).

## 0.12.1 — 03/11/2026

Nhánh `pma/v5-cursor`, nền `pma/v5-int` `55a0394` (0.12.0 chưa tích hợp).

- **Nội dung nháp chỉ tới host đang chạy, và chỉ tính khi đúng người đọc đúng context** (Codex review 9b02494): `picture`, `translate`, `participants`, `summary`, `tasks`, `job done` không còn tự mở host (`HOST_NOT_RUNNING`); bức tranh, SUMMARY, TASKS qua host cần vai `chinh` đã đọc context hiện tại (`CONTEXT_NOT_READ` / `CONTEXT_NOT_CURRENT`; sau họp `pma brief --as chinh` đọc cuộc họp gần nhất); `pma picture --expect-revision N` báo `PICTURE_REVISION_CONFLICT` thay vì đè bản mới hơn; báo cáo ghi ra đĩa và đọc lại trước rồi mới vào DB, đĩa lỗi thì `REPORT_NOT_WRITTEN` và không ghi gì; gửi lại đúng nội dung không thêm dòng.
- **Biên nhận đọc context, khoá chống gửi lại, token việc nền** (Codex review 8a53bb0): mỗi lần `pma brief --as <vai>` có biên nhận riêng `rcpt-…` do host cấp; bức tranh, SUMMARY, TASKS qua host cần `--receipt` của một lần đọc của vai `chinh` đúng bản context hiện tại (đầu đọc chung `agent` không còn được tính). Biên nhận chỉ chứng minh người cầm nó đã được cho xem bản context đó, không phải định danh hay ACK của người nhận. Năm loại nháp (picture, translations, participants, summary, tasks) kiểm thêm theo schema pma-draft/1; `--key K`: cùng khoá + cùng nội dung trả kết quả cũ, khác nội dung thì `IDEMPOTENCY_KEY_REUSED`; kết quả có receipt `SAVED` (delivered/confirmed: NOT_AVAILABLE). `pma job start` trả token; `job done/fail` thiếu token thì `JOB_TOKEN_REQUIRED`. `listen --no-mic/--mic` khi bộ ghi đang chạy: lưu và khởi động lại bộ ghi như `select`.
- **Khoá, token và bản gốc ghi cùng một lần** (Codex review 9124eb3): khoá chống gửi lại được giữ chỗ TRƯỚC khi lưu và hoàn tất sau, cùng một giao dịch: không ghi được khoá thì không lưu gì, lưu lỗi thì không còn khoá (file báo cáo đã ra đĩa hay bảng tên là bản chiếu, dòng DB là bản ghi). Việc nền và token tạo cùng một giao dịch; việc tạo sau mốc có token mà thiếu token thì `JOB_TOKEN_MISSING`, không coi là việc cũ. Bức tranh, SUMMARY, TASKS qua host BẮT BUỘC `--base <bản đã đọc>` (lần đầu 0): kết quả trễ dựng từ bản cũ bị `PICTURE_REVISION_CONFLICT` / `REPORT_REVISION_CONFLICT`; gửi lại đúng nội dung đã lưu không phải xung đột. `pma status` có `revisions`.
- **`pma stop` không mở host** (03/11): stop (và MCP `session_finish`) chỉ tới host đang chạy; không có host thì `HOST_NOT_RUNNING`, trước đây nó mở host mới chỉ để báo `SESSION_NOT_FOUND`. Không bị chặn theo năng lực: vẫn dừng được host cũ. Runbook cho agent: docs/RUNBOOK_AGENT_CONTROL.md.
- **Host cũ không nhận nội dung nháp** (Codex 03/11: host 0.11 còn chạy sau khi nâng cấp): ping có `protocol` và `capabilities` (`draft-guard/1`, `context-receipt/1`, `job-token/1`, `mic-session/1`; src/protocol.ts). Nháp (picture, translate, participants, summary, tasks, job done) chỉ gửi khi host có đủ năng lực, không thì `HOST_PROTOCOL_OLD` và không gửi gì; `prepare` với `mic:false` cũng vậy (host 0.11 bỏ qua lựa chọn này); `PMA_MIC=0` ở phía lệnh được đưa vào yêu cầu thành `mic:false` cho `prepare`/`select`/`listen` (host đang chạy không thấy biến môi trường của lệnh), rồi kiểm như `--no-mic`. Ghi chú dưới khoá của bức tranh bị chặn ngay ở client. Xem, đọc, theo dõi, dừng họp vẫn dùng được với host cũ. `pma status` có `host.capabilities` / `draftsAllowed`. Đây là lời host tự khai qua token cục bộ: chặn host cũ không biết hợp đồng, không phải xác thực.
- **MCP adapter theo cùng hợp đồng với CLI** (0.12.1): `context_read` trả biên nhận context; `report_save_summary`/`report_save_tasks` cần `receipt` + `expectedRevision`, chỉ gửi cho host đang chạy; `session_prepare`/`source_select`/`hearing_start` có `mic` tường minh. Khoá của bức tranh dành riêng cho `pma picture`: `note_publish` với khoá đó bị `PICTURE_KEY_RESERVED`. Phá vỡ: client MCP cũ không có biên nhận thì không lưu được báo cáo.
- **Tắt micro giữ suốt phiên** (Codex review tĩnh 1c51bc4): `--no-mic` lưu vào context phiên; `select`/`listen` không kèm lựa chọn giữ nguyên, host nhận lại phiên và bộ ghi khởi động lại đều đọc từ đó; bật lại chỉ khi `--mic` hoặc chọn micro. `PMA_MIC=0` vẫn thắng. Mặc định vẫn ghi micro (OWN-027).
- **Giao diện với BidOps** (docs/BIDOPS_INTERFACE.md): PMA là công cụ nghe/tổng hợp/provenance; mạng agent và gói seat thuộc BidOps.
- **Vai của từng người qua host** (cowork, docs/COWORK_3CLAUDE.md): `pma seat` tạo vai giả lập cho Dũng / Quân / Oanh trên máy này (nhãn "vai giả lập", không bao giờ báo là đã nối); host tự tạo mã vai và thế hệ, mã chỉ hiện một lần, tạo lại vai thì mã cũ hết dùng. `pma role --seat` là biên nhận đọc context; `pma reply/accept/decline --seat` chỉ nhận khi vai đã đọc bản context hiện tại (CONTEXT_NOT_CURRENT), ai trả lời và thế hệ nào lấy từ sổ của host, không từ lời người gọi. Trả lời không chốt gì: `pma converge` gom đề xuất, việc bị từ chối, quá hạn, câu hỏi treo về phiên trung tâm; `converge promote` chỉ đưa vào sổ quyết định dưới dạng đề xuất, ghi rõ của vai giả lập nào. Claude từ xa: `REMOTE_NOT_CONNECTED` (chưa có endpoint, consent, kết nối thật). Theo review Codex a3e1fb3: thế hệ vai so với mọi consumer; host bắt buộc kèm context khi trả lời.
- **Tiến độ từng vai bền qua host restart** (ENG-31):
  - con trỏ đã ack và giờ của mỗi vai ghi thêm vào bảng SQLite `followers`;
  - host mới nhận lại cuộc họp còn ghi thì `chinh` và `dich` đọc tiếp đúng chỗ, không chiếu lại 40 dòng;
  - không khôi phục nhịp tim hay lease: tiến trình follow còn chạy giành lại vai ngay, không bị `FOLLOWER_BUSY`;
  - bảng mới, thêm vào; bảng cũ không đổi, bản 0.11/0.12.0 bỏ qua bảng này.
- **`pma recheck`/`pma stop` không còn "fetch failed" khi host làm lâu** (ENG-32; lỗi thật ở họp thầu 03/11, host 0.11: `pma recheck 1775` báo `{"error":"fetch failed"}` khi bộ nghe đang chạy):
  - nguyên nhân: CLI gọi host bằng `fetch`, mà `fetch` của Node bỏ chờ sau 300 s chưa có header trả lời (`UND_ERR_HEADERS_TIMEOUT`), bất kể CLI cho chờ 15 phút (recheck) hay 20 phút (stop). Tái hiện bằng server giả cùng giới hạn của host, trả lời sau 330 s: `FAIL after 307 s … UND_ERR_HEADERS_TIMEOUT`;
  - sửa: `src/client.ts` gọi `/rpc` bằng `node:http`, giới hạn duy nhất là thời gian của từng lệnh;
  - host vẫn làm tiếp và lưu kết quả recheck khi CLI mất kết nối, nên chạy `pma coverage` trước khi gọi lại.
- **`BỘ NGHE ĐỨNG`** (ENG-33; lỗi thật ở họp thầu 03/11): từ 09:08 một host PMA thứ hai (bản thử `PMA_MIC=0`, cổng 18816) ghi trùng loa và chạy bộ nghe riêng, GPU 6 GB đầy, bộ nghe của cuộc họp đứng khoảng 20 phút. Suốt lúc đó `status` vẫn báo `LISTENING`, trễ 1,2 s (số của đoạn cuối cùng làm xong), không lỗi. Nay host báo `captureInfo.asrStalledSeconds` khi bộ nghe đang nghe mà 90 s không gửi gì; `pma follow` in `BỘ NGHE ĐỨNG` thay cho cảnh báo trễ; skill `hop` ghi cách xử lý. Không tự dừng hay khởi động lại gì.
- **Một máy chỉ một host họp** (ENG-36; họp thầu 03/11). Trước khi nạp model, mở thiết bị, ghi âm, nghe lại hay nhận lại cuộc họp, host lấy khoá máy `runtime.lock` (thư mục `PMA_LOCK_DIR`, mặc định `%LOCALAPPDATA%\pma`), không phụ thuộc checkout, thư mục dữ liệu hay cổng. Host thứ hai bị từ chối `RUNTIME_BUSY`, kèm pid, cổng, thư mục dữ liệu của host đang giữ.
  - Khoá không có hạn giờ. Chỉ hết hiệu lực khi host giữ nó đã mất: PID chết, hoặc PID còn sống nhưng giờ khởi động khác (PID bị dùng lại).
  - Host chết mà bộ ghi/bộ nghe của nó còn chạy thì máy vẫn bị giữ; chỉ host cùng thư mục dữ liệu được nhận lại cuộc họp đó.
  - Phiên fixture (không âm thanh, không model) không lấy khoá. `recheck` sau họp mượn khoá trong lúc nghe lại.
  - Giành khoá cũ một host một lúc (khoá phụ `runtime.lock.takeover`): host thứ hai đã thấy khoá cũ không dời được khoá mới của host thứ nhất (review Codex 5e903de, điểm a; có test xen kẽ tất định).
  - Chỉ nhả khoá khi không còn gì của host chạy: bộ nghe, bộ ghi, `recheck`, hay dọn dẹp chưa xác nhận (`CLEANUP_UNCONFIRMED`) (review điểm b). Host thoát trước thì khoá ở lại kèm PID cho quy tắc tiến trình mồ côi.
  - Giới hạn: host bản cũ (0.11, 0.12.0, bản thử `PMA_MIC=0` hiện tại) không biết khoá này nên không bị chặn.
- **`pma status` và MCP `session_status` chỉ đọc** (ENG-37): không có host thì trả `NOT_RUNNING` kèm ai đang giữ máy, không tự bật host (03/11: `pma status` của một phiên khác đã bật host 0.11 lúc 09:01). MCP adapter không còn bật host khi khởi động; lệnh đầu tiên cần host mới bật nó.
- **Công việc "đã lưu" khác "đã in"** (ENG-38): mỗi vai có `committed` = dòng cuối mà mọi dòng tới đó đã xong: với `chinh` là đã có bức tranh dẫn tới nó; với vai dịch là không cần dịch (bị ẩn, không phải Lào/Thái, câu ảo) hoặc bản dịch đã lưu. Tính từ dữ liệu đã lưu nên đầu ra và các dòng nó phủ được ghi cùng một lần; lưu lỗi thì không tiến. `follow` bật lại đọc tiếp từ `committed`, không từ chỗ đã in. Không thêm bước nào cho model.
- **Một phiên trung tâm, dịch thô chạy nền** (OWN-031, U29; skill `hop`): phiên `/hop` xúc tiến cuộc họp và trả lời owner; dịch thô Lào/Thái tuỳ chọn, chạy như agent nền Haiku (follow `--minutes 9` lặp lại), không mở phiên chat; phân tích dài cũng chạy nền. `pma read` của owner in `→ (Claude dịch)` dưới dòng đã dịch. Owner chỉ nói ý định; lệnh là việc của agent. Giới hạn: agent nền không tự báo vào chat, chỉ báo khi kết thúc; chưa dùng ở họp thật; chưa có test đầu-cuối qua agent thật.
- **Kiểm mốc thời gian đoạn nhận dạng trước khi tin** (ENG-39; đợt kiểm âm thanh riêng 03/11 thấy đoạn báo vượt độ dài file vào): mốc không phải số, âm, cuối trước đầu, dài hơn một khúc (25 s), giờ thật hỏng, sau hiện tại hoặc trước phiên thì đoạn vẫn giữ chữ cho RAW nhưng bỏ mốc, gắn `TIMESTAMP_INVALID <lý do> {giá trị thô}`, không đẩy vị trí nhận dạng, và dòng micro mất `MIC_SHARE_OK`. Không kẹp mốc.
- **Bản dịch lưu lại không xoá bản cũ** (ENG-40): lưu lại cùng chữ thì không đổi gì; khác chữ thì bản cũ chuyển sang `translation_history` (chữ, giờ tạo, giờ bị thay).
- **Người phụ trách có nguồn gốc** (ENG-41): `ownerBasis` = `stated` / `confirmed` / `inferred`. Suy luận hiện "(suy luận, cần xác nhận)" và không vào "Việc của tôi". Skill: lúc kết thúc, dừng hoặc chờ agent phân tích nền, việc bỏ dở ghi vào SUMMARY.
- **Sửa theo review Codex 1def228 và ee528c1** (ENG-42):
  - khoá phụ giành khoá: xuất hiện nguyên vẹn (hard-link một file tạm đã đầy), không bao giờ bị lấy từ người giữ còn sống dù cũ bao lâu, chỉ người giữ đã mất mới mất nó; người giữ chỉ xoá khi nó còn là của mình. Test: host khác thử giành ngay trong vùng găng của host kia;
  - bộ ghi gắn sẵn không chịu dừng (STOP rồi kill vẫn còn): giữ PID và trạng thái `STOP_UNCONFIRMED`, giữ khoá máy; host khác vẫn `RUNTIME_BUSY` tới khi tiến trình thật sự mất. Khoá ghi PID bộ ghi còn sống cả sau khi phiên đã đóng;
  - `committed` của `chinh` là hợp đồng mốc cao của bức tranh cả cuộc họp: bản lưu khi `chinh` đã được giao tới N, dẫn tới M, phủ tới min(M, N), chốt lúc lưu (`coversUpTo`). Dẫn trước một dòng chưa giao không phủ gì. `status` tính mà không ghi gì; chỉ `next`/`release` lưu;
  - đoạn nhận dạng được đối chiếu với khúc ghi thật trong `timeline.jsonl` (seg, kênh, lúc mở, các tick số mẫu): nằm ngoài khúc đó thì `PAST_ITS_SEGMENT`/`BEFORE_ITS_SEGMENT`. Đoạn không tin được mốc giờ là chữ suy giảm chỉ cho owner: bỏ dấu nghe trực tiếp (`SOURCE_TIME_UNTRUSTED`), nên không vai chia sẻ nào nhận;
  - review 13cd5e8: test không còn đụng PID thật nào (bộ ghi "không chịu dừng" giả qua điểm chèn `alive`/`killPid` của runtime, thay cho PID hệ thống); khoá phụ của host đã chết không bao giờ bị host khác gỡ (đóng an toàn, lỗi chỉ đúng file cần xoá); lệnh dừng tới bộ ghi qua ống của nó trước mọi lần ghi đĩa (file STOP, daemon.json, khoá), có test thứ tự với file STOP ghi lỗi;
  - skill: owner nói kết thúc thì `./pma stop` **ngay**, trước mọi chờ dịch/phân tích; dịch nền vẫn nhận lô cuối trong lúc `stop` cho nhận dạng nốt.
- **Kiểm lại micro ngay lúc giao cho vai chia sẻ** (ENG-44): bộ nghe gắn `MIC_SHARE_OK` một lần lúc nhận dạng; nay host còn đối chiếu lại timeline hiện có (luật `share_ok` chép sang `src/mic_share.ts`, test so cùng ca với `tools/mic_state.py`) ngay trước `next`/`read` của vai chia sẻ. Không còn đủ bằng chứng (micro không ON suốt dòng +1,5 s, bộ đọc không còn thấy sống, không có giờ thật) thì dòng bị gắn `MIC_SHARE_REVOKED <lý do>` và không bao giờ được giao nữa; owner, RAW, WAV giữ nguyên (OWN-027). Giới hạn: phần đã giao trước khi bằng chứng đổi thì không lấy lại được.
- **Lưu lỗi dòng N không chặn dòng N+1** (test): bản dịch N+1 vẫn lưu và giữ; mốc `committed` đứng trước N; bật lại thì giao lại từ N, lưu lại N+1 cùng chữ không đổi gì.
- **Một điểm kích hoạt từ mọi thư mục** (ENG-47, Sonnet B): lệnh `pma`/MCP ở checkout hay thư mục dữ liệu khác nối vào đúng host đang giữ máy (`attached.via: machine`), kiểm pid, cổng, địa chỉ loopback trước khi gửi token; không bao giờ mở host thứ hai khi có host giữ máy còn sống (không với tới được thì `RUNTIME_BUSY`). `pma status` vẫn chỉ đọc.
- **Gói context có phiên bản và nguồn gốc** (ENG-45, Sonnet A): `src/context_pack.ts`; mỗi follow ghi lại đã đọc phiên bản nào (`CONTEXT v…`), `status` cho từng vai `READY`/`DEGRADED`/`NOT_READY`/`NEEDS_REBIND`; context đổi giữa họp thì follow tự đọc lại. Thiếu context không chặn ghi âm, nhưng không chốt gì dựa trên phần thiếu.
- **Việc nền, câu hỏi chờ chủ, suy giảm** (ENG-46, Sonnet C): `src/jobs.ts`; `pma job`, `pma ask`/`answer`/`questions`, `pma degraded`. Câu hỏi nhắc một lần rồi vào "Câu hỏi mở"; suy giảm báo một lần; `stop` dừng việc còn chạy, xếp câu hỏi còn mở và in `unfinished` cho SUMMARY.
- **Test không bao giờ chạm host thật của người dùng** (ENG-48; review Astra 75feff5): từ khi client nối vào host giữ máy, một test chỉ đặt thư mục dữ liệu và cổng tạm vẫn có thể tìm thấy host thật qua khoá máy của người dùng rồi gọi prepare/finish/shutdown/purge. Nay hai lớp chặn: ở chế độ thử (`PMA_TEST_MODE=1`) mà không có `PMA_LOCK_DIR`, khoá máy nằm trong thư mục dữ liệu của test; và client ở chế độ thử chỉ dùng host trả lời `testMode: true`, mọi host khác chỉ nhận được ping. Test `follow` dùng host giả giờ chạy ở chế độ thử. Chưa chạy (giữ của phiên gốc).
- **Xúc tiến: quyết định → việc → kết quả** (ENG-49, Sonnet D, owner 03/11): `src/decisions.ts`; `pma grant` (thẩm quyền chỉ từ lời chủ), `propose`, `decide`, `change` (thay quyết định), `withdraw`, `act`, `action done|fail|rollback`, `decisions`. Không có thẩm quyền thì không chốt và tạo một câu hỏi chờ đúng người. `stop` in `decisions` cho SUMMARY. Skill có mục "Xúc tiến" là việc chính.
- **Context: đọc mới là biên nhận** (ENG-45 sửa theo review): `pma brief --as <vai>` ghi nhận vai đó đã đọc phiên bản nào; follow không còn tự xác nhận thay, chỉ nhắc `CONTEXT CHƯA ĐỌC`/`CONTEXT ĐỔI`. `pma correct` (nghe sai → đúng, xác nhận hay suy luận, cuộc họp hay công ty, nguồn) và `pma doc` vào gói context; brief in phần sửa và tài liệu. Bản sửa người dùng xác nhận luôn thắng bản suy luận.
- **File nháp đi qua host, không ghi vào `.local`** (OWN-032, owner 03/11: "Giữ chặn, qua host"): `--file -` đọc nội dung từ stdin ở `participants`, `start --participants`, `picture`, `translate`, `summary`, `tasks`, `job done`; skill bỏ mọi bước ghi `.local/drafts`. `owner.json` tạm bỏ: tên lấy từ `pma start --me` (chỉ là thông tin). Luật chặn `.local/**` không đổi.
- **Tắt micro tường minh tới được bộ ghi** (review Codex f6d5dc8): `PMA_MIC` nay được chuyển cho host khởi động qua WMI (danh sách env của client và host); `pma start --no-mic` quyết trước khi nguồn loa đã nhớ tự bật bộ ghi; `select --no-mic` khi bộ ghi đang chạy có micro thì khởi động lại bộ ghi không micro ngay. Mặc định không đổi: micro luôn ghi (OWN-027). Test `tests/no_mic.test.mjs` (bộ ghi giả, chỉ xem tham số) chưa chạy.
- **Bộ khung test cách ly** (Sonnet E, `tests/harness.mjs`): mỗi test có gốc, dữ liệu, khoá riêng; trước mọi lời gọi (kể cả dọn dẹp sau khi test hỏng) phải chứng minh host là host thử do chính test bật; không thì không gửi gì. Các test tích hợp daemon/afterwards/capture/follow/session đã chuyển sang. Chưa chạy.
- **Test tiến trình thoát muộn** (Sonnet F, `tests/fake_process.mjs`, `tests/late_exit.test.mjs`): chưa chạy. Chúng chỉ ra ba lỗ, đã sửa:
  - không đọc được còn sống hay không (lỗi, hoặc giá trị lạ) nay coi là còn sống, giữ khoá; trước đó có thể văng lỗi hoặc nhả khoá;
  - bộ nghe thoát muộn sau dọn dẹp chưa xác nhận nay là xác nhận dọn xong, không còn bị coi là sập rồi bật lại;
  - lệnh nhả khoá định kỳ của host không còn làm văng lỗi.
- **Kịch bản thử giả lập Dũng–Quân–Oanh** (`tests/pilot_dqo.test.mjs`, chưa chạy): thẩm quyền từ chủ, đề xuất chờ đúng người, quyết định thành việc, đổi quyết định chặn việc cũ, việc nền và câu hỏi vẫn hỏi được, kết thúc báo đủ. Chạy trong tiến trình, runtime chế độ thử, không host, không tiến trình con. Không phải test đầu-cuối qua agent thật.
- **`runtime.test` không bao giờ nạp bộ nghe thật:** `PMA_WARM=0` cho cả file và `warm:false` ở runtime không phải chế độ thử (review Astra 75feff5).
- **Rào theo cuộc họp:** id của việc nền, câu hỏi, quyết định, việc làm thuộc cuộc họp khác thì bị từ chối (`…_OF_ANOTHER_MEETING`).
- **Giới hạn:** test của ba phần này đã viết nhưng **chưa chạy** (lệnh giữ của phiên gốc cho mọi test có tác động tiến trình); chỉ `tsc` qua. Chưa có test đầu-cuối qua agent Claude thật.
- **Bảng ngoại lệ** [docs/EXCEPTIONS_0_12.md](docs/EXCEPTIONS_0_12.md): im lặng không phải đồng ý, tư duy ngược các kết cục phải tránh, từng ngoại lệ với việc an toàn, cần xác nhận, phục hồi, phần đã có và phần chưa có.
- **Bức tranh cuộc họp tới 30.000 ký tự** (ENG-34; họp thầu 03/11: họp 30 phút đã chạm giới hạn 8.000 ký tự của ghi chú). Ghi chú thường vẫn 8.000.
- **Báo cáo sau `pma stop` không cần `--session`** (ENG-35; họp thầu 03/11: `pma summary`/`pma tasks` báo "expected string, received undefined"). Sau `stop` host rời đi, lệnh kế tiếp mở host mới không có cuộc họp nào; `summary`, `tasks`, `raw` (như `recheck`, `coverage` đã làm) nay lấy cuộc họp đang mở, nếu không có thì cuộc họp gần nhất. Lệnh cần cuộc họp đang mở mà không có thì báo `NO_OPEN_SESSION: không có cuộc họp nào đang mở; thêm --session <id> (pma history)`.
- **Lời nhắc `NHẮC GHI CHÚ`** chỉ sang `pma picture --file … --sources …`, không còn `pma note` (bức tranh đã thay ghi chú cuốn chiếu từ 0.11).
- **Sửa khoá baseline:** khoá 0.12.0 hash `AGENTS.md`, `README.md`, `docs/PRODUCT_BASELINE.md` theo bản CRLF trong worktree tích hợp, trong khi git lưu LF. Mọi checkout mới vì vậy FAIL `verify_baseline` ở ba file đó. 0.12.1 khoá lại từ checkout sạch (LF).
- **Giới hạn còn mở:** như 0.12.0, trừ mục "tiến độ follower nằm trong bộ nhớ host" đã đóng. Lease vẫn chỉ ở bộ nhớ.
- **Trạng thái:** implemented trong worktree riêng; xem dòng Test bên dưới. Chưa integrated, chưa released, chưa used ở họp thật.

## 0.12.0 — 01/11/2026

Refactor plan v5 (Codex audit → Opus quyết, 3 agent Sonnet làm song song trong worktree `pma/v5-host`, `pma/v5-worker`, `pma/v5-panel`, Opus gộp ở `pma/v5-int`). Plan và cách xử lý bản review độc lập S4: [docs/PLAN_0_12.md](docs/PLAN_0_12.md).

- **Lời mic tắt/không rõ không tới phiên dịch đang share** (OWN-030, U27):
  - Host lọc trước khi giao cho mọi vai khác `chinh` (`next`, `pma read --as`). Dòng ẩn mất cả chữ lẫn `↳`; con trỏ vẫn đi qua.
  - Dòng micro chỉ được giao khi có `MIC_SHARE_OK`: bộ nghe chỉ gắn cờ này khi **cả đoạn** là mic bật (`whole_on`), không theo đa số. Nhãn đa số giữ cho RAW.
  - Dòng loa chỉ được giao khi host đã gắn nguồn gốc nghe trực tiếp (`SOURCE_LIVE_FOLLOW`). Replay file trộn bị chặn, follow in một dòng `GIỚI HẠN` không nội dung.
  - Tiếng loa của người dự vẫn được dịch khi mic tắt. Phiên tổng hợp, WAV và RAW không đổi.
- **Gộp dòng giữ nhãn** (G7): không gộp qua ranh giới mic bật/tắt/không rõ hay kênh; nhóm lặp in kèm nhãn.
- **Gỡ bảng web cũ** (ENG-29): bỏ `web/index.html`, `GET /`, cookie, `/api/*`, SSE, `panel.json`; mọi đường ngoài `/rpc` trả 404. Nhập tay giữ bằng `pma say --text` (RAW ghi "nhập tay"). `probe.mjs`, `doctor.py`, stop hook chuyển sang `/rpc`.
- **Follow tin cậy hơn, bề mặt model không đổi** (ENG-30):
  - con trỏ vai = chỗ đã in (`ack`), không mất lô khi follow bị ngắt;
  - một tiến trình một vai (`lease`, 90 s); MCP không lease không đổi tiến độ của vai đang có người giữ;
  - `release` trước BẬT LẠI / KẾT THÚC / DỪNG; vai share bật lại chỉ chiếu lại 40 dòng gần nhất (`BỎ QUA` không nội dung);
  - `pma picture` lưu lại cùng nội dung không tạo bản mới.
- **Tài liệu:** DECISION_LOG v0.12.0 (U26–U28, OWN-029/030, ENG-28..30, ENG-03/17 ghi đã thay), baseline v0.12, skill `hop` (brief dịch thô chỉ dùng brief/follow/translate, không in dòng `[Tôi]` riêng).
- **Sửa sau review độc lập của bản tích hợp** (agent review + peer review Codex, 01/11):
  - stop hook bảo vai dịch đọc bằng `./pma read --as <vai>` (trước đó là read đủ của owner: có thể in lời mic tắt lên màn hình share); `unread` của vai share chỉ đếm dòng nó được thấy;
  - `follow` ghim cuộc họp: mọi `next`/`read`/`release` mang `sessionId`; cuộc họp A kết thúc và B mở giữa hai lần gọi thì tiến trình A in nốt, nhả vai, `KẾT THÚC`, không bao giờ đọc/giữ/ack B; `--session` khác phiên đang mở bị từ chối;
  - `release` sau khi phiên vừa kết thúc vẫn ghi ack cuối nếu đúng phiên + vai + lease (không mở lại phiên); lease cũ hoặc phiên khác không đổi gì;
  - micro: `MIC_SHARE_OK` chỉ khi mic còn đọc là bật thêm 1,5 s sau đoạn và bản ghi đã tới mốc đó (bộ đọc nút micro trễ ~1 s); dòng micro cần cả `SOURCE_LIVE_FOLLOW`;
  - micro, sống của bộ đọc (peer review PMA-MIC-READER-LIVENESS): âm thanh còn chạy không chứng minh bộ đọc nút micro còn sống. Bộ ghi viết lại trạng thái không đổi mỗi 2 s (nhịp tim); bộ nghe chỉ gắn `MIC_SHARE_OK` khi thấy bộ đọc tự động đọc ở/trước đầu đoạn, **có một lần đọc ở/sau mốc cuối đoạn + 1,5 s** (quan sát dương qua mốc cuối, không phải lần đọc cũ kéo dài; peer review PMA-LIVENESS-BOUNDARY) và không hở quá 4 s giữa các lần đọc (`reader_alive`). Chưa có lần đọc đó lúc xử lý đoạn thì giữ lại, tiếng loa vẫn đi qua. Mục `pma me` thủ công không tính là dấu hiệu bộ đọc sống;
  - micro, nhãn thủ công (peer review PMA-MANUAL-LABEL-PUBLICATION): `pma me` (ENG-26, kỹ thuật) chỉ đổi nhãn RAW. Chia sẻ (`share_ok`) cần cả nhãn ON lẫn **bộ đọc tự động** thấy ON suốt đoạn: `--on` thủ công trên OFF/UNKNOWN tự động không được chia sẻ, `--off` thủ công trên ON tự động cũng không. Không có quyết định owner nào cho ngoại lệ này; OWN-030 (01/11) áp dụng;
  - `GIỚI HẠN` đọc `status.replay` (trước đó đọc nhầm chỗ nên không bao giờ in);
  - lỗi gọi tạm thời lúc giành vai được thử lại như vòng chính rồi `DỪNG`, không văng ra ngoài;
  - test Python cho tiếng loa thật (không im) trong lúc mic tắt.
- **Giới hạn còn mở (ghi rõ, chưa sửa):**
  - giới hạn cảm biến còn lại: không có phát hiện tắt mic tức thời: bộ đọc hỏi nút micro khoảng mỗi giây, nên một lần tắt mic chỉ thấy được ở lần hỏi sau (đã đệm 1,5 s và đòi lần đọc sau mốc đó); nếu giao diện Zoom/Meet chậm cập nhật nút hơn mức đó thì vẫn có thể lọt. Bộ đọc còn sống nhưng đọc sai nút (giao diện Zoom/Meet đổi) thì không phát hiện được: 1,5 s và nhịp tim chỉ chứng minh bộ đọc còn chạy, không chứng minh nút micro đúng;
  - `pma me --on` (thủ công) không đủ để chia sẻ khi bộ đọc tự động không chạy: lời "Tôi" lúc đó chỉ ở phiên tổng hợp/RAW;
  - lời "Tôi" lúc mic bật có thể không lên phiên dịch khi nhận dạng theo kịp sát thời gian thực (bản ghi hoặc lần đọc micro chưa tới mốc +1,5 s lúc xử lý đoạn): chọn ẩn khi thiếu bằng chứng; đo tỷ lệ này ở họp thật;
  - lệnh MCP không lease có thể đẩy con trỏ `chinh` đúng lúc lease cũ vừa hết hạn (90 s) mà tiến trình mới chưa giành lại; tiến trình cũ đang chờ có thể giành vai trước tiến trình bật lại ở phút 29;
  - tiến độ follower nằm trong bộ nhớ host, không bền qua host restart.
- **Test (worktree `pma/v5-int`):** lần chạy tích hợp đầu Node 97 qua / 1 hỏng (test đếm số lần hỏi trong cửa sổ 1 s, phụ thuộc tải máy; sửa test giữ bất biến) → 98/98. Khi sửa theo peer review micro, test host thật hỏng 1/3 lần chạy riêng (đọc cursor trước khi ack của dòng vừa in tới host ở lần hỏi kế); sửa test chờ ack, 4/4 lần qua. Sau các sửa trên: Node 100/100 (exit 0); Python 155 chạy = 154 qua + 1 bỏ qua (BuzzASR không cài) (exit 0). Không có test âm thanh thật, micro, ASR hay host thật.
- **Trạng thái:** implemented + tested trong worktree riêng. Chưa integrated vào nhánh chính của owner, chưa released, chưa used ở họp thật.

## 0.11.0 —31/10/2026

Audit thiết kế 31/10 (owner: "có vẻ bạn đang làm sai thiết kế").
- Fable 5.1 audit kiến trúc độc lập, chỉ để tham khảo. Báo cáo: `.local/drafts/AUDIT-KIEN-TRUC-20261031.md`.
- Opus quyết theo câu trả lời của owner: `docs/PLAN_0_11.md`, `docs/PRODUCT_BASELINE.md` v0.11.
- 5 agent Sonnet làm song song (R, W, H, L, C), Opus gộp và nối.

- **Định hướng:**
  - Claude trong phiên dùng công cụ phục vụ owner và cuộc họp, real-time.
  - Sống theo phiên họp, không dịch vụ chờ sẵn.
  - Việc chính là context trước họp.
  - Không thi đấu AI của Zoom/Meet.
- **Bộ ghi hộp đen** (`tools/recorder.py`, `tools/timeline.py`):
  - loa + micro → WAV khúc 10 phút + `timeline.jsonl` (giờ thật ↔ mẫu, mất mẫu, đổi thiết bị, trạng thái micro);
  - không model; lỗi thiết bị thì khúc mới ≤ 2 s;
  - sống khi host chết; chỉ dừng khi có `stop`, file `STOP` hoặc trần 12 giờ.
  - `tools/mix_audio.py` ghép `meeting-mix.wav` theo giờ thật.
  - **WAV giữ tới khi người dùng xoá.**
- **Bộ nghe đọc từ WAV** (`audio_worker.py --follow`, `tools/follow_source.py`):
  - đọc từ giây 0, đuổi kịp (thử 42 s âm thanh: xong trong 49 s kể cả 34 s nạp model);
  - lỗi ASR một đoạn thành `[KHOẢNG TRỐNG ASR]` rồi chạy tiếp;
  - `stop` đọc nốt; chạy lại sau lỗi bằng `--from-wall`.
- **Host theo phiên** (`src/daemon.ts`, `src/runtime.ts`):
  - `pma start` nạp model và tự ghi nếu nguồn loa lần trước còn;
  - không còn trần 2 giờ;
  - bộ nghe chết thì chạy lại 3 lần/10 phút; bộ ghi chết thì chạy lại;
  - host mới gắn lại phiên có bộ ghi còn sống;
  - `stop` dừng ghi → đọc nốt → ghép WAV → RAW → host thoát.
- **Nghe lại là việc của Claude:**
  - `pma recheck <#id>` hoặc `--from/--to`: nhận dạng lại từ WAV với beam 8, các phương án vi/lo/th. RAW ghi `(đã nghe lại)`.
  - `pma coverage` liệt kê chỗ có âm mà không có chữ, đoạn lỗi, đoạn không chắc.
- **Ba ngôn ngữ Việt / Lào / Thái** (`th` mới):
  - Bộ dò Whisper không tách được Lào–Thái (AUC 0,50), nên đoạn Tai chạy cả hai mô hình và chọn theo điểm (AUC 0,91 clip đủ).
  - Phương án còn lại gửi kèm (`↳ lo:`/`↳ th:`) để Claude dịch theo nghĩa.
  - FLEURS: Thái CER 11,3%, Lào 23,9% (34 clip đi `lo`), Việt 4,69%.
  - Lào/Thái tách đúng khỏi Việt 100% trên clip đủ. Đoạn ngắn 1,5–3 s: Lào 81%, Thái 59% đúng ngôn ngữ (88% đúng nhóm).
  - **Lào nghe ra chữ Thái → dịch Việt** (10 cặp, Opus chấm khi đọc chữ Thái theo âm Lào): đúng nghĩa 5, ý chính 3, sai 2 (một sai số, một bị cắt cụt). Skill dặn đọc theo âm Lào và đối chiếu số giữa hai bản.
- **Micro "Tôi" phân loại:**
  - `tools/mic_state.ps1` đọc nút micro Zoom và Meet (Chrome/Edge) qua UI Automation, chỉ đọc.
  - Đoạn "Tôi" mang nhãn mic bật / mic tắt (nói riêng) / không rõ.
  - `pma me --on/--off/--auto`.
- **Context trước họp:** `pma brief` (≤ 2 KB), `pma participants`, `pma start --participants`, `.local/context/owner.json`. Tên dễ nghe sai của người dự vào bảng tên.
- **Hai phiên khi họp (giữ):**
  - dịch thô Haiku lô 15 s = "màn hình" owner share cho người dự, gửi lô ngay khi có dòng lo/th;
  - tổng hợp Sonnet lô 60 s chat với owner.
  - `follow` tự thoát phút 29 và in `BẬT LẠI`.
  - Không build màn hình web.
- **Tài liệu:**
  - PRODUCT_BASELINE 0.11 là chỗ chốt duy nhất; DECISION_LOG có U23–U25, OWN-021..028, ENG-24..27.
  - 11 tài liệu cũ + `handoff/` sang `docs/history/`.
  - CLAUDE.md, AGENTS.md, README, project.json, skill `hop` viết lại.
- **Chạy thật trên máy owner 31/10** (Google Meet mở một mình trên Chrome, phát file công khai Việt–Lào ra loa):
  - Nút micro Meet đọc đúng: "Turn off microphone" → on, "Turn on microphone" → off, trễ ~1 s; sổ thời gian ghi đúng lúc tắt/bật.
  - Tìm và sửa hai lỗi chỉ lộ ra trên thiết bị thật: bộ ghi khoá chết khi hai luồng cùng nạp DLL (PortAudio + numpy), và micro báo `-9999` vì luồng mở thiết bị chưa khởi tạo COM.
  - Sau khi sửa:
    - lần mở phiên thứ hai bộ ghi tự chạy 2 s sau `pma start` (nhớ nguồn loa);
    - WAV loa 101,29 s, micro 100,36 s, file ghép 101,29 s;
    - `pma stop` 1 s;
    - `pma coverage` liệt kê 5 đoạn Lào/Thái chưa chắc;
    - `pma recheck #1764` (22 s) cho bản Lào đủ ý hơn;
    - host tự thoát sau 2 phút rảnh.
- **Phiên tổng hợp giữ bức tranh cả cuộc họp** (owner: "lô 60s phải đảm bảo được toàn bộ cảnh họp liên tục"):
  - `pma picture` đọc, `pma picture --file f.md --sources …` lưu bản mới;
  - `follow` của phiên tổng hợp in `CẬP NHẬT BỨC TRANH` sau mỗi lô;
  - brief chỉ bản mới nhất;
  - SUMMARY dựng từ bức tranh cuối.
- **Kiểm:**
  - 70 test Node, 122 test Python; chạy thật bộ nghe/nghe lại trên GPU bằng file công khai.
  - **Không thu âm thật để tự kiểm.** Bộ ghi với thiết bị thật, Meet UI Automation, hai phiên và họp dài sẽ kiểm ở buổi họp thật tiếp theo.

## 0.10.1 —31/10/2026

- Owner: "các đoạn là phần dịch theo dõi, còn wav phải ghi được đầy đủ". **WAV ghi mặc định** mỗi lần nghe (tắt bằng `--no-save-audio` hoặc `PMA_SAVE_AUDIO=0`), tự xoá sau 7 ngày (`--keep-days`). Worker ghi mọi khối âm thô trước khi lọc im lặng/nhận dạng, nên WAV đủ cả phần ASR bỏ qua.
- **File ghép `<lượt nghe>-mix.wav`** (16 kHz mono) do `tools/mix_audio.py` làm sau khi tạm dừng/kết thúc, chạy tiến trình riêng, không làm chậm `pause`/`stop`: loa + micro, micro chỉ cộng vào lúc người dùng nói (tránh tiếng loa lọt vào bị đôi). Dùng file này cho `pma replay`. `pma audio list` chỉ file ghép.
- Thử thật 10 s: loa 44,1 kHz 10,68 s, micro 10,59 s, file ghép 16 kHz 10,68 s. Test: 49 Node, 49 Python.

## 0.10.0 —30/10/2026

Sửa theo buổi thử thật 30/10 trên Google Meet (`docs/PLAN_0_10.md`). Opus chốt kiến trúc, 5 agent Sonnet làm song song (A–E), Opus gộp.

- **Tiếng Lào (A3, A2/B2):**
  - Model BuzzASR/lao bị CTranslate2 coi là English-only, nên từ 0.6 đến 0.9 tiếng Lào được giải mã với `<|en|>`. Đã sửa.
  - Đo trên FLEURS (GPU), sai ký tự tiếng Lào giảm: 33,2% → 24,4% (sửa lỗi trên) → 21,3% (thêm beam 5).
  - Tiếng Việt 4,33% → 4,09%.
  - Đoạn Lào ngắn 1,5–3 s nhận đúng 78,7% → 90,0%, nhờ giải mã cả hai bên khi bộ dò không chắc. Đổi lại, mảnh Việt 1–3 chữ giảm 3–5 điểm; tắt bằng `LANG_PICK_DEFAULT`.
- **Tận dụng GPU:** beam 5 trên cuda (CPU giữ 1). Đoạn âm tối thiểu 3 s trên GPU.
- **Phản hồi nhanh hơn:** `pma follow` mặc định lô 15 s (trước 60 s; đo 30/10: ASR chỉ trễ ~0,3 s, chậm nằm ở lô và chờ đủ đoạn).
- **Hai phiên theo dõi:** dịch thô (Haiku, effort low, `--batch 15 --as dich --no-notes`) và tổng hợp (Sonnet, `--batch 60`).
  - Mỗi người theo dõi có con trỏ và heartbeat riêng.
  - Stop hook giữ đúng từng phiên.
  - Skill `hop` mở phiên dịch thô ngay sau LISTENING.
- **Micro "Tôi" không phụ thuộc nền tảng (A1/B4):**
  - Bỏ đọc nút mute Zoom của 0.9.0.
  - Micro luôn mở; lấy micro mà ứng dụng họp (Zoom, trình duyệt, Teams…) đang giữ, không có thì micro mặc định Windows. Kiểm lại mỗi 30 s (`tools/mic_in_use.ps1`).
  - Tiếng loa lọt vào vẫn bị bỏ. Lời nói khi đang tắt mic trên Zoom/Meet cũng vào "Tôi".
- **Google Meet:** `--link https://meet.google.com/…` mở trình duyệt; báo cáo ghi "Google Meet <mã>".
- **Tạm dừng giữ mô hình (A9):** `pma pause` → `pma listen` có chữ ngay.
- **Số đo nạp mô hình (A4):** 1.273 s ở buổi 30/10 là thời gian chờ họp bị tính nhầm. Nay tách `modelLoadSeconds` và `waitedForSourceSeconds`.
- **Lưu âm thanh (B3, opt-in):** `pma listen --save-audio [--keep-days 7]`; WAV từng kênh trên máy, tự xoá; `pma audio [list|purge]`.
- **Lọc chữ (A5, A6):**
  - Câu bịa "video hấp dẫn", "nhấn chuông"…
  - "Cảm ơn." đứng một mình chỉ bị lọc khi đoạn gần như im lặng.
  - Vòng lặp 2–4 chữ gộp `cụm [×N]`, cả với dữ liệu cũ.
- **Giờ họp (A10):** `pma at HH:MM` sửa giờ họp theo lịch sau khi mở phiên.
- **Dịch Lào→Việt (B1):** Claude dịch trong phiên; `pma translate` lưu, RAW in `→ (Claude dịch) …`. Màn hình chung `/live` đã làm rồi bỏ theo owner (U21: họp trên session, không qua web).
- **Phát lại bản ghi Zoom 11,9 phút ở tốc độ thật (GPU, 0.10):**
  - Nạp model 13,3 s.
  - ASR trễ p50 0,4 s / p90 0,7 s / max 3,6 s.
  - Đoạn dài p50 8,4 s, p90 15,5 s.
  - 3/180 đoạn cắt cưỡng bức.
  - VRAM đỉnh 4,4 GB / 6 GB.
  - 3/180 mảnh Việt ~3 s bị gắn `lo` (có cờ ngôn ngữ không chắc).
- **Test:** 45 Node, 33 Python.

## 0.9.0 —30/10/2026

- Owner (U19): micro “Tôi” **bật mặc định** và chỉ lấy tiếng khi **nút micro Zoom đang bật**. `tools/zoom_mic_state.ps1` đọc tên nút micro trong cửa sổ họp qua Windows UI Automation và micro Zoom đang dùng qua Core Audio (chỉ đọc). Tắt mic, chưa vào họp hoặc không đọc được đều tính là tắt. Micro chọn theo micro Zoom đang dùng, không có thì micro mặc định Windows. `pma listen --no-mic` để tắt cho một buổi; `select-mic` không cần `--consent` nữa.
- Sửa theo buổi họp thật 30/10:
  - `pma follow` in mỗi đoạn một dòng; đoạn dài nối dòng `↳`, vì Monitor cắt dòng dài khoảng 500 ký tự.
  - Bảng tên từ chối biến thể quá ngắn, là từ thông dụng, hoặc đã thuộc tên khác; thêm `--force` và `pma glossary help`.
  - `start` báo lần trước nạp mô hình mất bao lâu; `listen` chờ tới 5 phút.
  - `start --at HH:MM` để RAW/SUMMARY/TASKS ghi **độ phủ** (nghe được từ–đến, lỡ bao nhiêu phút đầu).
  - `start --me "Tên"`, nhớ cho lần sau: RAW ghi `Tôi — Tên (micro)`, TASKS.md có mục **Việc của tôi**.
  - Câu “Chào mừng” đứng một mình được coi là câu ảo.
  - Skill `hop`: nhắc bật lại Monitor sau 30 phút.
- Chưa làm, để vào issue chờ thêm dữ liệu họp: phân biệt người nói, từ nghiệp vụ nghe sai, thời gian nạp mô hình lúc dài lúc ngắn, kiểm micro Zoom trên buổi họp thật.
- Test: 32 Node, 18 Python.

## 0.8.0 —29/10/2026

- Sửa theo audit 2 buổi họp 29/10 (`docs/AUDIT_HOP_20261029.md`): nạp sẵn mô hình, cắt đoạn ở chỗ yên nhất (tối đa 20 s), báo độ trễ, câu ảo xuống phụ lục, gộp đoạn lặp, bảng tên, kênh micro “Tôi”, nhắc ghi chú.

## 0.7.0 —28/10/2026

- Owner: “Nâng tiếng Việt GPU”. Model chính trên GPU là **Whisper large-v3-turbo** (MIT, tự chuyển từ bản gốc `41f01f3` bằng `tools/convert_whisper_model.py`): nhận diện vi/lo và nhận dạng tiếng Việt. Tiếng Lào vẫn qua BuzzASR/lao. Không có GPU thì về small trên CPU.
- Chọn model bằng `.local/models/asr-profile.json` (mẫu `config/asr-profile.example.json`): `main`, `lo`, và tùy chọn `vi` cho model chỉ-tiếng-Việt. Bộ thu, phát lại và nhận dạng video dùng chung.
- Đo FLEURS tiếng Việt (40 clip, toàn luồng GPU): small 9,9% → turbo **4,8%**; turbo + PhoWhisper-large 3,9%; turbo + PhoWhisper-medium 5,9%. Nhận diện ngôn ngữ với turbo: Việt 40/40, Lào 39/40; CER Lào 36,4%.
- Không chọn PhoWhisper mặc định: trên họp thật nó viết toàn chữ thường, đọc số thành chữ ("một trăm năm mươi"), sai tên viết tắt ("enancy" cho NNC), chậm hơn 1,6 lần và cần 5,4 GB VRAM (turbo: 3,6 GB).
- Video họp 28/10 (44 phút): câu ảo 35 → 18, tên "Sơn" nhận được 6 → 41 lần, "NNC" 3 → 8; xử lý 4,3 phút. Test: 25 Node, 9 Python.

## 0.6.0 —28/10/2026

- Owner: “Làm tiếng Lào GPU”. ASR chạy CUDA trên RTX 3050 (cuBLAS/cuDNN từ wheel NVIDIA, `requirements-gpu.lock.txt`); không có GPU thì tự về CPU như trước.
- Tiếng Lào: đoạn được Whisper small nhận là `lo` (gồm cả `th`) chuyển sang **BuzzASR/lao** (MIT, Whisper large-v3 fine-tune, revision `14f66e2`), chuyển sang CTranslate2 bằng `tools/convert_lao_model.py`. Sửa tokenizer: bộ từ vựng thay thế giữ tên token đặc biệt ở id thấp, model dùng id 51865+; thiếu `lang_ids` làm faster-whisper coi là model tiếng Anh và ra rỗng.
- Đo trên FLEURS (40 clip mỗi ngôn ngữ, `tools/eval_asr.py`): nhận diện ngôn ngữ 100%/100%; CER Lào 36,3% (trước: 100,2%, toàn chữ Thái), chữ Lào 3.570 / chữ Thái 0; CER Việt 9,9%; tốc độ 0,12 (Lào) và 0,06 (Việt) so với thời gian thực. FLEURS là giọng đọc, chưa phải họp.
- Phát lại file trộn công khai Việt→Lào→Lào qua `pma replay` trên GPU: đoạn Việt ra chữ Việt, đoạn Lào ra chữ Lào.
- `tools/setup_lao_gpu.sh` cài toàn bộ (thư viện CUDA, model, dữ liệu chấm điểm, môi trường chuyển đổi riêng). Test: 25 Node, 8 Python.

## 0.5.0 —28/10/2026

- Audit MCP (`docs/AUDIT_MCP_20261028.md`) theo yêu cầu owner: MCP không hợp làm lõi. Chuyển sang **dịch vụ nghe chạy nền một bản mỗi máy** (`src/daemon.ts`), **CLI `pma`** (`src/cli.ts`, `./pma`, `pma.cmd`), **skill `/hop`** (`.claude/skills/hop/SKILL.md`) và **Monitor trên `pma follow`**. MCP (`src/server.ts`) còn là lớp mỏng chuyển tiếp, không giữ trạng thái hay cổng.
- Dịch vụ được tạo qua WMI trên Windows: không kế thừa đường ống/job của lệnh gọi, sống qua khởi động lại Claude; tự thoát sau 30 phút không có phiên. RPC loopback có token trong `daemon.json`; trình duyệt bị từ chối.
- `pma follow` in text theo lô (mặc định 60 s) và gửi heartbeat; Stop hook cho phép kết thúc lượt khi có Monitor theo dõi, chặn khi không ai theo dõi; hook dùng `node:http` (fetch làm Node crash lúc thoát trên Windows, khiến quyết định chặn bị bỏ qua) và vẫn đọc được server cũ qua `panel.json`.
- `pma replay`: phát lại file ghi hình qua đúng worker, cắt đoạn và ASR; thử trên clip FLEURS tiếng Việt: 2 đoạn `vi`, báo hết phát lại, RAW đúng.
- Kiểm chứng: 25 test Node (runtime + dịch vụ/CLI/hook), 4 test Python, probe MCP qua lớp mỏng PASS. Chưa chạy trọn một cuộc họp thật với Monitor.

## 0.4.0 —28/10/2026

- Owner (U16–U17): host Claude Code; chỉ Claude là AI, công cụ âm thanh/ASR/dịch mã nguồn mở chạy trên máy; theo dõi đến khi người dùng kết thúc; mọi thao tác qua Claude. Ghi OWN-013..016, ENG-14..16; backlog `docs/V0_4_BACKLOG.md`.
- T01: Stop hook giữ lượt khi đang họp (`tools/meeting_stop_hook.mjs`), cài cục bộ ở `.claude/settings.local.json`.
- T02: tool `source_select` + `source_list.suggested`; không cần mở trình duyệt để cấp quyền nguồn loa.
- T04/T05: quá tải ASR ghi khoảng trống thay vì dừng; câu ảo khi im lặng, lặp từ và tiếng Lào chữ Thái được gắn cờ (dùng chung cho bộ thu và `tools/transcribe_recording.py`).
- T06: `session_status`/`hearing_pause`/`session_finish` trả bản gọn (< 4 KB); phiên bị bỏ dở do crash kết thúc ở thời điểm có nguồn cuối cùng.
- Thêm `tools/transcribe_recording.py`: nhận dạng lại file ghi hình họp trên máy thành một RAW.md.
- Kiểm chứng: 20 contract test, 4 test Python, probe 17 tools, hook thử với phiên không liên quan (cho dừng) và phiên đang họp (chặn). Chưa đo hook trong cả một cuộc họp thật.

## 0.3.0 —28/10/2026

- Owner (U12–U14): nghe họp từ link Zoom + nội dung, sau họp có RAW + Summary + Task; bộ công cụ dùng được cho host không phải Claude. Ghi OWN-009..011; OWN-009 thay phần “không tự mở link/Join” của OWN-007.
- Lần chạy thật đầu tiên 28/10 qua Claude Code: G243FW không nhận khung âm nào vì Zoom phát ra loa mặc định Realtek. Thêm đo mức âm từng nguồn loa (không mở microphone), chọn sẵn nguồn có tiếng trên bảng, phát im lặng giữ khung âm loopback, cảnh báo nguồn im lặng quá 30 giây, bỏ dừng phiên khi tràn bộ đệm và không đưa đoạn hoàn toàn im lặng vào ASR.
- Tools mới: `meeting_open`, `report_raw`, `report_save_summary`, `report_save_tasks`; `session_prepare` nhận agenda; `history_read` đọc 100 đoạn/trang. `session_finish` tự ghi RAW.md. Agenda đã lưu của ngày khác không còn được dùng làm context.
- Bảng: bỏ chữ Claude cố định, thêm Tải RAW/Summary/Task và lời giao việc mới. Thêm `handoff/MEETING_START.vi.txt` và `tools/mcp_config.py` in cấu hình cho Claude Code, Claude Desktop, Codex, Antigravity.
- Owner (U15): nghe lẫn Việt–Lào (OWN-012). Mỗi đoạn được chọn vi/lo, có nhãn ngôn ngữ trên bảng/RAW/tools; `session_prepare(languages)` mặc định `[vi, lo]`. Đo trên clip tiếng Việt công khai: vẫn chọn vi, ~5,3s cho 11,3s âm (chỉ vi ~3,4s; máy đang chạy song song một phiên ASR khác). Ép tiếng Lào với whisper small ra chữ Thái: gắn cờ, nội dung tiếng Lào chưa dùng được. Gộp sửa nóng của phiên họp 28/10: điểm Thái tính vào Lào, đoạn tối thiểu 6 giây khi nghe hai thứ tiếng, `max_new_tokens=160` chống lặp.
- Kiểm chứng: 17 contract test, protocol probe 16 tools, kiểm tra keepalive trên G243FW im lặng, bảng chọn đúng nguồn có tiếng. Chưa có phiên họp đầy đủ chạy bản 0.3.0, chưa thử Codex/Antigravity thật.

## 0.2.0 —26/10/2026

- Owner bổ sung pilot chiều nay: chỉ tiếng Việt, không phiên dịch; nguồn G243FW, chủ động tự restart Claude sau. Không thực hiện restart/capture test thay người dùng.
- Dựng local MCP tools, SQLite text/history/export, panel loopback và WASAPI/faster-whisper worker. Agent đọc nguồn/context và ghi chú có nguồn khi được yêu cầu.
- Pin dependencies/model; PyAV 16.0.1 sửa lỗi tương thích decode quan sát ở 19.0.2. Audio cuộc họp chỉ RAM, scope/capture hữu hạn, giữ sở hữu recorder qua STOP và có parent watchdog.
- Kiểm tra offline contracts, SDK protocol/HTTP, browser UI, resampling/watchdog và một file tiếng Việt công khai. Chưa actual Claude/device/continuous-agent/Human UAT.
- Lần chỉnh MCP config có backup/readback bị app đang chạy ghi đè; thêm installer chỉ apply khi Claude đã thoát, cùng runbook/prompt. Owner sẽ tự thoát, hoàn tất cài và mở lại. Snapshot v0.2.0 phản ánh phạm vi/evidence hiện tại; giữ tag baseline v0.1.0.

## 0.1.0 —26/10/2026

- Khóa 7 quyết định người dùng: dự án riêng, thay host được, Claude Desktop trước, bảng dịch V1, lưu text/audio tạm, agent làm chủ workflow và hỗ trợ cuộc họp đã mở.
- Điều chỉnh khung ban đầu thành bộ tools quanh agent; bỏ hỏi đáp khỏi V1, bổ sung cách dùng và vòng đời phiên/dữ liệu.
- Lập baseline kỹ thuật local MCP, TypeScript/Node, panel cá nhân, source/revision/STOP và giới hạn tài nguyên; các lựa chọn kỹ thuật mang nhãn ENGINEERING_BASELINE.
- Ghi nguồn công khai và kế hoạch kiểm chứng Claude Desktop, đặc biệt vòng tools qua turn boundary và nguồn audio/ASR.
- Thêm ma trận nghiệm thu, quy tắc đổi baseline và kiểm tra snapshot SHA-256. Chưa có runtime hoặc thử tích hợp/live.

## Khởi tạo —26/10/2026

Commit `1f4270b`: tạo repository và tài liệu nền độc lập. Bản đó là lịch sử; v0.1.0 hiện hành thay thế các mô tả phạm vi/kiến trúc ban đầu có khác biệt.
