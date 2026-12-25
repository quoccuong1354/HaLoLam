# HaLoLam 1.1

Website luyện tiếng Anh B1+ với thử thách B2 và hai bài tiếng Trung nhập môn. Người học có thể sử dụng trên máy tính hoặc điện thoại. Dự án dùng Node.js, chạy được ngay bằng Docker trên Railway. Bạn có thể làm toàn bộ các bước triển khai bên dưới trong trình duyệt.

## Đọc hiểu và flashcard

- **Đọc hiểu** có 8 bài ngắn theo tình huống và 4 bài dài, tổng cộng 32 câu trắc nghiệm cùng 12 câu hỏi viết ngắn. Bộ lọc B1+ và B2 thể hiện độ khó luyện tập. Các bài dài nằm đầu danh sách. Chọn **A seat at the repair table** để bắt đầu ở mức B1+ hoặc **Who gets the quiet hour?** để thử sức với lập luận ở mức B2.
- **Trong bài đọc**, thử ẩn gợi ý để đoán nghĩa trước. Bật lại và chạm vào cụm gạch chân màu tím để xem nghĩa, ví dụ, bản dịch và cách dùng. Chọn **Lưu thẻ** để tạo bộ riêng hoặc **Thêm vào lịch ôn** để đưa vào lịch. Sau khi trả lời từng câu, chọn **Xem trong bài** để tìm dẫn chứng. Câu viết cuối bài có mẫu tự đối chiếu.
- **Từ vựng** gồm 80 thẻ tiếng Anh, trong đó có 48 thẻ từ bài đọc và 32 thẻ theo bài nghe. Chuyển sang tiếng Trung để học 8 thẻ có chữ Hán, pinyin và nghĩa tiếng Việt. Tìm kiếm theo từ, chủ đề hoặc nghĩa, hay vào **Đã lưu** để học bộ riêng.
- **Lật thẻ** để kiểm tra nghĩa và đặt câu cá nhân. Dùng **Đổi sang điền từ** để tự nhớ từ bị khuyết trước khi lật thẻ. Tự đánh giá sau mỗi thẻ. Thẻ **Chưa nhớ** và **Còn lúng túng** sẽ xuất hiện lại cuối lượt.
- **Ôn tập** cho phép gõ từ vào câu tiếng Anh khác hoặc chọn chữ Hán. Phần gõ so khớp cụm từ đã học, có thể không chấp nhận mọi từ đồng nghĩa. Lịch được tính theo lần trả lời đầu trong ngày đến hạn. Sau 7 ngày, mục Ôn tập dùng một câu kiểm tra riêng.
- **Tiến bộ** ghi nhận câu đọc đúng lần đầu, số thẻ trong lịch và số câu tự đặt. Các bài viết ngắn và câu tự đặt không được chấm tự động.

### Cập nhật website đã có trên Railway

Xuất dữ liệu học trước khi cập nhật. Giải nén gói mới rồi đưa toàn bộ nội dung bên trong lên đúng kho GitHub và nhánh mà Railway đang theo dõi. Giữ nguyên vị trí của `index.html` và các thư mục `assets/`, `js/`. Nếu bạn đã tự sửa mã, hãy so sánh những thay đổi trước khi ghi đè. Sau khi commit, chờ Railway triển khai xong và làm mới trang. Trên cùng địa chỉ web và trình duyệt, bản 1.1 tiếp tục sử dụng dữ liệu của bản 1.0. Nếu đổi địa chỉ hoặc thiết bị, xem mục 3.

## 1. Tải mã lên GitHub

