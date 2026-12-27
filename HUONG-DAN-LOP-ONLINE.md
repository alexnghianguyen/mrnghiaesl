# Hướng dẫn "Lớp online"

> Giao diện Class hub dùng tiếng Anh. Hướng dẫn này viết bằng tiếng Việt, tên nút và tên mục giữ đúng như trên màn hình. Trên máy học sinh, dưới các hướng dẫn quan trọng (đăng nhập, cách làm bài, lỗi micro, mất mạng) có thêm một dòng tiếng Việt nhỏ.

Một đề gồm đủ Reading, Listening, Writing và Speaking. Thầy cô cấp cho mỗi học sinh một tên đăng nhập và mật khẩu (không cần email). Học sinh làm bài trên máy của mình, tự chọn part để làm, và bấm **Submit** cho từng part. Cuối buổi, thầy cô xem được điểm Reading/Listening, bài viết và file ghi âm Speaking trên hệ thống.

Chi phí: 0đ với gói miễn phí Spark của Firebase. Nếu chưa kết nối Firebase, Class hub vẫn chạy trên một máy như cũ.

## Menu bên trái

- **Classwork**: nơi duy nhất để cho học sinh làm đề, có hai phần **Practice test** và **Simulation test** (thi thử). Ở đây cũng có người đang làm bài (**Working now**), **Small goals** và **Online library**. Khi đang chia sẻ đề trên lớp, nút này hiện mã lớp.
- **Today**: trang mở đầu tiên, gợi ý tối đa 4 việc nên làm tiếp và danh sách việc cần làm. Nếu đang chia sẻ đề trên lớp, Class hub mở thẳng **Test screen**.
- **Schedule**: lịch dạy theo ngày, tuần hoặc tháng, lấy từ Google Calendar.
- **Marking**: kết quả theo ngày, bài viết, ghi âm, rubric. Con số bên cạnh là số bài chưa chấm.
- **Homework**: giao, xem và chỉnh sửa bài của từng học sinh. Con số bên cạnh là số bài quá hạn.
- **Story library**: nạp bộ truyện, dán link phim, xem học sinh đã học gì.
- **Exam guide**: tra cứu thông tin kỳ thi (cấu trúc, cách chấm, mức điểm, chiến thuật), chỉ giáo viên thấy.
- **Students**: tài khoản và hồ sơ. Đổi mật khẩu, khoá, gỡ, xoá nằm trong nút **⋯** cạnh tên.
- **Test screen** (màn hình đề) không nằm trong menu. Mở từ **Classwork > Open the test screen**. Dùng để nạp file, gắn âm thanh, xem từng part và đáp án, chiếu lên máy thứ hai.
- **Settings**: sao lưu, trạm AI, luật bảo mật, đăng xuất.

Nút ☰ thu gọn menu. Màu giao diện và chế độ tối nằm ở cuối menu. Màu mặc định là "Gemini".

## Cài đặt (làm một lần)

1. Mở <https://console.firebase.google.com>, rồi bấm **Create a project**.
2. **Build > Authentication > Get started > Sign-in method > Email/Password > Enable > Save**. Bước này chỉ bật cơ chế đăng nhập; thầy cô và học sinh vẫn chỉ dùng tên đăng nhập.
3. **Build > Firestore Database > Create database**: chọn Standard, vị trí `asia-southeast1`, chế độ production.
4. **Project settings > Your apps > </> (Web) > Register app**, rồi sao chép đoạn `firebaseConfig`.
5. Trong Class hub, mở **Settings**, dán đoạn đó vào, rồi bấm **Save connection**.
6. Tự đặt **tên đăng nhập giáo viên** (không dấu, ví dụ `thaynghia`) và mật khẩu, rồi bấm **Create the teacher account (first time)**.
7. Mở **Settings > Security rules**, bấm **Copy the rules**, dán vào **Firestore Database > Rules**, rồi bấm **Publish**.
   Nếu Class hub hiện dòng "Please paste the security rules again", hãy làm lại bước này. Bản mới có thêm chỗ lưu ghi âm.

## Mỗi buổi học

1. **Mở đề**: vào **Classwork > Practice test**, bấm kỳ thi, bấm tên sách, rồi bấm **Open** ở đề cần dạy (hoặc gõ tên đề vào ô tìm). Đề mới thì nạp file .json ở **màn hình đề (Test screen)**: **⋯ > Load test file**. Đề đã nạp tự lưu lên hệ thống, nên lần sau và ở máy khác không cần nạp lại.
2. Trong cửa sổ vừa mở, chọn part (hoặc **Whole test**) và chọn học sinh, rồi bấm **Start now**. Một **mã 4 số** hiện ra. Bấm **Copy the student link** và gửi qua Zalo. Link không đổi, chỉ cần gửi một lần; mã thì mỗi lần chia sẻ một khác. Muốn giao về nhà thì chọn **Due** nếu cần, rồi bấm **Assign for home**: học sinh thấy bài ở Home, không cần mã.
3. Học sinh đăng nhập và vào trang Home. Thầy cô đọc mã, học sinh gõ mã ở ô **Class work** rồi bấm **Join**. Em không bấm Join thì không bị đưa vào đề. Tải lại trang thì vẫn ở trong đề; đăng nhập lại thì gõ mã lại. Nếu quên bấm **Stop sharing**, lần chia sẻ tự kết thúc sau 30 phút kể từ khi đóng trang giáo viên. Trong đề, học sinh bấm nút **⋮⋮⋮** ở góc dưới để chọn part:
   - **Reading / Listening**: chọn đáp án, rồi bấm Submit để nộp. Trên điện thoại, bấm **Test page** hoặc **Questions** để chuyển qua lại. Nộp xong, máy báo còn mấy câu trống và gợi ý phần tiếp theo. Học sinh chỉ thấy chữ "Submitted", không thấy đúng/sai hay điểm, trừ khi thầy cô bật **Self-check**. Kết quả chỉ thầy cô xem được.
   - **Writing**: viết vào ô soạn thảo. Có thể chọn phông chữ, cỡ chữ, chữ đậm, nghiêng, gạch chân, danh sách, căn lề. Số từ được đếm tự động. Viết xong bấm Submit.
   - **Speaking**: bấm **Record**, nói, rồi bấm **Stop**. Học sinh có thể nghe lại hoặc ghi lại, rồi bấm Submit.
4. Bài làm và file ghi âm tự lưu vài giây một lần. Nếu mất mạng, bài được giữ trên máy học sinh và ô trạng thái ghi "No internet. Your work is on this device...". Học sinh cứ làm tiếp. Khi có mạng, bài tự gửi lên. Nếu đã đóng trang, học sinh mở lại link và đăng nhập **trên cùng máy, cùng trình duyệt đó** thì bài sẽ được gửi. Khi đang mất mạng thì chưa mở lại được trang.
5. **Cuối buổi**: mở **Marking**. Kết quả hôm nay tự tải; muốn xem ngày khác thì đổi ngày. Mỗi học sinh có một dòng điểm Reading/Listening theo từng part, số từ bài Writing và số bản ghi Speaking.
   - Bấm "Writing and recordings" để đọc bài viết, bấm **Play**, hoặc **Download** ghi âm.
   - Bấm **Export day report (.md)** để tải một file tổng hợp cả lớp.
   - Bấm **See details** để mở bài của một em ở Test screen, kèm bảng đáp án và nút **Export .md**.
   - **Delete**: xoá bài của học sinh (nút này cũng có ở **Today > To do**, mục Work to mark). Một dòng chứa bài của cả cuốn sách qua nhiều buổi, nên cửa sổ hiện ra cho thầy cô tick từng part. Các part nộp trong ngày đang xem đã được tick sẵn; muốn xoá hết thì tick **All parts**. Câu trả lời, điểm, nhận xét và ghi âm của part đó bị xoá hẳn, không lấy lại được. Đề vẫn còn và học sinh làm lại được; bài về nhà quay lại mục To do của học sinh.
   - **Select all / Delete selected / Delete all**: có ở Marking, Today (Work to mark), Homework, Online library, Story library và **Results you added** trong hồ sơ. Tick từng dòng hoặc tick **Select all**, rồi bấm nút trên thanh; luôn có cửa sổ hỏi lại. Với bài làm, mặc định chỉ xoá các part nộp trong ngày ghi ở cửa sổ; muốn xoá cả part của ngày khác thì chọn **Delete all parts, also from other days**. Xoá bài làm là xoá hẳn, không lấy lại được. Ở **Students**, tick nhiều em để **Lock**, **Unlock**, **Remove from class** hoặc **Restore**; xoá hẳn tài khoản vẫn làm từng em.
   - **Chấm lại câu hợp lệ**: trong bảng đáp án, dưới mỗi câu bị chấm sai có nút **Count as correct**. Bấm nút này khi câu trả lời của học sinh cũng đúng. Điểm được tính lại ở Marking, Homework, Progress, Weak areas, Lesson review và Mistake bank. Bấm tiếp **Accept from all students** nếu muốn mọi học sinh trả lời như vậy ở câu đó đều được tính đúng, kể cả bài đã nộp và bài sau này. Bấm **Undo** để chấm sai trở lại. Học sinh không thấy thay đổi này. Đề gốc và bài làm của học sinh giữ nguyên.
   - **Câu "you mark this"** (ví dụ Listening tô màu, nối hình): bấm **✓ Correct** hoặc **✗ Wrong** cạnh câu trả lời, kể cả khi học sinh chưa nộp. Bấm lại nút đang chọn để bỏ dấu chấm. Khi thầy cô chấm câu đầu tiên, Part đó bắt đầu có điểm: câu đã chấm và câu để trống được tính, câu chưa chấm thì chưa tính. Nếu học sinh đổi câu trả lời, thầy cô chấm lại câu đó. Truyện và câu khởi động không có nút này.

