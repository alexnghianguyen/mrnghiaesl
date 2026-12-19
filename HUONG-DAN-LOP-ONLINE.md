# Hướng dẫn "Lớp online" (Giai đoạn 1)

"Lớp online" cho phép thầy cô cấp tài khoản riêng cho từng học sinh. Học sinh làm bài Reading and Listening trên máy của mình, và bài làm được lưu lên mạng. Nếu chưa kết nối Firebase, Class hub vẫn chạy như cũ.

Chi phí: 0đ với gói miễn phí Spark của Firebase (20.000 lượt ghi và 50.000 lượt đọc mỗi ngày). Không cần thẻ ngân hàng.

## Cài đặt (làm một lần, khoảng 15 phút)

1. Mở <https://console.firebase.google.com>, đăng nhập Gmail, bấm **Create a project**. Đặt tên, ví dụ `classhub`. Có thể tắt Google Analytics.
2. **Build > Authentication > Get started**, chọn **Email/Password**, bật **Enable**, rồi bấm **Save**.
3. **Build > Firestore Database > Create database**. Chọn bản **Standard**, vị trí **asia-southeast1 (Singapore)**, chế độ **production**.
4. Bấm bánh răng **Project settings**, kéo xuống **Your apps**, bấm biểu tượng **</>** (Web), đặt tên, rồi bấm **Register app**. Sao chép cả đoạn `firebaseConfig`.
5. Mở Class hub, bấm nút **Lớp online** trên thanh trên cùng, dán đoạn vừa sao chép, rồi bấm **Lưu kết nối**.
6. Nhập email và mật khẩu giáo viên, rồi bấm **Tạo tài khoản giáo viên lần đầu**.
7. Mở mục **Bước 2. Dán Luật bảo mật**, bấm **Sao chép luật**. Vào Firebase: **Firestore Database > Rules**, xoá nội dung cũ, dán luật vào, rồi bấm **Publish**. Bước này bắt buộc: nó cho phép chỉ email của thầy cô quản lý lớp, và mỗi học sinh chỉ xem được bài của mình. (Bản mẫu nằm trong file `firestore.rules`; thay `EMAIL_GIAO_VIEN` bằng email giáo viên.)

## Mỗi buổi học

1. **Tạo tài khoản học sinh** (chỉ làm lần đầu): nhập họ tên, tên đăng nhập (không dấu), lớp, rồi bấm **Tạo tài khoản**. Mật khẩu được gợi ý sẵn, và thầy cô có thể đổi.
2. Ở màn hình **Reading and Listening**, nạp đề và chọn phần thi như trước.
3. Trong **Lớp online**, bấm **Bắt đầu phát bài**, rồi gửi **Link học sinh** qua Zalo.
4. Học sinh mở link, đăng nhập, rồi làm bài. Khi thầy cô đổi phần thi, bật hẹn giờ hoặc đổi số lần nghe ở màn hình giáo viên, máy học sinh tự cập nhật.
5. Bài làm tự lưu vài giây một lần. Nếu học sinh tải lại trang hoặc đăng nhập lại, bài làm vẫn còn.
6. Xem kết quả: trong **Kết quả đã lưu**, bấm **Tải kết quả**, rồi bấm **Xem chi tiết** để mở bài của từng em trên màn hình giáo viên (bảng đáp án và nút Export .md như cũ).

## Lưu ý

- **Đổi mật khẩu** và **Khoá** tài khoản nằm trong bảng học sinh. Tài khoản bị khoá không đăng nhập được nữa, nhưng bài cũ vẫn được giữ.
- Mật khẩu học sinh được lưu để thầy cô xem lại khi học sinh quên. Chỉ tài khoản giáo viên đọc được danh sách này.
- Giai đoạn 1 mới áp dụng cho Reading and Listening. Phần Speaking and Writing vẫn chạy trên một máy như trước.
- Bảng theo dõi cả lớp cùng lúc, phân tích lỗ hổng và báo cáo tuần/tháng/năm sẽ làm ở các giai đoạn 2–4.
