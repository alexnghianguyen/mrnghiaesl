# Hướng dẫn "Lớp online"

Một đề gồm đủ Reading, Listening, Writing và Speaking. Thầy cô cấp cho mỗi học sinh một tên đăng nhập và mật khẩu (không cần email). Học sinh làm bài trên máy của mình, tự chọn part để làm, và bấm **Submit** cho từng part. Cuối buổi, thầy cô xem được điểm Reading/Listening, bài viết và file ghi âm Speaking trên hệ thống.

Chi phí: 0đ với gói miễn phí Spark của Firebase. Nếu chưa kết nối Firebase, Class hub vẫn chạy trên một máy như cũ.

## Menu bên trái

- **Phát bài**: bắt đầu hoặc dừng phát, theo dõi học sinh, link học sinh, đề trên hệ thống. Khi đang phát, nút này chuyển sang màu xanh lá.
- **Hôm nay**: trang mở đầu tiên, gợi ý tối đa 4 việc nên làm tiếp và danh sách việc cần làm. Nếu đang phát bài, Class hub mở thẳng **Dạy trên lớp**.
- **Lịch dạy**: các buổi dạy hôm nay và 7 ngày tới, lấy từ Google Calendar.
- **Dạy trên lớp**: màn hình chính, nơi chọn đề, bấm part và xem câu trả lời.
- **Chấm bài**: kết quả theo ngày, bài viết, ghi âm, rubric. Con số bên cạnh là số bài chưa chấm.
- **Bài về nhà**: giao, xem và chỉnh sửa bài của từng học sinh. Con số bên cạnh là số bài quá hạn.
- **Thư viện truyện**: nạp bộ truyện, dán link phim, xem học sinh đã học gì.
- **Học sinh**: tài khoản và hồ sơ. Đổi mật khẩu, khoá, gỡ, xoá nằm trong nút **⋯** cạnh tên.
- **Cài đặt**: sao lưu, trạm AI, luật bảo mật, đăng xuất.

Nút ☰ thu gọn menu. Màu giao diện và chế độ tối nằm ở cuối menu. Màu mặc định là "Gemini".

## Cài đặt (làm một lần)

1. Mở <https://console.firebase.google.com>, rồi bấm **Create a project**.
2. **Build > Authentication > Get started > Sign-in method > Email/Password > Enable > Save**. Bước này chỉ bật cơ chế đăng nhập; thầy cô và học sinh vẫn chỉ dùng tên đăng nhập.
3. **Build > Firestore Database > Create database**: chọn Standard, vị trí `asia-southeast1`, chế độ production.
4. **Project settings > Your apps > </> (Web) > Register app**, rồi sao chép đoạn `firebaseConfig`.
5. Trong Class hub, mở **Cài đặt**, dán đoạn đó vào, rồi bấm **Lưu kết nối**.
6. Tự đặt **tên đăng nhập giáo viên** (không dấu, ví dụ `thaynghia`) và mật khẩu, rồi bấm **Tạo tài khoản giáo viên lần đầu**.
7. Mở **Cài đặt > Luật bảo mật**, bấm **Sao chép luật**, dán vào **Firestore Database > Rules**, rồi bấm **Publish**.
   Nếu Class hub hiện dòng "Cần dán lại Luật bảo mật", hãy làm lại bước này. Bản mới có thêm chỗ lưu ghi âm.

## Mỗi buổi học

1. **Chọn đề**: ở **Dạy trên lớp**, bấm **⋯ > Nạp file đề** (file .json), hoặc ở **Phát bài**, mục **Đề trên hệ thống**, bấm **Mở**. Đề nạp từ file sẽ tự được lưu lên hệ thống, nên lần sau và ở máy khác không cần nạp lại.
2. Mở **Phát bài**, bấm **Bắt đầu phát bài**, rồi bấm **Sao chép link cho học sinh** và gửi qua Zalo. Link không đổi, chỉ cần gửi một lần.
3. Học sinh đăng nhập. Học sinh bấm nút **⋮⋮⋮** ở góc dưới để chọn part:
   - **Reading / Listening**: chọn đáp án, rồi bấm Submit để nộp. Trên điện thoại, bấm **Đề bài** hoặc **Câu hỏi** để chuyển qua lại. Nộp xong, máy báo còn mấy câu trống và gợi ý phần tiếp theo. Học sinh chỉ thấy chữ "Submitted", không thấy đúng/sai hay điểm. Kết quả chỉ thầy cô xem được.
   - **Writing**: viết vào ô soạn thảo. Có thể chọn phông chữ, cỡ chữ, chữ đậm, nghiêng, gạch chân, danh sách, căn lề. Số từ được đếm tự động. Viết xong bấm Submit.
   - **Speaking**: bấm **Record**, nói, rồi bấm **Stop**. Học sinh có thể nghe lại hoặc ghi lại, rồi bấm Submit.