## Việc cần làm

Danh sách này nằm ở trang **Today**, tự tải khi mở. Bấm **Refresh** để cập nhật.

- **Work to mark**: bài Writing và Speaking học sinh đã Submit trong 30 ngày gần nhất mà chưa có điểm. Bấm **Marking** để mở đúng ngày và đúng bài. Lưu điểm xong thì bài tự rời khỏi danh sách.
- **Overdue homework** và **Homework due today or tomorrow**: những bài chưa nộp đủ. Bài không có hạn nộp không hiện ở đây.

## Lịch dạy từ Google Calendar

Thầy cô vẫn sửa lịch ở Google Calendar như bình thường. Khoảng 15 phút một lần, một đoạn mã nhỏ (Google Apps Script) chạy trong tài khoản Google của thầy cô đọc các lịch đã chọn và chép từ đầu tháng này đến khoảng 2 tháng tới sang Class hub. Đoạn mã chỉ có quyền **đọc** lịch. Miễn phí.

**Xem lịch:** trang **Schedule** trình bày giống Google Calendar. Chọn **Day**, **Week** hoặc **Month**, bấm ‹ › để đổi ngày, **Today** để về hôm nay. Mỗi lịch có một màu; bỏ tick tên lịch ở cuối để ẩn. Bấm vào một buổi để xem chi tiết, vào phòng học online, hoặc chọn học sinh của lớp đó. Bấm vào ngày để mở riêng ngày đó. Muốn đổi giờ thì sửa trong Google Calendar.

**Nút vào lớp:** buổi nào có link Google Meet hoặc Microsoft Teams trong Google Calendar thì có nút **Join Google Meet** hoặc **Join Microsoft Teams**. Thầy cô thấy nút ở thẻ **Your next lesson** trên trang **Today** và khi bấm vào buổi học trong **Schedule**. Học sinh thấy nút ở thẻ **Your next lessons**; từ một tiếng trước giờ học, thẻ này nằm trên cùng.

Để thêm link Teams: mở buổi học trong Google Calendar, dán link vào ô mô tả hoặc địa điểm, bấm lưu (lớp lặp lại thì chọn áp dụng cho mọi buổi sau). Nút hiện sau khoảng 15 phút. Nếu buổi có cả hai link thì dùng Google Meet. Nếu thầy cô cài đồng bộ trước khi có nút Teams: bấm **Copy the sync code** và **Copy the settings** trong **Schedule**, dán đè lên mã cũ ở script.google.com rồi chạy lại **caiDat**.

**Ai thấy gì:** thầy cô thấy mọi buổi. Mỗi học sinh chỉ thấy ngày, giờ và nút vào lớp của chính mình ở thẻ **Your next lessons**, không thấy tên lớp. Phần mô tả trong Google Calendar không được chép (chỉ tìm link Google Meet và Teams trong đó), vì có thể chứa mật khẩu hay ghi chú riêng. Mã vào phòng nằm sẵn trong link Teams, nên chỉ học sinh của lớp đó thấy link. Link Zoom không được chép.

**Cài một lần, trên máy tính:**

1. Dán lại Luật bảo mật: **Settings > Security rules > Copy the rules**, dán vào **Firestore Database > Rules**, bấm **Publish**.
2. Mở **Schedule > Set up Google Calendar sync**. Ghi tên các lịch dạy, mỗi dòng một tên, đúng như trong Google Calendar.
3. Mở <https://script.google.com> bằng tài khoản Google có lịch dạy, bấm **New project**. Tài khoản này cũng phải là chủ dự án Firebase.
4. Trong Class hub bấm **Copy the sync code**. Trong `Code.gs`, xoá hết, dán vào, bấm lưu.
5. Ở Apps Script, bấm bánh răng **Project Settings**, tick **Show "appsscript.json" manifest file in editor**. Quay lại **Editor**, mở `appsscript.json`, xoá hết, dán nội dung từ nút **Copy the settings**, bấm lưu.
6. Mở lại `Code.gs`, chọn hàm **caiDat**, bấm **Run**, rồi cho phép. Nếu Google báo ứng dụng chưa xác minh, đó là mã của chính thầy cô: bấm **Advanced > Go to ...**.
7. Quay lại **Schedule**. Ở **Link classes to students**, chọn học sinh cho từng tên lớp, hoặc chọn **Only you can see this**.

Lưu ý:

- Tên lớp phân biệt dấu: "Lan" và "Lân" là hai lớp khác nhau. Chữ hoa, chữ thường và khoảng trắng thừa thì không sao.
- Đổi tên một buổi trong Google Calendar (ví dụ thêm "+30p") thì buổi đó thành tên mới và cần ghép lại. Trước khi ghép, học sinh chưa thấy buổi đó.
- Sự kiện cả ngày và buổi đã huỷ không hiện.
- Nếu đồng bộ bị lỗi hoặc dừng, mục **Schedule** báo màu cảnh báo và giữ lịch cũ.
- Muốn thêm hoặc bớt lịch: sửa danh sách tên, sao chép lại mã, dán đè vào `Code.gs`, chạy lại **caiDat**. Muốn ngừng: chạy hàm **goBo**.

## Kiểm tra máy của học sinh

Ở màn hình đăng nhập và Trang chủ, học sinh có nút **Check my device and get help**: phát thử loa, ghi thử micro 3 giây rồi nghe lại, kiểm tra mạng, và vài câu trợ giúp ngắn. Nên nhờ học sinh thử trước buổi Speaking đầu tiên. Bản ghi thử không được lưu.

## Sao lưu dữ liệu

Mở **Settings**, bấm **Download backup** để tải một file .json gồm học sinh, bài làm, điểm và nhận xét, bài về nhà, hồ sơ. Tick thêm **Include recordings** hoặc **Include books and tests** nếu cần (file sẽ lớn hơn và tải lâu hơn).

- Đây là bản giữ phòng khi mất dữ liệu. Hiện chưa có nút khôi phục từ file.
- File không có mật khẩu học sinh, nhưng có thông tin riêng của các em. Cất ở nơi chỉ thầy cô mở được.
- Nếu mất mạng giữa chừng, máy báo lỗi và không tạo file.

## Theo dõi trực tiếp

Mở **Classwork**. Ai đang làm bài sẽ hiện ở khung **Working now**, dù là bài trên lớp, bài về nhà, thi thử hay tự luyện. Mỗi em có part và câu đang làm, loại bài và số lần rời trang. Bấm **Watch** để xem kỹ. Thông tin đến chậm vài giây.

Trong trang **Watch**, thầy cô thấy:

- từng câu đúng hay sai ngay khi học sinh làm; bấm vào một câu để xem câu trả lời, đáp án, thời gian làm và số lần đổi câu trả lời,
- với bài thi thử: còn bao nhiêu phút,
- khung **Your notes**: với mỗi part, bấm **Done well** hoặc **Not yet**, và ghi điều nhận thấy. Chỉ thầy cô thấy. Ghi chú nằm trong hồ sơ học sinh, đầu tab **Weak areas**.

Bấm **See the test page and all answers** để mở cả trang đề, bài viết và bản ghi âm. Nếu ô trạng thái ghi **Disconnected or not active** thì học sinh đã tắt trang hoặc mất mạng.

## Thi thử (Simulation test)

Bài thi thử giống thi thật: mỗi bài (paper) có đồng hồ riêng, không có gợi ý, hết giờ thì tự nộp và khoá. Hiện có cho **A2 Key** và **B1 Preliminary**.

1. Mở **Classwork > Simulation test**, bấm **Open** ở một đề, rồi chọn bài thi (Reading, Writing, Listening...) và học sinh. Đề thiếu part, thiếu câu hoặc thiếu file âm thanh thì không thi thử được; máy ghi rõ lý do. Listening dùng link YouTube cũng không được.
2. Bấm **Start now** để lấy mã đọc cho học sinh, hoặc **Assign for home** để giao về nhà.
3. **Cho thêm giờ**: chọn **Extra time** trong cửa sổ của đề trước khi phát, hoặc bấm **+5 min** / **+10 min** ở màn hình **Watch** và ở danh sách **Tests given** khi em đang làm. Đồng hồ của em đổi ngay. Với Listening, giờ thêm nằm ở cuối, sau khi nghe xong. Bài đã nộp thì không thêm giờ được.
4. Phần Listening tự phát và không dừng được. Trong **More choices**, chọn mỗi đoạn phát mấy lần: có file đã đọc sẵn hai lần, nên thử nghe trước.
5. Speaking do thầy cô hỏi trực tiếp: bấm **Speaking with the student**, hỏi xong thì bấm **Type marks** để nhập điểm.
6. Writing: bấm **Mark Writing** để chấm.

**Học sinh không thấy điểm** cho tới khi thầy cô bấm **Show the result to the student**. Khi đó em thấy điểm và thời gian, không thấy đáp án. Bấm **Hide the result** để ẩn lại. Part yếu có thể giao tiếp bằng nút **Send ... as small goals**.

Máy đếm số lần học sinh rời trang, nhưng không chặn được ứng dụng khác. Nếu em tắt máy giữa chừng, đồng hồ vẫn chạy; bài được gửi khi em mở lại Class hub.

## Mục tiêu nhỏ (Small goals)

Mỗi mục tiêu là một part, làm trong 4 bước: chuẩn bị, làm bài, xem lại, tự đánh giá. Không có đồng hồ, có gợi ý, và học sinh không thấy đáp án hay điểm.

- Giao từ một đề: trong cửa sổ của đề ở **Classwork > Practice test**, mở **More choices**, chọn **As small goals**, sửa câu mục tiêu nếu muốn.
- Chọn part từ nhiều đề, và xem từng mục tiêu ra sao: mở khung **Small goals** ở trang Classwork.

## Chọn đề

