# Minh Phuc Workspace trên Vercel

Thư mục này là dự án triển khai độc lập. Không đưa file sao lưu JSON, dữ liệu khách hàng hoặc file gốc vào thư mục này hay kho Git công khai.

## 1. Chuyển dữ liệu hiện có

1. Trong **Microsoft Edge**, mở đúng file Minh Phuc Workspace bạn đang dùng và kiểm tra Sổ công nợ, khách hàng, lịch và ghi chú.
2. Vào **Cài đặt → Xuất sao lưu**. Giữ file `Minh-Phuc-Workspace-YYYY-MM-DD.json` ở nơi riêng tư. File này chứa dữ liệu công nợ, khách hàng, lịch, ghi chú và ảnh bạn đã chọn.
3. Sau khi triển khai, mở địa chỉ Vercel trong Edge → **Cài đặt → Chọn file sao lưu** (hoặc nút nhập trong thông báo đầu trang). Chọn file JSON vừa xuất, xác nhận khôi phục và kiểm tra lại số đơn hàng cùng vài mục lịch.
4. Giữ file gốc và bản sao lưu cho tới khi đã đối chiếu dữ liệu trên web. Nếu sau đó vẫn cập nhật cả file cũ và bản web, hai bản **không tự đồng bộ**; cần chọn một bản làm nơi làm việc chính.

Trình duyệt tách dữ liệu `file://` và tên miền `vercel.app`, nên việc nhập bản sao lưu một lần là bắt buộc. Những lần triển khai mã tiếp theo trên cùng tên miền không xóa dữ liệu trình duyệt; đổi tên miền, trình duyệt, hồ sơ Edge hoặc thiết bị thì cần nhập bản sao lưu lại. Vercel hiện chỉ lưu mã ứng dụng, **chưa lưu dữ liệu cá nhân của bạn trên máy chủ**.

## 2. Triển khai

Tạo một kho Git riêng tư chứa thư mục `vercel-app` này, rồi trong Vercel chọn kho đó. Nếu kho chỉ chứa nội dung thư mục này, để Root Directory mặc định. Nếu kho chứa toàn bộ workspace, đặt Root Directory là `vercel-app`. Vercel sẽ chạy `npm run build` và phát hành thư mục `public` theo `vercel.json`. Có thể chạy `npm run build` tại đây trước để kiểm tra.

Ứng dụng chưa có đăng nhập và chưa có cơ sở dữ liệu dùng chung. Người biết địa chỉ có thể mở giao diện trống của ứng dụng, nhưng dữ liệu đã nhập trong Edge không được đóng gói vào bản triển khai. Không dùng bản tĩnh này như hệ thống nhiều người hoặc nhiều thiết bị cùng chỉnh dữ liệu.

## 3. Kết nối Google Calendar

1. Trong Google Cloud, tạo dự án, bật **Google Calendar API**, cấu hình OAuth consent screen và tạo **OAuth Client ID** loại **Web application**.
2. Thêm địa chỉ Vercel chính thức của ứng dụng, ví dụ `https://ten-du-an.vercel.app`, vào **Authorized JavaScript origins**. Khi thử trên máy, dùng `http://localhost:<port>`; không dùng `file://`.
3. Trong Vercel → Project Settings → Environment Variables, thêm `GOOGLE_CLIENT_ID` bằng Client ID dạng `...apps.googleusercontent.com`; triển khai lại. Client ID được đưa vào mã trình duyệt và không phải mật khẩu. **Không** đưa Client Secret vào biến này hoặc vào mã HTML.
4. Trên bản web, vào **Cài đặt → Kết nối Google** và chấp thuận quyền. Chỉ các sự kiện thuộc loại **Lịch làm việc** được tạo/sửa/xóa trên lịch Google chính của tài khoản vừa chọn. Lịch giao hàng, nhắc nhở và lịch cá nhân ở lại Workspace.

Ứng dụng chỉ giữ token Google trong bộ nhớ phiên mở. Sau khi tải lại trang hoặc token hết hạn, bấm **Kết nối Google** lại để gửi các thay đổi đang chờ. Bản này không đồng bộ ngược từ Google về Workspace và không tự chạy khi trình duyệt đóng.

## 4. Sao lưu vận hành

Xuất sao lưu định kỳ sau khi nhập dữ liệu mới. File JSON chứa thông tin kinh doanh và cá nhân, nên chỉ lưu hoặc chia sẻ ở nơi bạn tin cậy. Sao lưu cũng giữ mã các sự kiện Google đã đồng bộ để tránh tạo lại sự kiện khi khôi phục vào cùng tài khoản.