4. Bài làm và file ghi âm tự lưu vài giây một lần. Nếu mất mạng, bài được giữ trên máy học sinh và ô trạng thái ghi "Mất mạng. Bài đang giữ trên máy này...". Học sinh cứ làm tiếp. Khi có mạng, bài tự gửi lên. Nếu đã đóng trang, học sinh mở lại link và đăng nhập **trên cùng máy, cùng trình duyệt đó** thì bài sẽ được gửi. Khi đang mất mạng thì chưa mở lại được trang.
5. **Cuối buổi**: mở **Chấm bài**. Kết quả hôm nay tự tải; muốn xem ngày khác thì đổi ngày. Mỗi học sinh có một dòng điểm Reading/Listening theo từng part, số từ bài Writing và số bản ghi Speaking.
   - Bấm "Bài viết và ghi âm" để đọc bài viết, bấm **Nghe**, hoặc **Tải file** ghi âm.
   - Bấm **Xuất báo cáo ngày (.md)** để tải một file tổng hợp cả lớp.
   - Bấm **Xem chi tiết** để mở bài của một em ở **Dạy trên lớp**, kèm bảng đáp án và nút Xuất .md.

## Việc cần làm

Danh sách này nằm ở trang **Hôm nay**, tự tải khi mở. Bấm **Làm mới** để cập nhật.

- **Bài chưa chấm**: bài Writing và Speaking học sinh đã Submit trong 30 ngày gần nhất mà chưa có điểm. Bấm **Chấm bài** để mở đúng ngày và đúng bài. Lưu điểm xong thì bài tự rời khỏi danh sách.
- **Bài về nhà quá hạn** và **Bài về nhà đến hạn hôm nay hoặc ngày mai**: những bài chưa nộp đủ. Bài không có hạn nộp không hiện ở đây.

## Lịch dạy từ Google Calendar

Thầy cô vẫn sửa lịch ở Google Calendar như bình thường. Khoảng 15 phút một lần, một đoạn mã nhỏ (Google Apps Script) chạy trong tài khoản Google của thầy cô đọc các lịch đã chọn và chép 4 tuần tới sang Class hub. Đoạn mã chỉ có quyền **đọc** lịch. Miễn phí.

**Ai thấy gì:** thầy cô thấy mọi buổi. Mỗi học sinh chỉ thấy ngày, giờ và nút Google Meet của chính mình ở thẻ **Buổi học sắp tới**, không thấy tên lớp. Phần mô tả trong Google Calendar không được chép (chỉ tìm link Google Meet trong đó), vì có thể chứa mật khẩu hay ghi chú riêng. Link Zoom và Teams không được chép.

**Cài một lần, trên máy tính:**

1. Dán lại Luật bảo mật: **Cài đặt > Luật bảo mật > Sao chép luật**, dán vào **Firestore Database > Rules**, bấm **Publish**.
2. Mở **Lịch dạy > Cài đồng bộ với Google Calendar**. Ghi tên các lịch dạy, mỗi dòng một tên, đúng như trong Google Calendar.
3. Mở <https://script.google.com> bằng tài khoản Google có lịch dạy, bấm **New project**. Tài khoản này cũng phải là chủ dự án Firebase.
4. Trong Class hub bấm **Sao chép mã đồng bộ**. Trong `Code.gs`, xoá hết, dán vào, bấm lưu.
5. Ở Apps Script, bấm bánh răng **Project Settings**, tick **Show "appsscript.json" manifest file in editor**. Quay lại **Editor**, mở `appsscript.json`, xoá hết, dán nội dung từ nút **Sao chép phần cấu hình**, bấm lưu.
6. Mở lại `Code.gs`, chọn hàm **caiDat**, bấm **Run**, rồi cho phép. Nếu Google báo ứng dụng chưa xác minh, đó là mã của chính thầy cô: bấm **Advanced > Go to ...**.
7. Quay lại **Lịch dạy**. Ở **Ghép lớp với học sinh**, chọn học sinh cho từng tên lớp, hoặc chọn **Chỉ thầy cô xem**.

Lưu ý:

- Tên lớp phân biệt dấu: "Lan" và "Lân" là hai lớp khác nhau. Chữ hoa, chữ thường và khoảng trắng thừa thì không sao.
- Đổi tên một buổi trong Google Calendar (ví dụ thêm "+30p") thì buổi đó thành tên mới và cần ghép lại. Trước khi ghép, học sinh chưa thấy buổi đó.
- Sự kiện cả ngày và buổi đã huỷ không hiện.
- Nếu đồng bộ bị lỗi hoặc dừng, mục Lịch dạy báo màu cảnh báo và giữ lịch cũ.
- Muốn thêm hoặc bớt lịch: sửa danh sách tên, sao chép lại mã, dán đè vào `Code.gs`, chạy lại **caiDat**. Muốn ngừng: chạy hàm **goBo**.

## Kiểm tra máy của học sinh

Ở màn hình đăng nhập và Trang chủ, học sinh có nút **Kiểm tra máy và trợ giúp**: phát thử loa, ghi thử micro 3 giây rồi nghe lại, kiểm tra mạng, và vài câu trợ giúp ngắn. Nên nhờ học sinh thử trước buổi Speaking đầu tiên. Bản ghi thử không được lưu.

## Sao lưu dữ liệu