Mọi chỗ chọn đề đi theo **kỳ thi → sách → bài**, rồi tới các part xếp theo kỹ năng. Trong mỗi kỳ thi, sách xếp từ level CEFR thấp nhất đến cao nhất. Cách này có ở **Classwork**, **Test screen**, **Homework** (Parts of books) và **Next lesson** trong hồ sơ học sinh. Bảng **Online library** ở **Classwork** cũng xếp như vậy.

| Kỳ thi | Thứ tự level |
|---|---|
| **Cambridge YLE** | Pre A1 Starters, A1 Movers, A2 Flyers |
| **Cambridge** | A2 KET, B1 PET, B2 FCE, C1 CAE |
| **IELTS** | theo CEFR |
| **TOEIC** | Starter (A1-A2), Intermediate (B1), Advanced (B2-C1) |
| **Global Success** | Grade 4 đến Grade 12 |
| **Aptis** | theo CEFR |
| **More** | Grammar, Stories, The Natural Approach và các đề khác |

- Ở **Classwork**, sách có nhiều test hiện thành một dòng. Bấm tên sách để thấy các test, rồi bấm **Open**.
- Level chưa có sách ghi ở dòng "No tests yet". Level tự hiện khi thầy cô nạp đề đúng level.
- Trang mở sẵn kỳ thi hợp với mục tiêu của học sinh. Ở Test screen, đó là học sinh đang làm bài.
- Trên mỗi bài: **Done** là đã làm, **to review** là có part cần ôn, **Next** là bài tiếp theo.
- Các file có tên dạng `Tên sách - Unit 3` hoặc `Tên sách - Test 2` được gộp thành một cuốn. Đây chỉ là cách hiển thị: file, bài làm và điểm không đổi.
- Bài giao tiếp cho mục The Natural Approach: ghi `"exam":"The Natural Approach"` và `"level":"A2"` ở đầu file.
- Ở Test screen, bấm **Hide the test list** để thu gọn sau khi chọn đề, bấm **Change test** để mở lại.
- Truyện không giao được trong Homework. Giao truyện ở tab **Study plan** của học sinh.

**Bộ lọc**: bấm **Filter** (Test screen và Homework) để lọc theo **Type** (dạng bài: Skills practice, Grammar, Vocabulary, Pronunciation...), **Skill** (kỹ năng) và **Task** (cách làm: trắc nghiệm, gõ đáp án, viết, nói, vẽ và tô màu). Chỗ nào không có bài phù hợp thì mờ đi. Bấm **Clear filters** để bỏ lọc. Sách ghi "not checked yet" là sách online chưa mở trên máy này lần nào, mở một lần là máy biết trong sách có dạng bài gì.

 Khi bấm **Start now**, học sinh nhận đúng Test và part đã chọn. Sau đó thầy cô bấm part khác thì máy học sinh chỉ chuyển theo khi nút 🔗 **Link student screens** đang bật. Học sinh chỉ thấy và tự chuyển giữa các part của Test đang chọn.

Khung **Student is working** luôn hiện part mà học sinh đang mở. Khung **All of Test** hiện các part của Test đó, part đang làm nằm trên cùng.

## Học sinh tự luyện (Practice tests)

Học sinh đăng nhập là thấy thẻ **Practice tests** trên trang chủ, tự chọn đề bất kỳ và làm cả đề. Đây là phần tự nguyện, không phải bài về nhà.

**Thầy cô mở kho đề (làm một lần)**

1. Mở **Classwork > Practice test > Online library**, bấm **Open all tests**. Khung hỏi lại cho biết số sách sẽ mở và dung lượng đang dùng trong 1024 MB miễn phí.
2. Để trang mở cho tới khi xong. Mất mạng hoặc hết lượt ghi miễn phí trong ngày thì lần sau thầy cô mở Class hub, máy tự làm tiếp.
3. Đề nào để dành dạy hoặc thi thử, bấm **Keep for class**: học sinh không thấy đề đó nữa, bài em đã làm vẫn được giữ. Bấm **Change** để chọn từng Test hoặc Unit; ô không tick là để dành cho lớp.

Đề tải lên sau đó tự mở. Không muốn vậy thì bấm **Stop opening new tests**. Khi kho gần đầy (khoảng 860 MB), máy dừng lại và báo; lúc đó thầy cô để dành bớt sách nặng hoặc xoá sách không dùng. Truyện nằm ở Story library; bài Listening không có âm thanh thì không mở.

**Học sinh** bấm **Choose a test**, chọn **Level → Exam → Book → Unit** (máy mở sẵn ở level của em, nhưng em chọn được mọi level), rồi bấm **Start the test**. Em chuyển qua lại giữa các part như bài về nhà. Bài tự lưu, hôm sau bấm **Continue** để làm tiếp. Xong thì bấm **Submit all**; còn câu trống thì máy nhắc trước khi nộp. Em ít thời gian có thể chỉ làm một part (**Do this part**). Nộp xong, em chỉ thấy "Submitted", không thấy điểm, đúng/sai hay đáp án.

**Kết quả**

- Hồ sơ học sinh > tab **Practice** có từng đề đã làm; bấm **See details** để xem từng câu.
- Kết quả cũng vào **Progress** và **Weak areas**, có ghi "practice". **Next lesson** và **Lesson review** thì không, vì em tự luyện có thể dùng nhiều gợi ý.
- Điểm tính theo câu trả lời đầu tiên; câu sửa lại sau đó được ghi riêng ("+1 with support").
- Writing và Speaking vào danh sách chờ chấm với chữ **Practice**, xếp sau bài trên lớp và bài về nhà.

**Cài đặt cho từng em** (không bắt buộc): hồ sơ học sinh > tab **Practice** > **Change**. Thầy cô đặt được level, chỉ cho luyện ở một số level, giới hạn số part mỗi ngày, hoặc tắt (**Off**). Ban đầu là mọi level, không giới hạn.

**Về đáp án**: bản luyện gửi xuống máy học sinh không có đáp án và lời thoại; máy của thầy cô chấm bằng đề gốc. Tuy vậy, đề phát trên lớp hoặc giao về nhà vẫn có đáp án đi kèm trong file, và học sinh rành kỹ thuật có thể tìm được.

## Chọn part cho buổi học (Today's parts)

Dùng để chia một đề dài thành phần nhỏ, mỗi buổi làm vài part. Bảng này chỉ hiện với bài trên lớp có hơn 3 part. Bài về nhà, truyện và "Look again" mở như cũ.

- **Học sinh** mở đề thì thấy bảng **Today's parts**: tick part muốn làm rồi bấm **Start**. Màn hình chỉ còn các part đã tick. Giữa buổi, học sinh bấm **Today's parts** ở góc trên để đổi (trên điện thoại, nút nằm trong **⋮⋮⋮**). Tick hơn 3 part thì có lời nhắc nhẹ, nhưng vẫn làm được.
- **Thầy cô** bấm **Choose parts** ở **Test screen**, tick rồi bấm **Use these parts**. Khi đang phát, mọi học sinh mở đề đó đều nhận danh sách này. Học sinh đang nghe, đang ghi âm hoặc đang gõ thì màn hình đổi sau khi em làm xong. Bấm **Let the student choose** để học sinh tự tick lại.
- Ai chọn sau cùng thì dùng danh sách của người đó. Dòng **Today's parts** cạnh nút cho biết hôm nay làm part nào và ai chọn.
- Bỏ tick một part không xoá bài đã làm. Part đã nộp chỉ ghi "Submitted", không có điểm.
- Sang buổi khác, máy hỏi lại từ đầu. Trong **Choose parts**, mục **Parts in earlier lessons** ghi các part của những buổi trước.
- Khi bật 🔗 **Link student screens** hoặc đang chạy **Timer**, bảng không hiện: học sinh theo thầy cô, hoặc làm cả đề như khi thi.

## Âm thanh cho Listening

Chọn một part Listening ở màn hình giáo viên. Bên dưới các nút part có dòng **Audio**:

