export type DemoRole = "customer" | "admin";
export const canView = (role: DemoRole | null, area: DemoRole) => role === area;
export const demoPolicy = {
  storesCustomerData: false,
  processesPayments: false,
  connectsBackupServer: false,
  changesNetwork: false,
} as const;
export const plans = [
  {
    name: "Cá nhân",
    price: "99.000",
    storage: "100 GB",
    description: "Cho tài liệu và dữ liệu cá nhân",
    features: [
      "1 thiết bị sao lưu",
      "Sao lưu tự động hằng ngày",
      "Lưu phiên bản trong 30 ngày",
      "Hỗ trợ qua email",
    ],
  },
  {
    name: "Chuyên nghiệp",
    price: "299.000",
    storage: "500 GB",
    description: "Cho người làm việc và nhóm nhỏ",
    features: [
      "5 thiết bị sao lưu",
      "Lịch sao lưu linh hoạt",
      "Lưu phiên bản trong 90 ngày",
      "Hỗ trợ ưu tiên",
    ],
  },
  {
    name: "Doanh nghiệp",
    price: "899.000",
    storage: "2 TB",
    description: "Cho dữ liệu quan trọng của tổ chức",
    features: [
      "20 thiết bị sao lưu",
      "Quản lý nhiều người dùng",
      "Lưu phiên bản trong 180 ngày",
      "Hỗ trợ chuyên biệt",
    ],
  },
];
export const initialBackups = [
  {
    id: "BK-001",
    name: "Tài liệu công việc",
    device: "Laptop văn phòng",
    size: "12,8 GB",
    date: "30/11/2026 · 08:30",
    status: "Hoàn tất",
  },
  {
    id: "BK-002",
    name: "Dữ liệu dự án",
    device: "Máy tính cá nhân",
    size: "35,2 GB",
    date: "29/11/2026 · 23:00",
    status: "Hoàn tất",
  },
  {
    id: "BK-003",
    name: "Hình ảnh & tài liệu",
    device: "Laptop văn phòng",
    size: "8,6 GB",
    date: "29/11/2026 · 08:30",
    status: "Hoàn tất",
  },
  {
    id: "BK-004",
    name: "Báo cáo tháng 11",
    device: "Máy tính cá nhân",
    size: "2,4 GB",
    date: "28/11/2026 · 23:00",
    status: "Hoàn tất",
  },
];
export const customers = [
  {
    name: "Khách hàng mẫu 01",
    email: "customer01@example.invalid",
    plan: "Chuyên nghiệp",
    usage: "128 GB",
    status: "Hoạt động",
  },
  {
    name: "Khách hàng mẫu 02",
    email: "customer02@example.invalid",
    plan: "Cá nhân",
    usage: "42 GB",
    status: "Hoạt động",
  },
  {
    name: "Khách hàng mẫu 03",
    email: "customer03@example.invalid",
    plan: "Doanh nghiệp",
    usage: "860 GB",
    status: "Hoạt động",
  },
  {
    name: "Khách hàng mẫu 04",
    email: "customer04@example.invalid",
    plan: "Chuyên nghiệp",
    usage: "215 GB",
    status: "Tạm dừng",
  },
];
