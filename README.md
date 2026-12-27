# Hacubus 1.3

Website học tiếng Anh và tiếng Trung dành cho một chủ tài khoản. Máy chủ kiểm tra quyền truy cập trước khi gửi bài học, mã ứng dụng hoặc tệp nghe. Không có đăng ký công khai. Tên hiển thị trong Hồ sơ độc lập với tên đăng nhập.

## Nâng cấp từ 1.2 mà vẫn giữ bài đã học

1. **Trước khi thay mã**, trên trình duyệt còn dữ liệu, mở Hacubus → ảnh đại diện → **Xuất dữ liệu**. Giữ tệp JSON trên máy riêng. Nếu đã học trên nhiều thiết bị, xuất từng bản và đặt tên theo máy. Đóng những thẻ Hacubus khác. Không xóa dữ liệu trang web.
2. Trong [Railway](https://railway.com/dashboard), vào đúng project và môi trường đang chạy Hacubus. Dùng menu chuột phải trên sơ đồ dự án hoặc bảng lệnh để tạo **Volume**. Chọn đúng service Hacubus. Nhập **Mount Path** là `/data`. Nếu đã có Volume ở đây thì giữ lại. [Hướng dẫn Volume của Railway](https://docs.railway.com/volumes/reference). Dung lượng lưu trữ có thể phát sinh chi phí.
3. Vào **Variables**, giữ `OWNER_USERNAME` và đặt `OWNER_PASSWORD` mới, riêng tư. Giữ **một replica**. Dùng lệnh mặc định của Dockerfile, bỏ Start Command cũ nếu có. Railway cấp biến `RAILWAY_VOLUME_MOUNT_PATH` khi gắn ổ. Đừng tự tạo biến đó để giả lập một ổ. Áp dụng các thay đổi.
4. Giải nén ZIP. Cập nhật **nội dung** thư mục dự án trong kho GitHub riêng đang nối với service đó. Các tệp ở thư mục gốc gồm `Dockerfile`, `railway.json`, `start.cjs`, `progress.cjs`, `owner.cjs`, `server.cjs`, `login.html`, `index.html` cùng hai thư mục `assets`, `js`. Đảm bảo có cả tệp mới. Đừng đưa JSON đã xuất hoặc mật khẩu lên GitHub. Chờ Railway báo triển khai thành công.
5. Đăng nhập trước bằng **máy cũ, đúng trình duyệt và địa chỉ cũ**. Nếu kho máy chủ trống, Hacubus chuyển tiến độ cũ lên. Kiểm tra tên và bài đã học. Nếu cần, chọn **Nhập bản sao** và chọn JSON từ bước 1. Việc nhập thay thế tiến độ hiện có sau khi xác nhận.
6. Mở hồ sơ, chọn **Đồng bộ ngay** và đợi **Đã đồng bộ với máy chủ**. Khi đổi máy, có thể đăng xuất rồi đăng nhập trên máy thứ hai. Nếu máy đó đang mở sẵn bài học, hãy lưu xong rồi tải lại. So sánh tên, lịch ôn, ghi chú và số chữ đã viết.
7. Nếu có hai bản khác nhau, chọn **So sánh hai bản**, tải cả hai rồi chọn bản cần giữ. Hệ thống không tự gộp hai lịch học. Bản còn lại được sao tạm trên trình duyệt vừa chọn, có thể lấy tại **Tải bản trước khi chọn**.

### Nếu không thấy bài cũ

- Bản 1.2 chỉ dùng tài khoản để kiểm soát truy cập. Tên mặc định “Lam” và hồ sơ học nằm trong `localStorage` theo từng trình duyệt và tên miền. Việc đăng nhập từ máy mới không thể phục hồi dữ liệu cũ đã mất ở mọi thiết bị và không có JSON dự phòng.
- Nếu có thông báo **Chỉ lưu trên thiết bị**, kiểm tra Volume đã gắn vào đúng service và đúng môi trường. Khi lưu thất bại, giữ trang và dữ liệu trên máy, xuất bản sao rồi thử lại sau khi có mạng. Kiểm tra Railway Logs nếu có lỗi `Progress unavailable`. Dockerfile đi kèm chuẩn bị thư mục rồi hạ quyền tiến trình. Nếu từng ép chạy bằng UID khác, kiểm tra quyền ghi vào ổ.
- Mỗi lần cập nhật, máy chủ so phiên bản và từ chối ghi đè bản mới hơn. Dữ liệu nằm tại `/data/hacubus/owner.json` và một bản liền trước trong `owner.json.bak`. Hãy duy trì bản sao riêng. Xóa Volume sẽ mất dữ liệu trên ổ đó.
- Chỉ có một hồ sơ chủ web trên mỗi Volume. Đổi tên đăng nhập hoặc mật khẩu vẫn sử dụng hồ sơ này. Tiến độ, bài viết và ghi chú được lưu ở dạng JSON trên máy và trên ổ của service. Bản thu âm không được tải lên. Đăng xuất kết thúc phiên, bản sao trình duyệt vẫn còn trên máy riêng. Tránh sử dụng máy công cộng.

## Cài mới trên Railway

1. Giải nén **Hacubus-Railway-1.3.zip**. Đưa toàn bộ nội dung bên trong lên một kho GitHub **Private**. Kiểm tra `start.cjs`, `progress.cjs`, `owner.cjs`, `login.html`, `server.cjs`, `index.html`, `Dockerfile`, `railway.json`, `assets/` và `js/` cùng nằm ở thư mục gốc của kho. Nếu đang cập nhật kho cũ, nhớ kiểm tra cả các tệp mới.
2. Trên [Railway](https://railway.com/dashboard), mở dịch vụ hiện có hoặc chọn **New Project → GitHub repo** và chọn kho này. Khi tạo mới, chọn **Add Variables** nếu có.
3. Mở **Variables → New Variable** của dịch vụ. Tạo `OWNER_USERNAME` với tên đăng nhập bạn muốn và `OWNER_PASSWORD` với mật khẩu riêng từ 12 ký tự trở lên. Nên dùng mật khẩu ngẫu nhiên ít nhất 16 ký tự và lưu trong trình quản lý mật khẩu. Nhập giá trị trực tiếp trong Railway. Giữ bí mật mật khẩu, tránh đưa lên GitHub hoặc gửi qua chat.
4. Tạo Volume tại `/data` như bước 2 ở trên. Chọn **Deploy** để áp dụng thay đổi. Railway tự cấp cổng. Chỉ cần một phiên bản dịch vụ. Khi thiếu tài khoản hoặc mật khẩu quá ngắn, nội dung vẫn khóa và trang chủ báo chờ thiết lập. `/healthz` chỉ xác nhận máy chủ đang chạy.
5. Dùng tên miền hiện có hoặc vào **Settings → Networking → Generate Domain**. Truy cập địa chỉ HTTPS, nhập tài khoản và mật khẩu. Mở **Hồ sơ và cài đặt → Đăng xuất** để kết thúc phiên. Giới hạn đăng nhập sai là 8 lần trong một phút cho toàn dịch vụ.
6. Quên mật khẩu thì đổi `OWNER_PASSWORD` trên Railway và triển khai lại. Các phiên được lưu trong bộ nhớ máy chủ và hết hạn sau 12 giờ hoặc khi khởi động lại. Tài khoản có quyền quản lý dự án Railway có thể thay đổi cấu hình này.

## Tiếng Trung → Hán tự

- Chọn HSK 1, 2 hoặc 3 theo danh sách chọn lọc của hệ HSK 2.0. Có 595 mục từ và 618 chữ khác nhau. Mỗi chữ được xếp vào cấp đầu tiên xuất hiện. Đây là lộ trình luyện tập, chưa bao phủ toàn bộ đề thi.
- **Luyện nét** có mục **Nét cơ bản và thứ tự viết**. Chọn chữ mẫu, xem hoạt ảnh, chọn số nét và tập riêng nét đó. Bấm **Viết cả chữ** để trở lại. Dùng chuột, bút cảm ứng hoặc ngón tay trong ô vuông. Chọn **Tô theo** rồi thử **Tự viết**. Chỉ hoàn tất cả chữ mới tính một lượt. Kiểm tra tự động ước lượng đường đi, hướng bút và thứ tự, không chấm thư pháp.
- **Bộ thủ** có 147 bộ tra cứu trong bộ chữ đã chọn. Chọn một bộ, tập viết riêng, xem các chữ cùng bộ, thử đố nhanh. Một số biến thể có mẫu tập viết riêng. Màu tím dựa vào dữ liệu nét nếu có. Cách đánh dấu thành phần của Hanzi Writer có thể khác cách xếp bộ của Unihan.
- **Từ vựng** tìm theo chữ, pinyin hoặc tiếng Việt. Nhấn từng chữ để viết. Một chữ có thể có nhiều cách đọc, ưu tiên cách đọc trong từ cụ thể. Mẹo liên tưởng là gợi ý nhớ hình, không phải giải thích từ nguyên.
- **Bài học** có 3 bài mỗi cấp, 18 câu gốc, 36 lượt điền từ và xếp câu. Mục tiêu là dựng lại câu đã học. Có thể có cách nói đúng khác. Nút pinyin có cả ở phần ghép câu cũ. **Ôn lại** tập hợp chữ lưu, chữ cần tự viết và bài làm sai.
- Xem [nguồn, tác giả và giấy phép](SOURCES.md). Các bộ dữ liệu luyện viết nằm trong ứng dụng, không gửi nét viết sang trang khác.

Bản này cần máy chủ để bảo vệ nội dung. Mở trực tiếp HTML hoặc dùng GitHub Pages sẽ không có lớp đăng nhập. Kho công khai, đường dẫn triển khai cũ và tệp HTML đã chia sẻ trước đây vẫn có thể để lộ mã nguồn và nội dung cũ. Hãy kiểm tra quyền truy cập các bản đó nếu muốn dùng riêng.

## Đọc hiểu và flashcard

Cả 48 thẻ đọc đều có thể mở cả đoạn gốc. Với thẻ **promptly**, câu trước giới thiệu *my headphones*. Cả hai lần dùng *them* đều chỉ tai nghe. Thẻ có giải thích cấu trúc và liên kết bài đại từ tân ngữ.

- **Đọc hiểu** có 8 bài ngắn theo tình huống và 4 bài dài, tổng cộng 32 câu trắc nghiệm cùng 12 câu hỏi viết ngắn. Bộ lọc B1+ và B2 thể hiện độ khó luyện tập. Các bài dài nằm đầu danh sách. Chọn **A seat at the repair table** để bắt đầu ở mức B1+ hoặc **Who gets the quiet hour?** để thử sức với lập luận ở mức B2.
- **Trong bài đọc**, thử ẩn gợi ý để đoán nghĩa trước. Bật lại và chạm vào cụm gạch chân màu tím để xem nghĩa, ví dụ, bản dịch và cách dùng. Chọn **Lưu thẻ** để tạo bộ riêng hoặc **Thêm vào lịch ôn** để đưa vào lịch. Sau khi trả lời từng câu, chọn **Xem trong bài** để tìm dẫn chứng. Câu viết cuối bài có mẫu tự đối chiếu.
- **Từ vựng** gồm 80 thẻ tiếng Anh, trong đó có 48 thẻ từ bài đọc và 32 thẻ theo bài nghe. Chuyển sang tiếng Trung để học 8 thẻ có chữ Hán, pinyin và nghĩa tiếng Việt. Tìm kiếm theo từ, chủ đề hoặc nghĩa, hay vào **Đã lưu** để học bộ riêng.
- **Lật thẻ** để kiểm tra nghĩa và đặt câu cá nhân. Dùng **Đổi sang điền từ** để tự nhớ từ bị khuyết trước khi lật thẻ. Tự đánh giá sau mỗi thẻ. Thẻ **Chưa nhớ** và **Còn lúng túng** sẽ xuất hiện lại cuối lượt.
- **Ôn tập** cho phép gõ từ vào câu tiếng Anh khác hoặc chọn chữ Hán. Phần gõ so khớp cụm từ đã học, có thể không chấp nhận mọi từ đồng nghĩa. Lịch được tính theo lần trả lời đầu trong ngày đến hạn. Sau 7 ngày, mục Ôn tập dùng một câu kiểm tra riêng.
- **Tiến bộ** ghi nhận câu đọc đúng lần đầu, số thẻ trong lịch và số câu tự đặt. Các bài viết ngắn và câu tự đặt không được chấm tự động.

## Chạy trên máy riêng

Dùng Node.js 24 như Dockerfile. Khi chạy trực tiếp, mặc định dữ liệu ở `.progress/`, có thể đổi bằng biến `DATA_DIR`. Với Bash, trong thư mục dự án chạy các lệnh dưới đây. Mật khẩu không hiển thị khi nhập.

```bash
read -r -p 'Tên đăng nhập > ' OWNER_USERNAME
read -r -s -p 'Mật khẩu > ' OWNER_PASSWORD
echo
export OWNER_USERNAME OWNER_PASSWORD
npm start
```

Mở http://localhost:3000 trên máy của bạn. Chỉ dùng HTTP để thử trên máy riêng. Với dịch vụ trực tuyến, dùng HTTPS và `NODE_ENV=production` như Dockerfile kèm theo. Chạy `npm test` để kiểm tra nội dung và quyền truy cập. Các bài kiểm thử trình duyệt cần Playwright, Chromium và biến tài khoản thử giống máy chủ cục bộ.

Giữ giấy phép phông chữ và biểu tượng trong `assets/fonts/` và `assets/lucide-license.txt`.


## Kiểm tra bằng tài khoản thử

`npm test` chạy các bài kiểm thử cục bộ. Nếu có Playwright và Chromium, có thể chạy thêm `node tests/sync-browser.cjs`, `node tests/study-browser.cjs` và `node tests/browser.cjs`. Mỗi lần thử phải khởi động máy chủ thử riêng với `DATA_DIR` mới, cùng thông tin đăng nhập thử và `BASE_URL` trỏ tới máy chủ đó. Các kịch bản có thao tác thay đổi và đặt lại hồ sơ. Không chạy trên trang thật.