- Dán **link YouTube** hoặc link file mp3 (bắt đầu bằng https://) rồi bấm **Save link**.
- Hoặc bấm **Attach audio file** và chọn file mp3 trên máy (tối đa 15 MB).
- **Remove audio** để xoá âm thanh của part đó.

Âm thanh được lưu vào sách và tự đưa lên hệ thống. Với YouTube, học sinh thấy một khung video nhỏ và nút Play riêng. Số lần nghe vẫn bị giới hạn theo ô "Audio plays". Luật của YouTube không cho ẩn khung video hay tách lấy âm thanh, nên khung video vẫn hiện. Muốn học sinh chỉ nghe thì chọn video có hình tĩnh. Trong file .json có thể ghi `"youtube":"link"`, và thêm `"ytStart"`, `"ytEnd"` (số giây) nếu chỉ phát một đoạn.

## Bài làm trên tranh: nối tên, tô màu, viết chữ

Dùng cho những bài mà đề yêu cầu vẽ hoặc tô, thường gặp ở YLE Listening. Kiểu bài được đặt cho từng part trong file đề, không phụ thuộc vào số Part. Part 1 hay Part 5 nào không cần vẽ thì vẫn là bài chọn đáp án hoặc điền chữ, máy chấm như cũ.

Học sinh làm ngay trên tranh:

- **Nối tên**: đặt ngón tay vào tên, kéo tới người (**Line**), hoặc vẽ tay (**Draw**).
- **Tô màu và viết**: **Colour** (chạm để tô), **Pencil** (tô tay), **Type** (gõ chữ lên tranh), **Pen** (viết tay, không bắt buộc).
- **Rubber** xoá một nét, một màu hoặc một chữ. **Undo** quay lại một bước.

Khi bấm **Submit**, bài nộp là bức tranh. Máy không chấm, thầy cô chấm tay:

1. Mở tranh ở **Test screen**, ở **Marking > See details**, hoặc ở mục **Work to mark** trên trang Today.
2. Đáp án hiện bằng chữ ngay trên tranh, cạnh đúng chỗ. Bấm **Hide answers** để ẩn. Học sinh không thấy đáp án.
3. Dưới tranh, bấm **✓** hoặc **✗** cho từng câu, hoặc **All correct**. Điểm được tính sau khi chấm.
4. **Save as image** tải tranh của học sinh về máy (không kèm đáp án).

## Ghi chú trên trang sách (Notes)

Dùng cho mọi part có trang sách, trừ bài làm trên tranh (đã có bộ bút riêng). Học sinh bấm **Notes** ở hàng nút phía trên trang:

- **Pen** viết và gạch chân, **Highlighter** tô chữ, mỗi loại có 4 màu.
- **Text** gõ chữ lên trang: chạm vào chỗ muốn ghi rồi gõ, chọn **Size** (cỡ chữ), **Font** (kiểu chữ) và màu. Chạm vào chữ đã gõ để sửa, kéo để dời chỗ. Chạm ra ngoài là xong.
- **Rubber** xoá ghi chú (chạm hoặc rê qua). **Undo** quay lại một bước.
- **Move** để kéo trang mà vẫn mở thanh công cụ. Khi dùng Apple Pencil thì bút viết, ngón tay kéo trang.
- Bấm **Notes** lần nữa để ẩn thanh công cụ. Ghi chú vẫn hiện trên trang.

Ghi chú tự lưu theo từng part. Đây không phải câu trả lời, nên không được chấm và không ảnh hưởng đến điểm.

Thầy cô xem ở **Test screen** hoặc **Marking > See details**: dòng **The student's notes**, bấm **Show notes**. Học sinh được báo là thầy cô xem được ghi chú.

## Cập nhật hoặc gỡ sách

Hai nút đầu nằm trong nút **⋯** ở **Test screen**.

- **Update this book** (hoặc **Update this unit** nếu sách gồm nhiều file): chọn sách và unit cần sửa, bấm nút này rồi chọn file .json bản mới. Bản mới thay hẳn bản cũ, kể cả khi file mới có `id` khác, nên danh sách không bị trùng sách. Nếu đang bật Lớp online, bản mới tự được đưa lên hệ thống. Máy học sinh đang làm bài sẽ tự tải bản mới, câu trả lời đã làm vẫn giữ nguyên.
- **Remove this book** (hoặc **Remove this unit**, chỉ xoá unit đang mở): xoá sách đang chọn khỏi máy này. Nếu đang đăng nhập Lớp online, sách cũng bị xoá khỏi hệ thống. Bài làm đã lưu của học sinh vẫn giữ nguyên. Muốn dùng lại thì nạp lại file .json.
- Trong **Classwork > Practice test**, khung **Online library** có nút **Remove** cho từng sách, dùng để dọn những sách bị trùng nằm trên hệ thống.

## Viết đề (.json)

Mỗi file là một cuốn sách. Có thể ghi rõ `"level":"A2"` và `"book":"KET Trainer 1"` ở đầu file. Nếu không ghi, Level lấy theo `exam` và tên sách lấy theo `title`. Test được đọc từ đầu tên mỗi part, ví dụ `"Test 1 - Reading Part 1"` hoặc `"Training 2 - Listening Part 3"`. Cũng có thể ghi rõ `"test":"Test 1"` và `"skill":"reading"` trong từng part.

Một cuốn sách tách thành nhiều file thì đặt `"book"` theo dạng `"Tên sách - Unit 1"`, `"Tên sách - Unit 2"` để máy gộp lại. Muốn có dạng bài mới trong ô lọc **Type**, ghi `"type":"Phrasal verbs"` trong từng part (hoặc ở đầu file nếu cả file cùng một dạng). Một part có thể có nhiều dạng: `"type":["Grammar","Vocabulary"]`. Không ghi thì máy đoán theo tên part.


File mẫu: `de-mau/PET-demo-4-ky-nang.json`. Mỗi part là một mục trong `sections`:

- Reading: `"kind":"reading"`, `"pages":[ảnh đề]`, câu hỏi dạng `{"n":1,"type":"choice","key":"A"}` hoặc `{"n":3,"type":"text","key":["exam","test"]}`.
- Listening: giống Reading, thêm `"audio":"<link hoặc file mp3>"`.
- Câu hỏi `"type":"self"` nằm trong part Writing sẽ tự hiện ô soạn thảo. Nằm trong part Speaking thì tự hiện nút thu âm.
- Tô màu và viết lên tranh (chỉ thêm khi đề yêu cầu tô hoặc vẽ): thêm `"scene":{"w":1400,"h":1663,"img":"ảnh nét, nền trong suốt","regions":[...]}`. Mỗi vùng là `{"id":"bird","name":"the bird on the hat","q":1,"d":"đường SVG","b":[x0,y0,x1,y1]}`, thêm `"w":1` nếu viết chữ được ở đó. Câu hỏi: `{"n":1,"type":"text","pic":"c","key":["the bird on the hat: blue"]}` (`"c"` là tô màu, `"w"` là viết chữ). `q` là câu mà vùng đó thuộc về, kể cả vùng dễ nhầm.
- Nối tên với người trong tranh: giống trên, thêm `"lines":1` vào `scene`. Mỗi tên là một vùng có `"nm":1`, mỗi người là một vùng. Câu hỏi: `{"n":1,"type":"text","pic":"l","key":["Sarah: the woman with long hair"]}`.
- Writing: `"kind":"writing"`, câu hỏi `{"n":"W1","type":"essay","prompt":"đề bài","min":100}`.
- Speaking: `"kind":"speaking"`, câu hỏi `{"n":"S1","type":"speak","q":"câu hỏi"}`. Có thể thêm thang câu hỏi cho bảng **Speaking prompts**: `"yn"` (câu Yes/No), `"or"` (câu chọn 1 trong 2), `"wh"` (câu hỏi ngắn), `"f"` (câu hỏi thêm), `"m"` (câu trả lời mẫu).

## Story Listening và Story Reading

Bấm **Create story** ở màn hình giáo viên:
1. Gõ tên truyện và chọn trình độ (Starters đến IELTS).
2. Dán lời truyện, lời thoại hoặc tóm tắt tập phim. Đừng chỉ ghi tên tập, vì AI có thể bịa tình tiết.
3. Bấm **Copy AI prompt**, dán vào Claude, rồi copy toàn bộ câu trả lời dán vào ô cuối và bấm **Create story**.

File JSON truyện theo mẫu "story-session-v1" (mẫu của trang Story Listening cũ) cũng nạp thẳng được bằng nút **⋯ > Load test file**.

Mỗi truyện thành một sách nằm ở Level **Story**, gồm hai part:

- **Story Listening:** thầy cô kể chuyện. Màn hình giáo viên hiện tóm tắt (tiếng Anh và tiếng Việt), các từ đáng dạy kèm gợi ý vẽ, lời truyện gốc và câu hỏi ý chính để hỏi miệng. Bấm **Show** ở một từ thì từ đó hiện to trên máy học sinh, giống viết lên bảng. Bấm lần nữa để gỡ, hoặc **Clear the word board**. Câu hỏi bị ẩn cho tới khi thầy cô bấm **Open the questions for students**.
- **Story Reading:** học sinh đọc bản kể lại theo trình độ. Các em bấm 🔊 để nghe cả truyện, hoặc bấm một đoạn để nghe đoạn đó. Sau đó các em trả lời câu hỏi hiểu ý và viết một đoạn ngắn trong ô soạn thảo.

Câu hỏi chỉ hỏi về ý: ai, cái gì, vì sao, cảm xúc, ý kiến riêng. Không kiểm tra từ vựng hay ngữ pháp. Câu chọn đáp án được chấm tự động. Câu tự viết thì thầy cô xem, có kèm đáp án gợi ý. Kết quả lưu vào **Results by day** như các đề khác. Khi đang mở một truyện, bảng **Speaking prompts** (nguồn "Current test") hiện các câu hỏi nối truyện với đời sống của học sinh.

## Thư viện truyện

Học sinh tự chọn truyện theo level (A1 đến B2) và bài thi, rồi học theo từng bước: **Listen**, **Watch**, **Read again**, **Speaking**, **Writing** đúng dạng của bài thi đó. Bước nào cũng mở sẵn, không bước nào chặn bước nào. Nên để Speaking và Writing sang ngày khác.

Phần của thầy cô, ở menu **Story library**:

1. Bấm **Load a story set (.json)** và chọn file. Làm một lần là mọi máy đều thấy. Nạp lại file mới thì link phim thầy cô đã dán và truyện đang ẩn vẫn giữ nguyên.
2. Dán link phim từ nguồn chính thức vào cột **Film link**. Phim mở ở tab mới, Class hub không chứa phim. Truyện chưa có link thì bước Xem phim tự ẩn với học sinh.
3. **Open to teach** mở truyện ở mục **Test screen**. Nút **⋯** có **Hide from students** và **Remove from library**. Gỡ truyện không xoá bài học sinh đã làm.
4. Bảng **What students have done** cho biết mỗi em làm được mấy bước, chấm "Liked it" và "Understood it" mấy điểm trên 5. Nếu em chấm "Liked it" từ 2 trở xuống hai truyện liền, trang nhắc nên đổi phim hoặc hạ mức.

Phần của học sinh: ở trang chủ bấm **Open the library**. Máy đọc truyện thành tiếng bằng giọng tiếng Anh có sẵn của trình duyệt, có nút lùi, tới và Slow. Bài viết và ghi âm nằm ở mục **Marking** như các đề khác. Rời trang để xem phim không bị tính "Left the page".

## Tra cứu kỳ thi (Exam guide)

Mỗi kỳ thi một trang, chỉ tài khoản giáo viên thấy. Hiện có 12 trang: Starters, Movers, Flyers, A2 Key, B1 Preliminary, B2 First, C1 Advanced, C2 Proficiency, APTIS, IELTS, TOEIC và chương trình phổ thông lớp 3 đến 12.

- Bấm các nút trên đầu trang để nhảy tới từng phần: cấu trúc đề, cách chấm, mức grade, chiến thuật, từ vựng, ngày thi, link chính thức.
- **Search all exams**: gõ một từ, ví dụ *spelling*, để tìm trong mọi trang.
- **Estimate a score**: (A2 Key đến C2 Proficiency) nhập điểm từng kỹ năng của một đề luyện Cambridge chính thức để xem điểm và grade ước tính. Bấm **Show the plan for this score** để xem nên tập trung vào đâu với học viên ở mức đó. Các điểm nhập ở đây không được lưu.
- **Strategy by level**: chọn mức của học viên để xem nên tập trung vào đâu, bỏ bớt gì, và khi nào là đủ. Starters, Movers, Flyers không đổi điểm ra khiên, vì Cambridge đổi mốc khiên theo từng đề.
- **My notes**: ghi chú riêng của thầy cô, nhớ bấm **Save notes**.
- **Open the tests**: mở kệ đề của kỳ thi đó trong Test screen.

Đầu trang có ngày kiểm tra thông tin. Quá 6 tháng, trang nhắc kiểm tra lại. Nội dung nằm trong file `exam-guide.json`; thêm kỳ thi mới chỉ cần thêm vào file này.

## Gợi ý Speaking cho giám khảo

Bấm **Speaking prompts** ở dòng Speaking, cạnh các nút part. Nếu Test đang chọn không có Speaking, nút nằm ở góc trên màn hình. Bảng gợi ý mở bên phải và dùng được suốt buổi, kể cả lúc cả lớp đang xem chương trình TV.

- Mỗi câu có một thang câu hỏi từ dễ đến khó: Yes/No, chọn 1 trong 2, câu hỏi ngắn, câu chính, rồi câu hỏi thêm, kèm một câu trả lời mẫu. Hỏi từ trên xuống. Học sinh chưa nói được thì quay lại câu dễ hơn, hoặc cho các em nghe câu mẫu.
- Nguồn câu hỏi: **Current test** (các câu Speaking của Test đang chọn), bộ câu có sẵn theo kỳ thi (**Starters**, **Movers**, **Flyers**, **A2 Key**, **B1 PET**, **B2 First**, **IELTS**, **Aptis**), và **My questions**.
- Bộ câu có sẵn chia theo **Part**, đúng số Part của kỳ thi (Starters, Movers, Flyers, PET, FCE, Aptis 4 part; IELTS 3 part; A2 Key 2 part). Mỗi Part có một dòng tiếng Việt nói giám khảo làm gì ở Part đó. Part cần tranh thì bộ câu chỉ là câu hỏi chung, tranh vẫn lấy từ đề.
- Khi thầy cô bấm một part Speaking của đề, bảng gợi ý tự chọn đúng kỳ thi và Part (đoán từ tên sách hoặc trường "exam" và chữ "Part 2" trong tên part).
- **Câu hỏi ngược**: mỗi Part có danh sách câu để học sinh hỏi lại thầy cô, như một bạn cùng thi. Bấm **Show the ask-back questions**, máy học sinh hiện thẻ "Now ask your teacher". Học sinh bấm câu nào thì máy đọc to câu đó, và bảng của thầy cô hiện "The student has just asked: ...". Trên máy riêng của học sinh, việc này cần đang mở một đề (để lưu được câu đã chọn).
- **My questions**: có thể gắn câu vào một Part và thêm câu hỏi ngược (mỗi dòng một câu). Tự gõ câu, hoặc bấm "Copy AI prompt", dán vào Claude, rồi copy câu trả lời của AI dán lại và bấm "Add to list". Câu được lưu trên máy này để dùng lại.
- Nút 🔊 đọc to câu trên máy của thầy cô. Nút **Show** đưa câu lên màn hình học sinh, có nút Listen và Slowly để các em nghe lại bao nhiêu lần cũng được. Muốn chiếu lên máy riêng của học sinh thì chia sẻ đề trước (**Classwork > Open > Start now**). Ô "Student devices read the question aloud" cho máy học sinh tự đọc câu khi câu hiện lên.
- Mỗi câu có số lần đã hỏi, để thầy cô biết câu nào đã lặp lại đủ.

## Xem lại câu này (câu hỏi dẫn dắt)

Mục đích: học sinh tự nhận ra, thầy cô không đưa đáp án.

1. Mở bài của học sinh (**Marking > See details**, hoặc theo dõi trực tiếp ở **Test screen**).
2. Ở câu đã nộp, bấm **🔍 Look again**. Máy điền sẵn 5 câu hỏi dẫn dắt theo dạng bài (chọn đáp án, điền từ, nghe, viết, nói). Mỗi dòng là một câu: tiếng Anh, dấu " | ", rồi tiếng Việt. Thầy cô bỏ bớt, sửa hoặc viết thêm. Nếu có chứa đáp án, máy hỏi lại trước khi gửi.
3. Ô **Short note** là lời nhận xét ngắn, ví dụ một điều em làm tốt. Học sinh sẽ đọc được.
4. Muốn nhanh, bấm **Send guiding questions for ... wrong answers** ở cuối bảng để gửi câu hỏi có sẵn cho mọi câu sai của phần đó.

Học sinh thấy ngay nếu đang mở bài, hoặc thấy mục **Look again** trong thẻ **Homework** ở trang chủ. Trang **Homework** của thầy cô cũng liệt kê bài đã gửi lại và số câu em đã xem lại. Em mở từng câu hỏi, đổi hoặc giữ câu trả lời, rồi bấm Submit. Em không thấy điểm hay đáp án. Câu Listening được nghe thêm một lần.

Thầy cô thấy em đã mở mấy câu hỏi, có đổi câu trả lời không và trước đó trả lời gì. **Take back** để rút lại. Câu "you mark this" nằm chung phần với câu chấm tự động thì chưa gửi lại được.

**Gợi ý trên lớp:** nút **💡 Hints** ở Test screen (mặc định tắt). Bật thì mỗi câu có tối đa 3 gợi ý về cách làm. Ở bài về nhà, học sinh tự bấm **Hint** khi cần, kể cả bài giao nhanh và bài luyện từ hồ sơ. Riêng danh sách bài, thầy cô có thể bỏ tick **Allow 3 hints** ở từng bài.

## Học sinh tự kiểm tra (Self-check)

Mặc định **tắt**. Thầy cô bật khi cần và chọn học sinh thấy gì:

| Lựa chọn | Học sinh thấy |
|---|---|
| **Off** | Chỉ thấy "Submitted" như trước |
| **Guiding questions only** | Câu hỏi dẫn dắt, không báo đúng hay sai |
| **Right or not yet** | Đúng hoặc chưa đúng, kèm câu hỏi dẫn dắt, không có đáp án |
| **Right or not yet, then the answer** | Như trên, và hiện đáp án khi em hết lượt kiểm tra mà vẫn sai |

Bật ở đâu:

- **Bài trên lớp, bài về nhà, small goals**: ô **Self-check** trong cửa sổ của đề (Classwork). Đang dạy thì đổi ngay ở **Test screen**.
- **Danh sách bài về nhà và bài đã giao**: ô **Self-check** cạnh **Due date** (bấm **Edit** với bài đã giao).
- **Practice tests**: Classwork > Practice test > Online library, dùng chung cho mọi đề tự luyện. Ở đây không có lựa chọn hiện đáp án. Lần bật đầu tiên máy cần chuẩn bị một lúc, thầy cô để trang mở.
- **Simulation**: không bao giờ có.

Trả lời xong một câu, em bấm **Check my answer**. Câu điền từ và câu có 4 lựa chọn trở lên được kiểm tra 2 lần, câu 3 lựa chọn 1 lần. Câu đúng/sai chỉ có câu hỏi dẫn dắt (nếu thầy cô chọn hiện đáp án thì được 1 lần). Writing, Speaking, bài tô vẽ và truyện không có nút này. Ở small goals, nút chỉ hiện từ bước 3 (Look again). Bài Listening được nghe thêm một lần sau lần "Not yet" đầu tiên của phần đó.

**Kết quả thật là câu trả lời đầu tiên.** Từ lần thứ hai trở đi, câu đúng được tính là có hỗ trợ và ghi riêng, ví dụ **3 / 6 correct · +2 with support**: 3 câu đúng ngay lần đầu, 2 câu đúng sau khi được hỗ trợ. Điểm, mức (Level), **Progress** và **Weak areas** chỉ dựa vào câu trả lời đầu tiên. Quy tắc này áp dụng cho mọi bài Reading và Listening, kể cả bài cũ và bài không bật Self-check. Bảng kết quả còn ghi số lần kiểm tra và câu trả lời đầu tiên của từng câu. Câu thầy cô đã bấm **Accept from all students** cũng được báo là đúng.

## Chấm theo rubric

Trong **Results by day**, mở "Writing and recordings: ...". Dưới mỗi bài viết và mỗi bản ghi có ô **Mark with the rubric**:

- Chọn kỳ thi:
  - Pre A1 Starters, A1 Movers, A2 Flyers: Speaking chấm 3 tiêu chí (Vocabulary and Grammar, Pronunciation, Interaction), thang 0-5 mỗi tiêu chí. Writing chấm chung theo phần có viết: Starters Part 5 (0-5), Movers Part 6 (0-10), Flyers Part 7 viết truyện (0-5).
  - A2 Key, B1 Preliminary, B2 First: thang 0-5 cho mỗi tiêu chí.
  - IELTS: band 0-9 cho mỗi tiêu chí. Điểm chung là trung bình, làm tròn tới 0,5.
  - Aptis, TOEIC: chọn phần (ví dụ TOEIC Q11, Aptis Part 4) rồi cho một điểm chung theo thang của phần đó.
- App tự đoán kỳ thi theo tên đề. Nếu đoán sai, thầy cô chọn lại.
- Có thể gõ nhận xét. Chỉ thầy cô đọc được, máy học sinh không hiện nhận xét này.
- **AI draft mark** (cần cài Trạm AI, xem dưới) chấm cả bài viết và bài nói theo tiêu chí chính thức của kỳ thi. Máy điền sẵn điểm, dẫn chứng từ bài của học sinh và nhận xét; thầy cô đọc, sửa rồi bấm **Save mark**.
  - Trước lần đầu: mở **Settings > AI helper**, ở mục "Marking criteria for each exam" chọn file `tieu-chi-cham.json`. Chỉ cần nạp một lần.
  - Bài nói: máy chép lời (nếu chưa có) rồi chấm theo bản chép của **từng bản ghi**. Phát âm, tương tác (và độ trôi chảy với IELTS) máy để trống cho thầy cô nghe và chấm.
  - Bài viết IELTS: chọn đúng Task 1 hoặc Task 2 trước khi chấm. AI không nhìn được tranh hay biểu đồ của đề.
  - TOEIC chưa có file tiêu chí: bài viết chấm theo hiểu biết chung của AI, bài nói không chấm.
- Với bài ghi âm, bấm **Transcribe** để đổi giọng nói thành chữ.
- Điểm, nhận xét, bản chép lời và bản nháp AI lưu ở vùng chỉ giáo viên đọc được. Điểm hiện ở cột Writing và Speaking, và có trong báo cáo ngày (.md). Học sinh làm tiếp bài thì điểm vẫn giữ nguyên.

## Học sinh tự gửi bài (My own work)

Học sinh tự đưa đề của mình vào, làm bài ngay tại đây rồi gửi cho thầy cô. Không cần dán lại Luật bảo mật.

**Học sinh:** ở trang chủ, bấm **Add my work**:
1. Chọn **Writing** hoặc **Speaking**.
2. **Đề:** gõ hoặc dán vào ô chữ, hoặc bấm **Add a picture of the question** để gửi ảnh chụp đề.
3. **Bài làm:** Speaking thì bấm **Record** để ghi âm (tối đa 4 phút, nghe lại và ghi lại được). Writing thì viết vào ô có thanh công cụ như trong bài thi (phông chữ, cỡ chữ, đậm, nghiêng, danh sách, căn lề). Nếu đã làm trên giấy hoặc app khác, bấm **Add pictures of my work**.
4. Bấm **Send to my teacher**.

Mỗi lần gửi tối đa 6 ảnh, mỗi ô chữ tối đa 10.000 ký tự. Trên máy tính có thể dán ảnh bằng Ctrl+V (Mac: Cmd+V). Tải lại trang thì chữ đã gõ vẫn còn trên máy đó, nhưng ảnh và bản ghi âm chưa gửi phải thêm lại. Sau khi gửi, các em chỉ thấy "Sent" và ngày gửi, không thấy điểm.

**Thầy cô:** bài mới hiện ở **Today > To do** với tên "Student's own work", và ở **Marking** theo ngày gửi, có nhãn **Own work**. Mở dòng "Own work: ..." để xem đề, đọc bài viết, nghe bản ghi âm (**Play**) và xem ảnh; bấm vào ảnh để xem cỡ lớn.
- Chấm bằng rubric và ghi nhận xét riêng như bài khác. **AI draft mark** và **Transcribe** dùng được khi học sinh viết bằng chữ hoặc ghi âm. Bài chỉ có ảnh thì không, vì AI ở đây không đọc được ảnh.
- **Mark as seen**: đã xem, không chấm điểm.
- **Message to the student**: chỉ khi bấm **Show to student** thì học sinh mới đọc được lời nhắn này. **Hide from student** để ẩn lại. Điểm và nhận xét riêng không bao giờ hiện cho học sinh.
- **Delete**: xoá hẳn bài đó cùng ảnh, bản ghi âm, điểm và lời nhắn. Học sinh không tự xoá được.

Điểm ở mục này không tính vào Progress, Weak areas và Lesson review, vì đề do học sinh tự chọn. Ảnh được thu nhỏ trước khi gửi và nằm trong Firestore, dùng chung 1 GB miễn phí với đề và bản ghi âm.

## AI helper - Trạm AI (chép lời và chấm nháp)

Trạm AI là một Worker nhỏ trong tài khoản Cloudflare của thầy cô, dùng gói miễn phí. Chỉ tài khoản giáo viên gọi được trạm. Học sinh không thấy nút, điểm hay bản chép lời.

**Cài một lần:**

1. Tạo tài khoản miễn phí ở https://dash.cloudflare.com/sign-up.
2. Vào **Workers & Pages > Create**, chọn Worker "Hello World", đặt tên `tram-ai`, bấm **Deploy**.
3. Trong Class hub mở **Settings > AI helper**, bấm **Copy AI helper code**. Ở Cloudflare bấm **Edit code**, xoá hết, dán vào, bấm **Deploy**.
4. Trong trang của Worker: **Bindings > Add binding > Workers AI**, đặt tên biến là `AI`, lưu và Deploy.
5. Sao chép link của Worker (`https://tram-ai....workers.dev`), dán vào ô "AI helper link", bấm **Save and test**.

Tên các nút của Cloudflare có thể thay đổi đôi chút.

**Hạn mức:** 10.000 đơn vị miễn phí mỗi ngày, mở lại lúc 7 giờ sáng. Chép lời tốn khoảng 47 đơn vị mỗi phút ghi âm. Mỗi lần chấm bài viết với Llama tốn khoảng 100-250 đơn vị. Hết hạn mức thì báo lỗi, không tính tiền.

**Lưu ý:** AI chấm chỉ để tham khảo, nhất là phần ngữ pháp. Bản chép lời có thể tự sửa lỗi của học sinh, nên phát âm thầy cô vẫn phải nghe.

## Gõ hay dán chữ

Với mỗi ô gõ chữ (bài Writing và các câu trả lời bằng chữ), hệ thống ghi lại số ký tự học sinh tự gõ và số lần dán chữ (paste) cùng số ký tự đã dán. Thầy cô thấy dòng "Typed ... characters, pasted ...×" ngay dưới bài của học sinh. Dòng này chuyển màu cảnh báo khi phần dán chiếm từ 30% bài trở lên. Thông tin cũng có trong **Results by day** và báo cáo .md. Hệ thống chỉ ghi lại, không chặn và không tự nộp bài.

## Số lần rời bài

Mỗi lần học sinh rời trang bài làm hơn 1 giây (chuyển tab, mở ứng dụng khác, thu nhỏ cửa sổ, tắt màn hình điện thoại), hệ thống đếm thêm một lần và cộng thời gian rời bài. Máy học sinh không hiện thông báo gì. Thầy cô thấy con số này ở ô "Left the page" trên màn hình giáo viên, trong cột "Left the page" của **Results by day**, và trong báo cáo .md. Sau khi bấm "Submit all", hệ thống ngừng đếm. Hệ thống không tự nộp bài khi học sinh rời nhiều lần. Con số này chỉ để thầy cô đánh giá mức độ nghiêm túc.

## Tạo danh sách bài về nhà

Dùng khi thầy cô muốn gom nhiều bài nhỏ, từ nhiều sách và nhiều kỹ năng, thành một bài về nhà vừa sức. Không cần dán lại Luật bảo mật.

1. Mở **Homework**, chọn học sinh ở cột bên trái, bấm **Create a homework list** (hoặc nút cùng tên trong **Profile** của học sinh).
2. Bấm **+ Add** từ một trong ba nguồn (lọc theo dạng bài hoặc kỹ năng nếu muốn):
   - **Past mistakes**: các câu Reading, Listening học sinh chưa làm đúng.
   - **Parts of books**: bất kỳ Part nào. Nhãn "Same type as a weak area" là Part mà lần gần nhất học sinh đạt dưới 80%.
   - **Write my own**: mỗi dòng một câu. Reading và Listening ghi `câu hỏi | đáp án` hoặc `câu hỏi | a ; *b ; c` (dấu * trước đáp án đúng). Nút **Copy AI prompt** giúp soạn nhanh.
3. Ở cột phải, bỏ tick những câu không cần, sắp thứ tự, sửa phần hướng dẫn, chọn hạn nộp, rồi bấm **Give homework**. Trên 15 câu thì máy nhắc là hơi dài.

**Warm-up** Máy tự lấy tối đa 4 câu học sinh đã làm đúng ở cùng kỹ năng với bài đầu tiên. Nếu chưa có thì dùng vài câu chung. Thầy cô có thể đổi câu hoặc bỏ. Phần khởi động không tính vào hồ sơ điểm yếu.

**Hint** Mỗi câu có nút 💡 **Hint**, tối đa 3 mức, học sinh tự bấm khi cần. Gợi ý chỉ cách làm, không báo đúng sai và không cho đáp án. Máy có sẵn gợi ý chung cho từng dạng bài. Muốn sát từng câu hơn, thầy cô mở **My own hints for each question** (có nút sao chép lệnh cho AI); nếu gợi ý chứa đáp án, máy hỏi lại trước khi giao. Bỏ tick **Allow 3 hints** để tắt. Số gợi ý đã mở hiện ở bài đã giao, Results by day và hồ sơ.

**Results** Bài lấy từ sách tự quay về đúng Part gốc trong hồ sơ. Bài tự soạn chỉ vào hồ sơ khi thầy cô gắn nó với một Part.

Danh sách đang soạn được giữ khi mở trang khác, nhưng sẽ mất nếu tải lại trang.

## Giao nhanh một Test về nhà

Học sinh làm bài ở nhà bằng cùng link và tài khoản. Thầy cô không cần chia sẻ đề trên lớp.

Cách nhanh nhất là **Classwork > Open > Assign for home**. Cách dưới đây dùng khi đang mở sẵn một đề.

1. Ở Test screen, chọn sách và Test.
2. Mở **Homework**, bấm mở **Quick homework from the open book**. Tick các phần cần làm, chọn học sinh, chọn hạn nộp nếu muốn, ghi lời dặn nếu muốn, bấm **Give homework**.
3. Học sinh mở link, đăng nhập. Màn hình chính có 2 phần: **Bài trên lớp** (ô gõ mã lớp) và **Homework**. Bài về nhà chia thành **To do** (hiện sẵn) và **Submitted** (bấm để mở, có giờ nộp). Khi đang làm bài, bấm **Home** ở góc trên để quay lại màn hình này. Học sinh bấm "Start". Bài làm tự lưu, tắt máy rồi mở lại vẫn làm tiếp được.
4. Bài đã giao tự tải, chia thành **To do** và **Submitted**, có trạng thái: Chưa làm, Đang làm (bao nhiêu phần đã nộp), Đã nộp, Nộp muộn. "See work" mở bài ở **Test screen**. Nút ⋯ có "Change due date" và "Delete this homework".

Lưu ý:
- Bài về nhà lưu riêng với bài làm trên lớp (kể cả khi cùng đề). Trong "Results by day" bài về nhà có nhãn **HW**.
- Quá hạn học sinh vẫn nộp được, hệ thống chỉ ghi "Submitted late". Không giới hạn thời gian làm bài.
- Học sinh đang làm bài về nhà thì không bị kéo sang bài trên lớp, trừ khi em đã bấm **Join** và thầy cô bật 🔗 **Link** (bài về nhà vẫn được lưu). Vẫn nên bấm **Stop sharing** sau mỗi buổi học.
- Lần đầu dùng tính năng này: dán lại Luật bảo mật (Settings > Security rules > Copy the rules > Firebase > Firestore Database > Rules > Publish).

## Chỉnh sửa bài về nhà đã giao

1. Mở **Homework**, chọn học sinh, bấm **Edit** ở bài cần sửa. Chỉ bài của em đó thay đổi.
2. Với bài tạo từ danh sách: thêm, bỏ, đổi thứ tự bài; tick thêm hoặc bớt câu; sửa hướng dẫn, gợi ý, khởi động, hạn nộp, lời dặn. Bài tự soạn có nút **Edit questions**. Nếu sách chưa có trên máy này thì chỉ thấy những câu đã giao; bấm **+ Add** ở phần đó để lấy các câu còn lại.
3. Với bài giao nhanh hoặc bộ đề câu sai: chọn lại các phần cần làm, hạn nộp và lời dặn.
4. Bấm **Save changes**. Nếu em đang mở bài, máy em tự tải bản mới (đang ghi âm thì chờ ghi xong).

Câu trả lời em đã làm vẫn được giữ. Nếu thầy cô bỏ câu em đã làm, máy hỏi lại trước khi lưu. Nếu thêm câu hoặc thêm bài sau khi em đã nộp, bài quay về **To do** để em làm tiếp. Khi sửa lại đáp án của bài tự soạn, em cần bấm Submit lại phần đó thì kết quả mới tính theo đáp án mới.

## Phiếu nhận xét và baseline

Mở **Profile** của học sinh > **Lesson review**, hoặc bấm **Comments** trong "Results by day". Chỉ giáo viên đọc được phiếu này.

1. Chọn **Lesson**. Máy liệt kê các phần học sinh đã nộp trên lớp hôm đó, chia theo 4 kỹ năng.
2. Máy đề xuất: từ 80% là 🟢 **Strengths**, từ 60% đến dưới 80% là 🟡 **Developing**, dưới 60% là 🔴 **Needs practice**. Writing và Speaking lấy điểm rubric; chưa chấm thì ghi ⚪ **Not enough data**. Thầy cô đổi được từng dòng và sửa phần nội dung.
3. Viết nhận xét. Nút **Copy AI prompt** giúp viết nháp từ đúng dữ liệu của buổi học.
4. Bấm **Save review**. Các điểm mạnh được ghi vào **baseline** kèm ngày đạt lần đầu.
5. Bấm **Add "Needs practice" to homework**: câu sai được thêm sẵn vào danh sách. Với Writing và Speaking, máy mở đúng sách để thầy cô chọn bài tương tự.

Nếu một phần trong baseline sau này còn dưới 60% (trên lớp hoặc ở nhà), đầu phiếu hiện **Baseline to check again**.

## Bài thi và mục tiêu của từng học sinh

Mở **Students**, bấm **⋯ > Edit details** (hoặc nút **Choose** ở cột Bài thi), rồi chọn **Exam**, **CEFR goal** và **Exam date** (không bắt buộc). Bài thi Cambridge tự điền CEFR; IELTS, Aptis, TOEIC và Kiểm tra ở trường thì thầy cô chọn. Trò chơi từ vựng của học sinh tự theo bài thi này.

Mở **Profile > Goals** để xem:

- **Vocabulary** cần đạt theo chủ đề, tách từ mới và từ đã có ở các mức dưới. Nguồn là danh sách của Cambridge, có từ Starters đến B1 Preliminary. IELTS, Aptis, TOEIC và B2 trở lên chưa có danh sách từ.
- **Grammar for this exam** theo handbook Cambridge, kèm unit tương ứng trong bộ Ngữ pháp CEFR.
- **Grammar progress**: máy gợi ý "Secure" khi học sinh đúng từ 80% trở lên và đã làm ít nhất 8 câu của unit. Thầy cô đổi được trạng thái. "Not learned yet" nghĩa là chưa có kết quả trong bộ này, không có nghĩa là học sinh chưa biết.
- **Copy for lesson planning**: chọn một chủ đề từ vựng, bấm nút, rồi dán vào Claude để soạn bài cho đúng học sinh đó.

## Giờ học (Study hours)

Đầu tab **Profile > Goals** có tổng số giờ học của học sinh, so với mốc giờ tích lũy của Cambridge cho CEFR goal đang chọn (A1 90-100, A2 180-200, B1 350-400, B2 500-600, C1 700-800, C2 1000-1200). Chỉ giáo viên xem được.

- **Baseline results > Add a result**: nhập kết quả thi để tính giờ từ mức học sinh đã đạt, không đếm lại từ đầu.
  - **Real exam**: gõ điểm tổng trên phiếu kết quả (Statement of Results).
  - **Cambridge practice test**: gõ điểm từng kỹ năng, máy đổi sang thang điểm Cambridge (ước lượng). Điểm cách ngưỡng khoảng 3 điểm có nhắc cần kiểm tra lại.
  - **Another test, or my own estimate**: tự chọn mức CEFR.
  - Điểm quyết định mức, không phải tên bài thi: PET 145 là B1, PET 132 là A2. Kết quả mới nhất được dùng; bấm ô tròn ở cột **Used** để dùng kết quả khác.
  - Khi có baseline, máy chỉ cộng các buổi học **sau** ngày của kết quả đó, rồi báo số giờ còn lại và số tuần ước tính theo nhịp học 4 tuần gần nhất.
- **Hours before Class hub**: chỉ dùng khi chưa có baseline. Thầy cô ước lượng số giờ đã học trước đây, gõ vào rồi bấm **Save**.
- **Buổi học trên lịch**: buổi đã kết thúc của lớp đã ghép với học sinh (**Schedule > Link classes to students**) được cộng tự động theo giờ bắt đầu và kết thúc.
- Từng buổi học nằm ở tab **Lessons** (xem mục dưới): thêm buổi, bỏ tick buổi nghỉ, sửa số giờ.

Lưu ý:

- Đủ giờ không có nghĩa là đã đạt trình độ. Cambridge ghi đây chỉ là hướng dẫn. Giờ làm bài về nhà không được tính.
- Lịch chỉ chép buổi học từ khoảng đầu tháng này. Class hub lưu lại giờ mỗi khi thầy cô đăng nhập hoặc mở một Profile, nên hãy mở ít nhất một lần sau buổi học cuối của tháng, trước khi sang tháng mới. Buổi bị sót thì thêm bằng **Lessons > Add a lesson**.
- Trong những ngày lịch còn giữ, xoá hoặc dời buổi trong Google Calendar thì giờ học cũng đổi theo. Các tháng trước không bị ảnh hưởng.

## Danh sách buổi học và link ghi hình (Lessons)

**Profile > Lessons** liệt kê từng buổi học của học sinh kèm link video. Video vẫn nằm trên Google Drive của thầy cô, Class hub chỉ lưu link.

- **Add a lesson**: thêm buổi không có trên lịch. Bỏ tick **Counts** nếu học sinh nghỉ. Sửa số giờ nếu cần; xoá trống ô giờ để dùng lại giờ trên lịch.
- **Video Google Meet** được gắn tự động theo giờ bắt đầu ghi (sớm hơn giờ học tối đa 30 phút, hoặc trong giờ học), thường trong khoảng 2 giờ sau buổi học. Nếu ghi làm nhiều đoạn thì hiện part 1, part 2. Nếu hai học sinh có buổi gần cùng giờ và máy không phân biệt được thì để trống, thầy cô tự dán link.
- **Add link / Change**: dán link Teams, Zoom hoặc sửa link sai.
- **Student can see it**: tick thì học sinh thấy video ở thẻ **Lesson recordings** trên trang của mình. Mặc định là không tick.
- Muốn học sinh mở được, video trên Drive cũng phải được chia sẻ: mở video, bấm **Share > Anyone with the link**. Khi đó **ai có link cũng xem được**. Muốn chặn hẳn thì tắt chia sẻ trên Drive, vì bỏ tick chỉ gỡ link khỏi trang học sinh.

**Bật lần đầu (nếu đã cài đồng bộ lịch từ trước):** vào **Schedule > Set up Google Calendar sync**, sao chép lại **cả** mã đồng bộ (`Code.gs`) **và** phần cài đặt (`appsscript.json`), dán đè, lưu, chạy lại hàm **caiDat** và cho phép quyền mới. Quyền này chỉ đọc tên file và thông tin chia sẻ trên Drive, không đọc nội dung video. Không cần dán lại Luật bảo mật.

Chỉ tìm video từ khoảng đầu tháng này. Link được lưu lại mỗi khi thầy cô đăng nhập hoặc mở một Profile; video cũ hơn thì dán bằng tay.

## Bảng xếp hạng trò chơi (Leaderboard)

Trong trò chơi, nút **Help** cho gợi ý theo bước: nghĩa hoặc chủ đề, nghe từ, rồi mới đến chữ cái. Không bao giờ hiện cả từ. Từ cần Help không được điểm và ghi vào **Needs practice**.

Học sinh chơi **🎮 Word games** từ trang chủ của mình (đã đăng nhập) thì được cộng điểm: Crossword (mỗi từ tự gõ đúng được số điểm bằng số chữ, tự làm hết cả ô chữ, không dùng Help: +10), Memory (ghép xong cả bàn), Letter Flower (mỗi từ đúng). Điểm được lưu theo tên tài khoản học sinh.

- Thầy cô xem ở mục **Leaderboard** trên menu: chọn level, từng trò hoặc tất cả, **This week** hoặc **All time**. Bảng tự cập nhật khi có điểm mới. Mỗi học sinh tự động có một con vật cố định.
- Nút **Full screen** mở bảng chữ to để chiếu trên lớp. Dấu ▲ cho biết em đó lên mấy bậc từ lúc mở màn hình này. Bấm **Close** hoặc phím Esc để thoát.
- Học sinh bấm **🏆 Leaderboard** ở trang chủ để xem bảng của các bạn cùng level. Bảng chỉ có tên và điểm trò chơi, không có điểm bài test. Ô **My week** so điểm tuần này với tuần trước của chính em đó.
- Lần đầu dùng: vào **Settings > Security rules**, chép rules và publish lại trong Firebase. Chưa làm bước này thì điểm không lưu được.

## Tiến bộ qua từng buổi (Progress)

Mở **Profile** của học sinh > **Progress**. Chỉ giáo viên xem được trang này. Một buổi (S1, S2...) là một ngày học sinh có nộp bài trên lớp.
- **Low results**: tỉ lệ kết quả dưới 60% của nửa đầu so với nửa sau. Cần ít nhất 4 buổi. Mục tiêu là số này giảm dần.
- **Biểu đồ cột**: điểm mỗi kỹ năng theo từng buổi. Buổi không học kỹ năng đó thì để trống.
- **Each part**: mỗi Part trong mỗi buổi là một hình vuông 100 ô nhỏ, mỗi ô là 1%, bên dưới là số câu đúng trên tổng số câu. Có 4 mức màu: đỏ là dưới 40%, vàng là từ 40 đến 59%, xanh lá là từ 60 đến 79%, tím là từ 80%. Cột cuối cho biết 3 lần gần nhất: thấp lặp lại, lên xuống thất thường, đang lên, đang xuống, hay cao và ổn định.
- **Add a result**: tự nhập điểm cho bài học sinh làm trên giấy hoặc bài app chưa có dữ liệu. Chọn ngày, kỳ thi, kỹ năng, Part, rồi gõ điểm (ví dụ 5 out of 5). **Save and add another** để nhập tiếp Part sau. Có thể bấm thẳng vào một ô trong bảng **Each part** để thêm hoặc sửa. Nếu app đã có điểm của Part đó trong ngày, thầy cô chọn dùng điểm mới hay tính cả hai. Điểm tự nhập có chữ "by you", được tính vào Progress, Weak areas và Lesson review. Sửa hoặc xoá ở khung **Results you added**.
- **Test scores**: máy gộp các Part của cùng một đề (dù làm ở nhiều buổi) và đổi sang điểm Cambridge, cho A2 Key và B1 Preliminary. Lần làm đầu tiên được tính, câu bỏ trống tính là sai.
  - Kỹ năng còn thiếu Part (**Not done**) hoặc chưa chấm (**To mark**) thì chưa có điểm. Đủ bốn kỹ năng mới có điểm cả đề và grade.
  - **Type marks**: gõ điểm một kỹ năng làm trên giấy hoặc thi nói trực tiếp. Ở đây có ô đánh dấu sách là đề luyện chính thức của Cambridge; sách khác chỉ có **Rough estimate**.
  - **Show the plan**: mở chiến thuật cho mức điểm đó trong Exam guide. **Save as baseline**: lưu làm baseline để tính giờ học.
  - Starters, Movers, Flyers chỉ hiện số câu đúng, không đổi ra khiên, vì ngưỡng khiên của Cambridge thay đổi theo từng đề.
- **Bộ lọc**: chọn tháng, 3 tháng gần nhất hoặc tất cả; bài trên lớp, bài về nhà và truyện, hoặc tất cả; và kỳ thi.

Cách tính: Reading và Listening lấy câu trả lời đầu tiên trong ngày, nên sửa đáp án ngay sau đó không che mất lỗi. Làm lại đúng đề cũ hiện chữ "again" và không tính vào xu hướng. Writing và Speaking lấy điểm rubric, tính vào ngày học sinh làm bài; chưa chấm thì hiện "To mark". Bài nộp trước khi có trang này chỉ còn kết quả của lần nộp cuối.

**Stories** nằm ở khung riêng, không cộng vào điểm thi: số truyện, số từ ước tính, mức hiểu và thích do học sinh tự chọn. Bài Speaking và Writing theo dạng đề thi sau truyện vẫn tính vào hai kỹ năng đó khi thầy cô chấm (chọn **Homework and story library**).

## Mục tiêu và lộ trình của từng học sinh

Đầu tab **Profile > Study plan** cho thấy học sinh đang học để đạt gì. Chỉ giáo viên xem được.

- **Mục tiêu và số ngày còn lại** tới kỳ thi. Bấm **Change goal** để đổi. Học sinh không thi thì chọn **No exam (communication)** và chọn CEFR.
- **Các chặng**: dấu ✓ nghĩa là chặng nằm dưới mục tiêu, không có nghĩa là đã kiểm tra.
- **Goals for ...**: từng kỹ năng có bao nhiêu part đã vững (steady) và còn lại part nào. Vững là đạt từ 80% trong 3 kết quả gần nhất ở lớp, hoặc thầy cô đánh dấu Secure.
- **Next lessons**: phần cần ôn và bài tiếp theo. Bấm vào để giao.

## Hồ sơ điểm yếu và Kho câu sai

Mở **Students**, bấm **Profile** cạnh tên học sinh. Chỉ giáo viên xem được trang này.

**Weak areas** Mỗi lần học sinh nộp một Part (trên lớp hoặc bài về nhà) là một lần ghi nhận. Reading và Listening lấy % câu đúng trên tổng số câu, câu để trống tính là chưa đúng; làm lại đúng đề cũ thì không tính; Writing và Speaking lấy điểm rubric thầy cô đã chấm trong "Results by day".
- 🔴 **Weak again and again**: dưới 60% ở 2 trong 3 lần gần nhất. Đây là phần cần tập trung.
- 🟡 **Keep watching**: có một lần dưới 60%, hoặc đã làm từ 2 lần nhưng chưa vững.
- 🟢 **Secure**: từ 80% trở lên ở cả 3 lần gần nhất. Máy chỉ đề xuất, thầy cô bấm **Confirm as secure** thì mới lưu vào hồ sơ.
- ⚪ **Not enough data**: mới làm 1 lần.
Thầy cô có thể tự đổi trạng thái và ghi chú (ví dụ "nhầm thì quá khứ"). Hồ sơ được lưu lâu dài, không mất khi học sinh lên trình độ mới. Bảng **Theo nhóm kỹ năng** nối các Part cùng kỹ năng giữa các kỳ thi (ví dụ Flyers và A2 Key), để thấy kỹ năng nào học sinh đã vững từ trình độ trước. Bảng nối hiện là bản nháp, thầy cô kiểm tra ở cuối trang.

**Give practice** Cạnh Part 🔴 hoặc 🟡 có nút **Give practice**: chọn một Test khác trong cùng sách có Part đó (Test học sinh chưa làm xếp lên đầu), bấm **Give as homework**. Kết quả tự quay về hồ sơ.

**Mistake bank** Ghi lại mọi câu trắc nghiệm và điền từ học sinh làm sai, kể cả bài cũ: đề, câu số mấy, học sinh trả lời gì, đáp án, sai mấy lần. **Show test page** hiện trang sách của câu đó. Lọc theo Part, tick các câu cần ôn, rồi:
- **Make a practice set and give it**: máy tạo một đề mới dùng lại trang đề gốc, học sinh chỉ làm những câu đã chọn. Đề được giao ngay như bài về nhà. Câu nào làm lại đúng sẽ có nhãn "Corrected".
- **Copy the list**: lấy danh sách câu sai dạng chữ để dán vào nơi khác.

Lần đầu dùng: dán lại Luật bảo mật (Settings > Security rules > Copy the rules > Firebase > Firestore Database > Rules > Publish).

## Lưu ý

- Mỗi bản ghi tối đa 4 phút. File ghi âm nằm trong Firestore (gói miễn phí 1 GB, đủ cho khoảng 3.000 bản ghi 1 phút).
- Tab "Speaking and Writing" cũ (chấm theo rubric, AI) đã được ẩn. Code vẫn còn trong file, có thể bật lại nếu cần.
