# Hacubus 1.2

Website học tiếng Anh và tiếng Trung dành cho một chủ tài khoản. Máy chủ kiểm tra quyền truy cập trước khi gửi bài học, mã ứng dụng hoặc tệp nghe. Không có đăng ký công khai. Tên hiển thị trong Hồ sơ độc lập với tên đăng nhập.

## Đưa lên Railway

1. Giải nén **Hacubus-Railway.zip**. Đưa toàn bộ nội dung bên trong lên một kho GitHub **Private**. Kiểm tra `owner.cjs`, `login.html`, `server.cjs`, `index.html`, `Dockerfile`, `railway.json`, `assets/` và `js/` cùng nằm ở thư mục gốc của kho. Nếu đang cập nhật kho cũ, nhớ kiểm tra cả các tệp mới.
2. Trên [Railway](https://railway.com/dashboard), mở dịch vụ hiện có hoặc chọn **New Project → GitHub repo** và chọn kho này. Khi tạo mới, chọn **Add Variables** nếu có.
3. Mở **Variables → New Variable** của dịch vụ. Tạo `OWNER_USERNAME` với tên đăng nhập bạn muốn và `OWNER_PASSWORD` với mật khẩu riêng từ 12 ký tự trở lên. Nên dùng mật khẩu ngẫu nhiên ít nhất 16 ký tự và lưu trong trình quản lý mật khẩu. Nhập giá trị trực tiếp trong Railway. Giữ bí mật mật khẩu, tránh đưa lên GitHub hoặc gửi qua chat.
4. Chọn **Deploy** để áp dụng thay đổi. Railway tự cấp cổng. Chỉ cần một phiên bản dịch vụ. Khi thiếu tài khoản hoặc mật khẩu quá ngắn, nội dung vẫn khóa và trang chủ báo chờ thiết lập. `/healthz` chỉ xác nhận máy chủ đang chạy.
5. Dùng tên miền hiện có hoặc vào **Settings → Networking → Generate Domain**. Truy cập địa chỉ HTTPS, nhập tài khoản và mật khẩu. Mở **Hồ sơ và cài đặt → Đăng xuất** để kết thúc phiên. Giới hạn đăng nhập sai là 8 lần trong một phút cho toàn dịch vụ.
6. Quên mật khẩu thì đổi `OWNER_PASSWORD` trên Railway và triển khai lại. Các phiên được lưu trong bộ nhớ máy chủ và hết hạn sau 12 giờ hoặc khi khởi động lại. Tài khoản có quyền quản lý dự án Railway có thể thay đổi cấu hình này.

## Giữ dữ liệu học

Trước khi cập nhật, mở Hồ sơ trên bản cũ và chọn **Xuất dữ liệu**. Hacubus tiếp tục dùng tiến độ cũ trên cùng trình duyệt và cùng tên miền. Nếu đổi thiết bị hoặc địa chỉ, vào **Nhập bản sao** và chọn tệp JSON. Thao tác này thay thế dữ liệu hiện có. Tiến độ và câu tự đặt nằm trong trình duyệt, không đồng bộ qua tài khoản. Đăng xuất không xóa dữ liệu trên thiết bị. Hãy dùng hồ sơ trình duyệt riêng trên máy dùng chung.

Bản này cần máy chủ để bảo vệ nội dung. Mở trực tiếp HTML hoặc dùng GitHub Pages sẽ không có lớp đăng nhập. Kho công khai, đường dẫn triển khai cũ và tệp HTML đã chia sẻ trước đây vẫn có thể để lộ mã nguồn và nội dung cũ. Hãy kiểm tra quyền truy cập các bản đó nếu muốn dùng riêng.

## Đọc hiểu và flashcard

- **Đọc hiểu** có 8 bài ngắn theo tình huống và 4 bài dài, tổng cộng 32 câu trắc nghiệm cùng 12 câu hỏi viết ngắn. Bộ lọc B1+ và B2 thể hiện độ khó luyện tập. Các bài dài nằm đầu danh sách. Chọn **A seat at the repair table** để bắt đầu ở mức B1+ hoặc **Who gets the quiet hour?** để thử sức với lập luận ở mức B2.
- **Trong bài đọc**, thử ẩn gợi ý để đoán nghĩa trước. Bật lại và chạm vào cụm gạch chân màu tím để xem nghĩa, ví dụ, bản dịch và cách dùng. Chọn **Lưu thẻ** để tạo bộ riêng hoặc **Thêm vào lịch ôn** để đưa vào lịch. Sau khi trả lời từng câu, chọn **Xem trong bài** để tìm dẫn chứng. Câu viết cuối bài có mẫu tự đối chiếu.
- **Từ vựng** gồm 80 thẻ tiếng Anh, trong đó có 48 thẻ từ bài đọc và 32 thẻ theo bài nghe. Chuyển sang tiếng Trung để học 8 thẻ có chữ Hán, pinyin và nghĩa tiếng Việt. Tìm kiếm theo từ, chủ đề hoặc nghĩa, hay vào **Đã lưu** để học bộ riêng.
- **Lật thẻ** để kiểm tra nghĩa và đặt câu cá nhân. Dùng **Đổi sang điền từ** để tự nhớ từ bị khuyết trước khi lật thẻ. Tự đánh giá sau mỗi thẻ. Thẻ **Chưa nhớ** và **Còn lúng túng** sẽ xuất hiện lại cuối lượt.
- **Ôn tập** cho phép gõ từ vào câu tiếng Anh khác hoặc chọn chữ Hán. Phần gõ so khớp cụm từ đã học, có thể không chấp nhận mọi từ đồng nghĩa. Lịch được tính theo lần trả lời đầu trong ngày đến hạn. Sau 7 ngày, mục Ôn tập dùng một câu kiểm tra riêng.
- **Tiến bộ** ghi nhận câu đọc đúng lần đầu, số thẻ trong lịch và số câu tự đặt. Các bài viết ngắn và câu tự đặt không được chấm tự động.

## Chạy trên máy riêng

Dùng Node.js 22 trở lên. Với Bash, trong thư mục dự án chạy các lệnh dưới đây. Mật khẩu không hiển thị khi nhập.

```bash
read -r -p 'Tên đăng nhập > ' OWNER_USERNAME
read -r -s -p 'Mật khẩu > ' OWNER_PASSWORD
echo
export OWNER_USERNAME OWNER_PASSWORD
npm start
```

Mở http://localhost:3000 trên máy của bạn. Chỉ dùng HTTP để thử trên máy riêng. Với dịch vụ trực tuyến, dùng HTTPS và `NODE_ENV=production` như Dockerfile kèm theo. Chạy `npm test` để kiểm tra nội dung và quyền truy cập. Các bài kiểm thử trình duyệt cần Playwright, Chromium và biến tài khoản thử giống máy chủ cục bộ.

Giữ giấy phép phông chữ và biểu tượng trong `assets/fonts/` và `assets/lucide-license.txt`.