Mở **Cài đặt**, bấm **Tải bản sao lưu** để tải một file .json gồm học sinh, bài làm, điểm và nhận xét, bài về nhà, hồ sơ. Tick thêm **Kèm ghi âm** hoặc **Kèm sách, đề** nếu cần (file sẽ lớn hơn và tải lâu hơn).

- Đây là bản giữ phòng khi mất dữ liệu. Hiện chưa có nút khôi phục từ file.
- File không có mật khẩu học sinh, nhưng có thông tin riêng của các em. Cất ở nơi chỉ thầy cô mở được.
- Nếu mất mạng giữa chừng, máy báo lỗi và không tạo file.

## Theo dõi trực tiếp (lớp 1 kèm 1)

Trong **Phát bài**, khi đang phát, chọn học sinh ở ô **Theo dõi trực tiếp**. Nếu chỉ có một học sinh đang hoạt động, app tự chọn em đó. Màn hình chính của thầy cô sẽ hiện bài của học sinh theo thời gian thực, như khi học sinh ngồi cạnh:

- part và câu đang làm (ô trạng thái ở góc trên, ví dụ "Học sinh đang làm · Reading Part 1, câu 3"),
- câu trả lời, bài viết, bản ghi âm,
- số lần rời bài, và thông tin gõ hay dán.

Máy học sinh báo "còn kết nối" khoảng 8 giây một lần. Nếu hơn 25 giây không có tín hiệu, ví dụ học sinh tắt trang hoặc mất mạng, ô trạng thái chuyển sang **Mất kết nối hoặc không hoạt động**. Khi thầy cô bấm "Xem chi tiết" bài của học sinh khác, app tạm dừng theo dõi. Bấm **Theo dõi lại** để tiếp tục.

## Chọn đề

Ở màn hình giáo viên, chọn **Level**, rồi **Sách**, rồi **Test** (hoặc Training). Bên dưới hiện các part, xếp theo kỹ năng. Lúc bấm "Bắt đầu phát bài", học sinh nhận đúng Test và part đang mở. Sau đó thầy cô bấm part khác thì máy học sinh chỉ chuyển theo khi nút 🔗 **Liên kết màn hình học sinh** đang bật. Học sinh chỉ thấy và tự chuyển giữa các part của Test đang chọn.

Khung **Học sinh đang làm** luôn hiện part mà học sinh đang mở. Khung **Cả Test** hiện các part của Test đó, part đang làm nằm trên cùng.

## Âm thanh cho Listening

Chọn một part Listening ở màn hình giáo viên. Bên dưới các nút part có dòng **Âm thanh**:

