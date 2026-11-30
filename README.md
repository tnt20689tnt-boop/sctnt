# SafeCloudTNT

**An toàn dữ liệu – Sao lưu tự động – An tâm mọi lúc.**

SafeCloudTNT là bản website giới thiệu và mô phỏng nền tảng sao lưu dữ liệu dành cho cá nhân, cửa hàng và doanh nghiệp nhỏ.

- Website demo: https://sctnt.lovable.app/
- GitHub: https://github.com/tnt20689tnt-boop/sctnt
- Nhánh phát triển đang sử dụng: `main`

## Trạng thái hiện tại

Đây là **bản demo giao diện**, chưa phải dịch vụ sao lưu dữ liệu thực tế.

- Đăng nhập và đăng ký chỉ cho phép chọn vai trò demo (khách hàng/quản trị viên).
- Dữ liệu hiển thị là dữ liệu minh họa; trạng thái chỉ lưu trong phiên ứng dụng.
- Không tải lên hoặc lưu trữ tệp khách hàng.
- Không kết nối máy chủ sao lưu, không thay đổi cấu hình mạng.
- Không xử lý thanh toán hoặc tạo hợp đồng dịch vụ.
- Các mức giá hiển thị trên giao diện là nội dung minh họa, cần được xác nhận trước khi cung cấp dịch vụ.

**Không nhập mật khẩu thật, thông tin cá nhân, dữ liệu nội bộ hoặc tệp quan trọng vào bản demo.**

## Chức năng giao diện

### Trang công khai
- Trang chủ và giới thiệu giải pháp.
- Tính năng và quy trình hoạt động.
- Bảng gói dịch vụ minh họa.
- Câu hỏi thường gặp.
- Hướng dẫn và thông tin liên hệ.

### Khu vực khách hàng demo
- Tổng quan.
- Danh sách bản sao lưu mẫu.
- Lịch sử hoạt động.
- Cài đặt tài khoản mẫu.

### Khu vực quản trị demo
- Tổng quan quản trị.
- Danh sách khách hàng mẫu.
- Gói dịch vụ mẫu.
- Trạng thái hệ thống minh họa.

## Công nghệ

- React 19 và TypeScript.
- Vite và TanStack Start/Router.
- Tailwind CSS 4 và các thành phần giao diện shadcn/Radix.
- Vitest cho kiểm thử.
- Bun để quản lý dependencies và chạy scripts.

## Chạy dự án trên máy tính

Cần cài Bun phiên bản tương thích với lockfile.

```bash
git clone https://github.com/tnt20689tnt-boop/sctnt.git
cd sctnt
bun install --frozen-lockfile
bun run dev
```

## Các lệnh kiểm tra

```bash
bun run lint
bun run test
bun run build
```

GitHub Actions tự động chạy lint, test và build khi có cập nhật lên `main` hoặc khi mở pull request vào `main`.

## Lộ trình trước khi cung cấp dịch vụ thật

1. Hoàn thiện giao diện và kiểm tra trải nghiệm trên máy tính/điện thoại.
2. Thiết kế xác thực người dùng thật, phân quyền và quản lý phiên an toàn.
3. Thiết kế lưu trữ metadata, mã hóa dữ liệu, cách ly từng khách hàng và quản lý khóa.
4. Tích hợp phần mềm sao lưu vào hạ tầng được cấp phép sử dụng; không dùng chung máy chủ sản xuất của tổ chức nếu chưa có phê duyệt và phương án bảo vệ.
5. Kiểm thử khôi phục dữ liệu, giám sát, nhật ký, sao lưu ngoài site và quy trình xử lý sự cố.
6. Hoàn thiện điều khoản dịch vụ, chính sách riêng tư, hỗ trợ khách hàng và thanh toán trước khi mở bán.

Không bật nhận dữ liệu thật hoặc quảng bá khả năng khôi phục dữ liệu cho đến khi các bước bảo mật và kiểm thử trên được hoàn thành.