1. Giải nén **HaLoLam-Railway-1.1.zip**. Mở thư mục cho tới khi bạn thấy `Dockerfile`, `railway.json` và `index.html` nằm cạnh nhau.
2. Mở [github.com/new](https://github.com/new). Đặt tên kho là **HaLoLam**, chọn **Private** nếu muốn giữ riêng mã nguồn. Để trống tùy chọn thêm README, .gitignore và giấy phép rồi nhấn **Create repository**.
3. Trong kho vừa tạo, chọn **uploading an existing file**. Nếu kho đã có sẵn nội dung, dùng **Add file → Upload files**.
4. Mở thư mục đã giải nén, chọn tất cả tệp và thư mục **bên trong**, rồi kéo vào vùng tải lên của GitHub. Giữ nguyên cấu trúc của `assets/` và `js/`. Đợi tải xong rồi chọn **Commit changes**.
5. Kiểm tra trang đầu của kho. Các mục chính cần nằm cùng cấp như bên dưới. Nếu bạn chỉ thấy một tệp ZIP hoặc thư mục bao ngoài, hãy tải lại đúng nội dung.

```text
HaLoLam/
├── assets/             ảnh, 8 tệp MP3, phông chữ và CSS
├── js/                 nội dung và chức năng học
├── tests/              kiểm thử
├── tools/              công cụ tạo bản HTML độc lập
├── Dockerfile
├── index.html
├── package.json
├── package-lock.json
├── railway.json
├── README.md
└── server.cjs
```

Gói ZIP còn có các tệp ẩn dùng để loại tệp thừa khi đóng gói. Nếu trình duyệt bỏ qua chúng, các tệp và thư mục trong sơ đồ trên vẫn đủ để triển khai. Giữ riêng tệp JSON chứa tiến độ cá nhân.

## 2. Triển khai trên Railway

1. Mở [Railway](https://railway.com/dashboard) và đăng nhập. Kiểm tra hạn mức, quyền tạo dịch vụ và giá của gói đang dùng. Chi phí phụ thuộc vào tài khoản và tài nguyên sử dụng.
2. Chọn **New Project → GitHub repo**. Tùy phiên bản giao diện, tùy chọn này có thể mang tên **Deploy from GitHub repo**.
3. Nếu Railway yêu cầu, kết nối GitHub và cho phép ứng dụng Railway truy cập riêng kho **HaLoLam**. Tìm và chọn đúng kho.
4. Nhấn **Deploy Now** nếu được hỏi. Chỉ cần một dịch vụ web. Giữ mặc định các mục **Root Directory**, **Build Command** và **Start Command** khi các tệp ở thư mục gốc. Railway tự cấp biến `PORT`. Dự án đã có `Dockerfile`, lệnh khởi động và đường dẫn kiểm tra `/healthz`. Không cần khai báo khóa API, thêm cơ sở dữ liệu hay ổ lưu trữ.
5. Chọn ô dịch vụ **HaLoLam** rồi xem **Deployments**. Đợi bản triển khai chuyển sang **Active** hoặc báo thành công.
6. Chọn **Settings → Networking → Public Networking → Generate Domain**. Giữ cổng mà Railway nhận diện. Nếu phải điền cổng thủ công, xem dòng `HaLoLam listening on 0.0.0.0:…` trong **Deploy Logs** và nhập số ở cuối.
7. Mở địa chỉ HTTPS vừa được cấp và đánh dấu trang để dùng lại. Bất kỳ ai có đường dẫn đều xem được trang học, kể cả khi kho GitHub được đặt riêng tư.

### Kiểm tra sau khi triển khai

- Mở địa chỉ vừa nhận, thêm `/healthz` ở cuối tên miền. Nếu thấy `ok`, máy chủ đang nhận yêu cầu.
- Trở lại trang chủ. Mở một bài tiếng Anh, nhấn phát, thử tua 5 giây và bật lời thoại.
- Chuyển sang tiếng Trung, thử ẩn và hiện pinyin. Phần này dùng chữ, pinyin và bài tập.
- Thử lưu một ghi chú rồi tải lại trang trong cùng trình duyệt để kiểm tra việc lưu tiến độ.

## 3. Giữ tiến độ khi chuyển sang Railway

Tiến độ, ghi chú, thẻ ôn và thư nháp lưu trong trình duyệt theo địa chỉ web. Mỗi thiết bị và mỗi tên miền có bộ dữ liệu riêng. Website chưa có tài khoản hay đồng bộ qua máy chủ. Khi đổi địa chỉ hoặc đổi máy, hãy làm theo thứ tự sau.

1. Tại bản bạn đã học, nhấn ảnh đại diện hoặc chữ cái tên mình ở góc trên. Trong **Dữ liệu cá nhân**, chọn **Xuất dữ liệu**. Giữ tệp `HaLoLam-YYYY-MM-DD.json` ở nơi riêng tư.
2. Mở địa chỉ Railway bằng trình duyệt muốn dùng. Nếu đã học trên đó, hãy xuất một bản dự phòng trước.
3. Vào **Hồ sơ và cài đặt → Nhập bản sao**, chọn tệp JSON từ bước 1 rồi xác nhận **Nhập dữ liệu**. Việc nhập sẽ thay thế dữ liệu đang có trên địa chỉ này.
4. Mở mục tiến độ để kiểm tra lại. Các bản thu luyện nói chỉ dùng để nghe lại trong buổi tập và không có trong bản sao.

## 4. Xử lý sự cố

| Dấu hiệu | Cách kiểm tra |
| --- | --- |
| Không thấy kho trong Railway | Kiểm tra đúng tài khoản và quyền của ứng dụng Railway với kho **HaLoLam** trên GitHub. |
| Railway không tìm thấy Dockerfile | Mở trang đầu kho. Giữ đúng chữ hoa, chữ thường của `Dockerfile`. Đặt nó cùng cấp với `railway.json`, `server.cjs`, `index.html`, `assets/` và `js/`. |
| Triển khai xong nhưng chưa có đường dẫn | Vào **Settings** của dịch vụ web và chọn **Networking → Generate Domain**. |
| Ứng dụng không phản hồi hoặc báo 502 | Mở **Deploy Logs**. Kiểm tra cổng dịch vụ có khớp log. Bỏ các lệnh khởi động hoặc biến `PORT` tự đặt cho dự án này nếu bị xung đột, rồi triển khai lại. |
| Thiếu âm thanh hoặc giao diện trống | Kiểm tra GitHub có đủ `assets/audio/en1.mp3` đến `en8.mp3`, `assets/images/`, `assets/fonts/`, các tệp CSS và thư mục `js/`. |
| Microphone không hoạt động | Mở bằng HTTPS, cho phép micro trong cài đặt trang web. Bạn vẫn có thể tự luyện nói khi không dùng micro. |
| Điện thoại không hiện tiến độ từ máy tính | Xuất dữ liệu ở máy tính và nhập bản sao trên điện thoại theo mục 3. |

## 5. Chạy trên máy cá nhân và chỉnh sửa

Các bước này là tùy chọn. Máy chủ dùng thư viện có sẵn của Node.js 22 trở lên. Dockerfile dùng Node.js 24.

```sh
npm start
```

Mở [localhost:3000](http://localhost:3000/). Dừng bằng Ctrl+C.

| Mục đích | Lệnh hoặc tệp |
| --- | --- |
| Kiểm tra nội dung và máy chủ | `npm test` |
| Gói trang học thành một tệp để dùng dự phòng | `npm run onefile` tạo `dist/index.html` |
| Chạy thử bằng Docker | `docker build -t halolam .` rồi `docker run --rm -e PORT=3000 -p 127.0.0.1:3000:3000 halolam` |
| Chỉnh 8 bài tiếng Anh, lời thoại và bài đọc | `js/english.js`, `js/audio-data.js`, `js/reading-data.js` |
| Chỉnh bài đọc dài, từ vựng và ngữ cảnh | `js/long-reads.js`, `js/context-data.js`, `js/study-data.js` |
| Chỉnh giao diện đọc và flashcard | `js/reading.js`, `js/flashcards.js`, `assets/study.css` |
| Chỉnh 2 bài chữ Hán và pinyin | `js/chinese.js` |
| Chỉnh giao diện | `assets/theme.css`, `assets/app.css`, `assets/mobile.css` |

Để chạy bài kiểm thử trên Chromium, mở cửa sổ dòng lệnh thứ hai trong thư mục dự án khi `npm start` đang chạy. Dùng `npm install --no-save --package-lock=false playwright`, `npx playwright install chromium`, sau đó chạy `npm run test:browser`. Bài kiểm thử dùng micro giả lập trong phiên riêng. Chạy thêm `npm run test:study` để kiểm tra đọc hiểu, flashcard và sao lưu.

Khi cập nhật trang, đưa các tệp đã sửa lên nhánh GitHub mà Railway đang theo dõi. Với tự động triển khai đang bật, Railway sẽ tạo bản mới sau khi bạn commit. Theo dõi trạng thái trong **Deployments**. Nên giữ một bản ZIP và tệp JSON tiến độ riêng trên máy.

## Tài liệu tham khảo

- [Triển khai từ GitHub](https://docs.railway.com/quick-start)
- [Tạo tên miền công khai](https://docs.railway.com/networking/public-networking)
- [Cổng và kiểm tra trạng thái](https://docs.railway.com/deployments/healthchecks)
- [Cấu hình Railway trong mã nguồn](https://docs.railway.com/config-as-code/reference)
- [Chi phí Railway](https://railway.com/pricing)

Phông chữ và biểu tượng đi kèm các tệp giấy phép trong `assets/fonts/` và `assets/lucide-license.txt`. Hãy giữ các tệp này khi triển khai lại.