- Dán **link YouTube** hoặc link file mp3 (bắt đầu bằng https://) rồi bấm **Lưu link**.
- Hoặc bấm **Gắn file audio** và chọn file mp3 trên máy (tối đa 15 MB).
- **Bỏ âm thanh** để xoá âm thanh của part đó.

Âm thanh được lưu vào sách và tự đưa lên hệ thống. Với YouTube, học sinh thấy một khung video nhỏ và nút Play riêng. Số lần nghe vẫn bị giới hạn theo ô "Audio plays". Luật của YouTube không cho ẩn khung video hay tách lấy âm thanh, nên khung video vẫn hiện. Muốn học sinh chỉ nghe thì chọn video có hình tĩnh. Trong file .json có thể ghi `"youtube":"link"`, và thêm `"ytStart"`, `"ytEnd"` (số giây) nếu chỉ phát một đoạn.

## Cập nhật hoặc gỡ sách

Hai nút đầu nằm trong nút **⋯** ở **Dạy trên lớp**.

- **Cập nhật sách này**: chọn sách cần sửa, bấm nút này rồi chọn file .json bản mới. Bản mới thay hẳn bản cũ, kể cả khi file mới có `id` khác, nên danh sách không bị trùng sách. Nếu đang bật Lớp online, bản mới tự được đưa lên hệ thống. Máy học sinh đang làm bài sẽ tự tải bản mới, câu trả lời đã làm vẫn giữ nguyên.
- **Gỡ sách này**: xoá sách đang chọn khỏi máy này. Nếu đang đăng nhập Lớp online, sách cũng bị xoá khỏi hệ thống. Bài làm đã lưu của học sinh vẫn giữ nguyên. Muốn dùng lại thì nạp lại file .json.
- Trong **Phát bài**, mục "Đề trên hệ thống" có nút **Gỡ** cho từng sách, dùng để dọn những sách bị trùng nằm trên hệ thống.

## Viết đề (.json)

Mỗi file là một cuốn sách. Có thể ghi rõ `"level":"A2"` và `"book":"KET Trainer 1"` ở đầu file. Nếu không ghi, Level lấy theo `exam` và tên sách lấy theo `title`. Test được đọc từ đầu tên mỗi part, ví dụ `"Test 1 - Reading Part 1"` hoặc `"Training 2 - Listening Part 3"`. Cũng có thể ghi rõ `"test":"Test 1"` và `"skill":"reading"` trong từng part.


File mẫu: `de-mau/PET-demo-4-ky-nang.json`. Mỗi part là một mục trong `sections`:

- Reading: `"kind":"reading"`, `"pages":[ảnh đề]`, câu hỏi dạng `{"n":1,"type":"choice","key":"A"}` hoặc `{"n":3,"type":"text","key":["exam","test"]}`.
- Listening: giống Reading, thêm `"audio":"<link hoặc file mp3>"`.
- Câu hỏi `"type":"self"` nằm trong part Writing sẽ tự hiện ô soạn thảo. Nằm trong part Speaking thì tự hiện nút thu âm.
- Writing: `"kind":"writing"`, câu hỏi `{"n":"W1","type":"essay","prompt":"đề bài","min":100}`.
- Speaking: `"kind":"speaking"`, câu hỏi `{"n":"S1","type":"speak","q":"câu hỏi"}`. Có thể thêm thang câu hỏi cho bảng Gợi ý Speaking: `"yn"` (câu Yes/No), `"or"` (câu chọn 1 trong 2), `"wh"` (câu hỏi ngắn), `"f"` (câu hỏi thêm), `"m"` (câu trả lời mẫu).

## Story Listening và Story Reading

Bấm **Tạo truyện** ở màn hình giáo viên:
1. Gõ tên truyện và chọn trình độ (Starters đến IELTS).
2. Dán lời truyện, lời thoại hoặc tóm tắt tập phim. Đừng chỉ ghi tên tập, vì AI có thể bịa tình tiết.
3. Bấm **Copy lệnh cho AI**, dán vào Claude, rồi copy toàn bộ câu trả lời dán vào ô cuối và bấm **Tạo truyện**.

File JSON truyện theo mẫu "story-session-v1" (mẫu của trang Story Listening cũ) cũng nạp thẳng được bằng nút **⋯ > Nạp file đề**.

Mỗi truyện thành một sách nằm ở Level **Story**, gồm hai part:

- **Story Listening:** thầy cô kể chuyện. Màn hình giáo viên hiện tóm tắt (tiếng Anh và tiếng Việt), các từ đáng dạy kèm gợi ý vẽ, lời truyện gốc và câu hỏi ý chính để hỏi miệng. Bấm **Chiếu** ở một từ thì từ đó hiện to trên máy học sinh, giống viết lên bảng. Bấm lần nữa để gỡ, hoặc **Xoá bảng từ**. Câu hỏi bị ẩn cho tới khi thầy cô bấm **Mở câu hỏi cho học sinh**.
- **Story Reading:** học sinh đọc bản kể lại theo trình độ. Các em bấm 🔊 để nghe cả truyện, hoặc bấm một đoạn để nghe đoạn đó. Sau đó các em trả lời câu hỏi hiểu ý và viết một đoạn ngắn trong ô soạn thảo.

Câu hỏi chỉ hỏi về ý: ai, cái gì, vì sao, cảm xúc, ý kiến riêng. Không kiểm tra từ vựng hay ngữ pháp. Câu chọn đáp án được chấm tự động. Câu tự viết thì thầy cô xem, có kèm đáp án gợi ý. Kết quả lưu vào Kết quả theo ngày như các đề khác. Khi đang mở một truyện, bảng Gợi ý Speaking (nguồn "Đề đang làm") hiện các câu hỏi nối truyện với đời sống của học sinh.

## Thư viện truyện

Học sinh tự chọn truyện theo level (A1 đến B2) và bài thi, rồi học theo từng bước: **Nghe kể**, **Xem phim**, **Đọc lại**, **Speaking**, **Writing** đúng dạng của bài thi đó. Bước nào cũng mở sẵn, không bước nào chặn bước nào. Nên để Speaking và Writing sang ngày khác.

Phần của thầy cô, ở menu **Thư viện truyện**:

1. Bấm **Nạp bộ truyện (.json)** và chọn file. Làm một lần là mọi máy đều thấy. Nạp lại file mới thì link phim thầy cô đã dán và truyện đang ẩn vẫn giữ nguyên.
2. Dán link phim từ nguồn chính thức vào cột **Link phim**. Phim mở ở tab mới, Class hub không chứa phim. Truyện chưa có link thì bước Xem phim tự ẩn với học sinh.
3. **Mở để dạy** mở truyện ở mục Dạy trên lớp. Nút **⋯** có **Ẩn với học sinh** và **Gỡ khỏi thư viện**. Gỡ truyện không xoá bài học sinh đã làm.
4. Bảng **Học sinh đã học gì** cho biết mỗi em làm được mấy bước, chấm "thích" và "hiểu" mấy điểm trên 5. Nếu em chấm "thích" từ 2 trở xuống hai truyện liền, trang nhắc nên đổi phim hoặc hạ mức.

Phần của học sinh: ở trang chủ bấm **Mở thư viện**. Máy đọc truyện thành tiếng bằng giọng tiếng Anh có sẵn của trình duyệt, có nút lùi, tới và Slow. Bài viết và ghi âm nằm ở mục **Chấm bài** như các đề khác. Rời trang để xem phim không bị tính "Rời bài".

## Gợi ý Speaking cho giám khảo

Bấm **Gợi ý Speaking** ở dòng Speaking, cạnh các nút part. Nếu Test đang chọn không có Speaking, nút nằm ở góc trên màn hình. Bảng gợi ý mở bên phải và dùng được suốt buổi, kể cả lúc cả lớp đang xem chương trình TV.

- Mỗi câu có một thang câu hỏi từ dễ đến khó: Yes/No, chọn 1 trong 2, câu hỏi ngắn, câu chính, rồi câu hỏi thêm, kèm một câu trả lời mẫu. Hỏi từ trên xuống. Học sinh chưa nói được thì quay lại câu dễ hơn, hoặc cho các em nghe câu mẫu.
- Nguồn câu hỏi: **Đề đang làm** (các câu Speaking của Test đang chọn), bộ câu có sẵn theo kỳ thi (**Starters**, **Movers**, **Flyers**, **A2 Key**, **B1 PET**, **B2 First**, **IELTS**, **Aptis**), và **Câu của tôi**.
- Bộ câu có sẵn chia theo **Part**, đúng số Part của kỳ thi (Starters, Movers, Flyers, PET, FCE, Aptis 4 part; IELTS 3 part; A2 Key 2 part). Mỗi Part có một dòng tiếng Việt nói giám khảo làm gì ở Part đó. Part cần tranh thì bộ câu chỉ là câu hỏi chung, tranh vẫn lấy từ đề.
- Khi thầy cô bấm một part Speaking của đề, bảng gợi ý tự chọn đúng kỳ thi và Part (đoán từ tên sách hoặc trường "exam" và chữ "Part 2" trong tên part).
- **Câu hỏi ngược**: mỗi Part có danh sách câu để học sinh hỏi lại thầy cô, như một bạn cùng thi. Bấm **Chiếu câu hỏi ngược**, máy học sinh hiện thẻ "Now ask your teacher". Học sinh bấm câu nào thì máy đọc to câu đó, và bảng của thầy cô hiện "Học sinh vừa hỏi: ...". Trên máy riêng của học sinh, việc này cần đang mở một đề (để lưu được câu đã chọn).
- **Câu của tôi**: có thể gắn câu vào một Part và thêm câu hỏi ngược (mỗi dòng một câu). Tự gõ câu, hoặc bấm "Copy lệnh cho AI", dán vào Claude, rồi copy câu trả lời của AI dán lại và bấm "Thêm vào danh sách". Câu được lưu trên máy này để dùng lại.
- Nút 🔊 đọc to câu trên máy của thầy cô. Nút **Chiếu** đưa câu lên màn hình học sinh, có nút Listen và Slowly để các em nghe lại bao nhiêu lần cũng được. Muốn chiếu lên máy riêng của học sinh thì bắt đầu **Phát bài**. Ô "Máy học sinh tự đọc to" cho máy học sinh tự đọc câu khi câu hiện lên.
- Mỗi câu có số lần đã hỏi, để thầy cô biết câu nào đã lặp lại đủ.

## Chấm theo rubric

Trong **Kết quả theo ngày**, mở "Bài viết và ghi âm của ...". Dưới mỗi bài viết và mỗi bản ghi có ô **Chấm theo rubric**:

- Chọn kỳ thi:
  - Pre A1 Starters, A1 Movers, A2 Flyers: Speaking chấm 3 tiêu chí (Vocabulary and Grammar, Pronunciation, Interaction), thang 0-5 mỗi tiêu chí. Writing chấm chung theo phần có viết: Starters Part 5 (0-5), Movers Part 6 (0-10), Flyers Part 7 viết truyện (0-5).
  - A2 Key, B1 Preliminary, B2 First: thang 0-5 cho mỗi tiêu chí.
  - IELTS: band 0-9 cho mỗi tiêu chí. Điểm chung là trung bình, làm tròn tới 0,5.
  - Aptis, TOEIC: chọn phần (ví dụ TOEIC Q11, Aptis Part 4) rồi cho một điểm chung theo thang của phần đó.
- App tự đoán kỳ thi theo tên đề. Nếu đoán sai, thầy cô chọn lại.
- Có thể gõ nhận xét. Chỉ thầy cô đọc được, máy học sinh không hiện nhận xét này.
- **AI chấm nháp** (cần cài Trạm AI, xem dưới) chấm cả bài viết và bài nói theo tiêu chí chính thức của kỳ thi. Máy điền sẵn điểm, dẫn chứng từ bài của học sinh và nhận xét; thầy cô đọc, sửa rồi bấm **Lưu điểm**.
  - Trước lần đầu: mở **Cài đặt > Trạm AI**, ở mục "Tiêu chí chấm của từng bài thi" chọn file `tieu-chi-cham.json`. Chỉ cần nạp một lần.
  - Bài nói: máy chép lời (nếu chưa có) rồi chấm theo bản chép của **từng bản ghi**. Phát âm, tương tác (và độ trôi chảy với IELTS) máy để trống cho thầy cô nghe và chấm.
  - Bài viết IELTS: chọn đúng Task 1 hoặc Task 2 trước khi chấm. AI không nhìn được tranh hay biểu đồ của đề.
  - TOEIC chưa có file tiêu chí: bài viết chấm theo hiểu biết chung của AI, bài nói không chấm.
- Với bài ghi âm, bấm **Chép lời** để đổi giọng nói thành chữ.
- Điểm, nhận xét, bản chép lời và bản nháp AI lưu ở vùng chỉ giáo viên đọc được. Điểm hiện ở cột Writing và Speaking, và có trong báo cáo ngày (.md). Học sinh làm tiếp bài thì điểm vẫn giữ nguyên.

## Trạm AI (chép lời và chấm nháp)

Trạm AI là một Worker nhỏ trong tài khoản Cloudflare của thầy cô, dùng gói miễn phí. Chỉ tài khoản giáo viên gọi được trạm. Học sinh không thấy nút, điểm hay bản chép lời.

**Cài một lần:**

1. Tạo tài khoản miễn phí ở https://dash.cloudflare.com/sign-up.
2. Vào **Workers & Pages > Create**, chọn Worker "Hello World", đặt tên `tram-ai`, bấm **Deploy**.
3. Trong Class hub mở **Cài đặt > Trạm AI**, bấm **Sao chép code trạm**. Ở Cloudflare bấm **Edit code**, xoá hết, dán vào, bấm **Deploy**.
4. Trong trang của Worker: **Bindings > Add binding > Workers AI**, đặt tên biến là `AI`, lưu và Deploy.
5. Sao chép link của Worker (`https://tram-ai....workers.dev`), dán vào ô "Link trạm AI", bấm **Lưu và kiểm tra**.

Tên các nút của Cloudflare có thể thay đổi đôi chút.

**Hạn mức:** 10.000 đơn vị miễn phí mỗi ngày, mở lại lúc 7 giờ sáng. Chép lời tốn khoảng 47 đơn vị mỗi phút ghi âm. Mỗi lần chấm bài viết với Llama tốn khoảng 100-250 đơn vị. Hết hạn mức thì báo lỗi, không tính tiền.

**Lưu ý:** AI chấm chỉ để tham khảo, nhất là phần ngữ pháp. Bản chép lời có thể tự sửa lỗi của học sinh, nên phát âm thầy cô vẫn phải nghe.

## Gõ hay dán chữ

Với mỗi ô gõ chữ (bài Writing và các câu trả lời bằng chữ), hệ thống ghi lại số ký tự học sinh tự gõ và số lần dán chữ (paste) cùng số ký tự đã dán. Thầy cô thấy dòng "Gõ ... ký tự, dán ... lần" ngay dưới bài của học sinh. Dòng này chuyển màu cảnh báo khi phần dán chiếm từ 30% bài trở lên. Thông tin cũng có trong Kết quả theo ngày và báo cáo .md. Hệ thống chỉ ghi lại, không chặn và không tự nộp bài.

## Số lần rời bài

Mỗi lần học sinh rời trang bài làm hơn 1 giây (chuyển tab, mở ứng dụng khác, thu nhỏ cửa sổ, tắt màn hình điện thoại), hệ thống đếm thêm một lần và cộng thời gian rời bài. Máy học sinh không hiện thông báo gì. Thầy cô thấy con số này ở ô "Rời bài" trên màn hình giáo viên, trong cột "Rời bài" của Kết quả theo ngày, và trong báo cáo .md. Sau khi bấm "Submit all", hệ thống ngừng đếm. Hệ thống không tự nộp bài khi học sinh rời nhiều lần. Con số này chỉ để thầy cô đánh giá mức độ nghiêm túc.

## Tạo danh sách bài về nhà

Dùng khi thầy cô muốn gom nhiều bài nhỏ, từ nhiều sách và nhiều kỹ năng, thành một bài về nhà vừa sức. Không cần dán lại Luật bảo mật.

1. Mở **Bài về nhà**, chọn học sinh ở cột bên trái, bấm **Tạo danh sách bài về nhà** (hoặc nút cùng tên trong **Hồ sơ** của học sinh).
2. Lọc theo kỹ năng nếu muốn, rồi bấm **+ Thêm** từ một trong ba nguồn:
   - **Câu em làm sai**: các câu Reading, Listening học sinh chưa làm đúng.
   - **Phần trong sách**: bất kỳ Part nào. Nhãn "Cùng dạng phần cần luyện" là Part mà lần gần nhất học sinh đạt dưới 80%.
   - **Tự soạn**: mỗi dòng một câu. Reading và Listening ghi `câu hỏi | đáp án` hoặc `câu hỏi | a ; *b ; c` (dấu * trước đáp án đúng). Nút **Sao chép lệnh cho AI** giúp soạn nhanh.
3. Ở cột phải, bỏ tick những câu không cần, sắp thứ tự, sửa phần hướng dẫn, chọn hạn nộp, rồi bấm **Giao bài**. Trên 15 câu thì máy nhắc là hơi dài.

**Khởi động.** Máy tự lấy tối đa 4 câu học sinh đã làm đúng ở cùng kỹ năng với bài đầu tiên. Nếu chưa có thì dùng vài câu chung. Thầy cô có thể đổi câu hoặc bỏ. Phần khởi động không tính vào hồ sơ điểm yếu.

**Gợi ý.** Mỗi câu có nút 💡 **Gợi ý**, tối đa 3 mức, học sinh tự bấm khi cần. Gợi ý chỉ cách làm, không báo đúng sai và không cho đáp án. Máy có sẵn gợi ý chung cho từng dạng bài. Muốn sát từng câu hơn, thầy cô mở **Gợi ý riêng cho từng câu** (có nút sao chép lệnh cho AI); nếu gợi ý chứa đáp án, máy hỏi lại trước khi giao. Bỏ tick **Có gợi ý 3 mức** để tắt. Số gợi ý đã mở hiện ở bài đã giao, Kết quả theo ngày và hồ sơ.

**Kết quả.** Bài lấy từ sách tự quay về đúng Part gốc trong hồ sơ. Bài tự soạn chỉ vào hồ sơ khi thầy cô gắn nó với một Part.

Danh sách đang soạn được giữ khi mở trang khác, nhưng sẽ mất nếu tải lại trang.

## Giao nhanh một Test về nhà

Học sinh làm bài ở nhà bằng cùng link và tài khoản. Thầy cô không cần phát bài.

1. Ở **Dạy trên lớp**, chọn sách và Test (giống khi phát bài).
2. Mở **Bài về nhà**, bấm mở **Giao nhanh từ sách đang mở**. Tick các phần cần làm, chọn học sinh, chọn hạn nộp nếu muốn, ghi lời dặn nếu muốn, bấm **Giao bài**.
3. Học sinh mở link, đăng nhập. Màn hình chính có 2 phần: **Bài trên lớp** (bài thầy cô đang phát) và **Bài về nhà**. Bài về nhà chia thành **Cần làm** (hiện sẵn) và **Đã nộp** (bấm để mở, có giờ nộp). Khi đang làm bài, bấm **Trang chủ** ở góc trên để quay lại màn hình này. Học sinh bấm "Làm bài". Bài làm tự lưu, tắt máy rồi mở lại vẫn làm tiếp được.
4. Bài đã giao tự tải, chia thành **Cần làm** và **Đã nộp**, có trạng thái: Chưa làm, Đang làm (bao nhiêu phần đã nộp), Đã nộp, Nộp muộn. "Xem bài làm" mở bài ở **Dạy trên lớp**. Nút ⋯ có "Đổi hạn nộp" và "Xoá bài này".

Lưu ý:
- Bài về nhà lưu riêng với bài làm trên lớp (kể cả khi cùng đề). Trong "Kết quả theo ngày" bài về nhà có nhãn **BTVN**.
- Quá hạn học sinh vẫn nộp được, hệ thống chỉ ghi "Nộp muộn". Không giới hạn thời gian làm bài.
- Học sinh đang làm bài về nhà thì không bị kéo sang bài trên lớp, trừ khi thầy cô đang phát bài và bật 🔗 **Liên kết** (bài về nhà vẫn được lưu). Vẫn nên bấm **Dừng phát bài** sau mỗi buổi học.
- Lần đầu dùng tính năng này: dán lại Luật bảo mật (Cài đặt > Luật bảo mật > Sao chép luật > Firebase > Firestore Database > Rules > Publish).

## Chỉnh sửa bài về nhà đã giao

1. Mở **Bài về nhà**, chọn học sinh, bấm **Chỉnh sửa** ở bài cần sửa. Chỉ bài của em đó thay đổi.
2. Với bài tạo từ danh sách: thêm, bỏ, đổi thứ tự bài; tick thêm hoặc bớt câu; sửa hướng dẫn, gợi ý, khởi động, hạn nộp, lời dặn. Bài tự soạn có nút **Sửa câu hỏi**. Nếu sách chưa có trên máy này thì chỉ thấy những câu đã giao; bấm **+ Thêm** ở phần đó để lấy các câu còn lại.
3. Với bài giao nhanh hoặc bộ đề câu sai: chọn lại các phần cần làm, hạn nộp và lời dặn.
4. Bấm **Lưu thay đổi**. Nếu em đang mở bài, máy em tự tải bản mới (đang ghi âm thì chờ ghi xong).

Câu trả lời em đã làm vẫn được giữ. Nếu thầy cô bỏ câu em đã làm, máy hỏi lại trước khi lưu. Nếu thêm câu hoặc thêm bài sau khi em đã nộp, bài quay về **Cần làm** để em làm tiếp. Khi sửa lại đáp án của bài tự soạn, em cần bấm Submit lại phần đó thì kết quả mới tính theo đáp án mới.

## Phiếu nhận xét và baseline

Mở **Hồ sơ** của học sinh > **Phiếu nhận xét**, hoặc bấm **Nhận xét** trong "Kết quả theo ngày". Chỉ giáo viên đọc được phiếu này.

1. Chọn **Buổi học**. Máy liệt kê các phần học sinh đã nộp trên lớp hôm đó, chia theo 4 kỹ năng.
2. Máy đề xuất: từ 80% là 🟢 **Điểm mạnh**, từ 60% đến dưới 80% là 🟡 **Đang hình thành**, dưới 60% là 🔴 **Cần luyện**. Writing và Speaking lấy điểm rubric; chưa chấm thì ghi ⚪ **Chưa đủ dữ liệu**. Thầy cô đổi được từng dòng và sửa phần nội dung.
3. Viết nhận xét. Nút **Sao chép lệnh cho AI** giúp viết nháp từ đúng dữ liệu của buổi học.
4. Bấm **Lưu phiếu**. Các điểm mạnh được ghi vào **baseline** kèm ngày đạt lần đầu.
5. Bấm **Đưa phần cần luyện vào bài về nhà**: câu sai được thêm sẵn vào danh sách. Với Writing và Speaking, máy mở đúng sách để thầy cô chọn bài tương tự.

Nếu một phần trong baseline sau này còn dưới 60% (trên lớp hoặc ở nhà), đầu phiếu hiện **Baseline cần xem lại**.

## Bài thi và mục tiêu của từng học sinh

Mở **Học sinh**, bấm **⋯ > Sửa thông tin** (hoặc nút **Chọn** ở cột Bài thi), rồi chọn **Bài thi**, **CEFR cần đạt** và **Ngày thi** (không bắt buộc). Bài thi Cambridge tự điền CEFR; IELTS, Aptis, TOEIC và Kiểm tra ở trường thì thầy cô chọn. Trò chơi từ vựng của học sinh tự theo bài thi này.

Mở **Hồ sơ > Mục tiêu** để xem:

- **Từ vựng** cần đạt theo chủ đề, tách từ mới và từ đã có ở các mức dưới. Nguồn là danh sách của Cambridge, có từ Starters đến B1 Preliminary. IELTS, Aptis, TOEIC và B2 trở lên chưa có danh sách từ.
- **Ngữ pháp của bài thi** theo handbook Cambridge, kèm unit tương ứng trong bộ Ngữ pháp CEFR.
- **Tiến độ ngữ pháp**: máy gợi ý "Đã vững" khi học sinh đúng từ 80% trở lên và đã làm ít nhất 8 câu của unit. Thầy cô đổi được trạng thái. "Chưa học" nghĩa là chưa có kết quả trong bộ này, không có nghĩa là học sinh chưa biết.
- **Sao chép để soạn bài**: chọn một chủ đề từ vựng, bấm nút, rồi dán vào Claude để soạn bài cho đúng học sinh đó.

## Hồ sơ điểm yếu và Kho câu sai

Mở **Học sinh**, bấm **Hồ sơ** cạnh tên học sinh. Chỉ giáo viên xem được trang này.

**Hồ sơ điểm yếu.** Mỗi lần học sinh nộp một Part (trên lớp hoặc bài về nhà) là một lần ghi nhận. Reading và Listening lấy % câu đúng; Writing và Speaking lấy điểm rubric thầy cô đã chấm trong "Kết quả theo ngày".
- 🔴 **Yếu lặp lại**: dưới 60% ở 2 trong 3 lần gần nhất. Đây là phần cần tập trung.
- 🟡 **Cần theo dõi**: có một lần dưới 60%, hoặc đã làm từ 2 lần nhưng chưa vững.
- 🟢 **Đã vững**: từ 80% trở lên ở cả 3 lần gần nhất. Máy chỉ đề xuất, thầy cô bấm **Xác nhận đã vững** thì mới lưu vào hồ sơ.
- ⚪ **Chưa đủ dữ liệu**: mới làm 1 lần.
Thầy cô có thể tự đổi trạng thái và ghi chú (ví dụ "nhầm thì quá khứ"). Hồ sơ được lưu lâu dài, không mất khi học sinh lên trình độ mới. Bảng **Theo nhóm kỹ năng** nối các Part cùng kỹ năng giữa các kỳ thi (ví dụ Flyers và A2 Key), để thấy kỹ năng nào học sinh đã vững từ trình độ trước. Bảng nối hiện là bản nháp, thầy cô kiểm tra ở cuối trang.

**Giao bài luyện.** Cạnh Part 🔴 hoặc 🟡 có nút **Giao bài luyện**: chọn một Test khác trong cùng sách có Part đó (Test học sinh chưa làm xếp lên đầu), bấm **Giao như bài về nhà**. Kết quả tự quay về hồ sơ.

**Kho câu sai.** Ghi lại mọi câu trắc nghiệm và điền từ học sinh làm sai, kể cả bài cũ: đề, câu số mấy, học sinh trả lời gì, đáp án, sai mấy lần. **Xem trang đề** hiện trang sách của câu đó. Lọc theo Part, tick các câu cần ôn, rồi:
- **Tạo bộ đề ôn câu sai và giao bài**: máy tạo một đề mới dùng lại trang đề gốc, học sinh chỉ làm những câu đã chọn. Đề được giao ngay như bài về nhà. Câu nào làm lại đúng sẽ có nhãn "Đã sửa được".
- **Sao chép danh sách**: lấy danh sách câu sai dạng chữ để dán vào nơi khác.

Lần đầu dùng: dán lại Luật bảo mật (Cài đặt > Luật bảo mật > Sao chép luật > Firebase > Firestore Database > Rules > Publish).

## Lưu ý

- Mỗi bản ghi tối đa 4 phút. File ghi âm nằm trong Firestore (gói miễn phí 1 GB, đủ cho khoảng 3.000 bản ghi 1 phút).
- Tab "Speaking and Writing" cũ (chấm theo rubric, AI) đã được ẩn. Code vẫn còn trong file, có thể bật lại nếu cần.
