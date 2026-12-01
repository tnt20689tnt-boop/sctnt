import { useEffect, useState } from "react";

export interface DepartmentItem {
  id: string;
  code: string;
  name: string;
  summary: string;
  images: readonly string[];
}

export const PROFILE_DEPARTMENTS: readonly DepartmentItem[] = [
  {
    id: "technical-room",
    code: "01",
    name: "Technical Room",
    summary: "Phụ trách kỹ thuật, thiết kế rập, giác sơ đồ và hỗ trợ tiêu chuẩn sản xuất may mặc.",
    images: [
      "/images/profile/technical-room/page-15.jpg",
      "/images/profile/technical-room/page-16.jpg",
    ],
  },
  {
    id: "quality-room",
    code: "02",
    name: "Quality Room",
    summary: "Khu vực kiểm định tiêu chuẩn kỹ thuật và đánh giá chất lượng sản phẩm theo quy trình.",
    images: ["/images/profile/quality-room/page-17.jpg"],
  },
  {
    id: "ie-lean-room",
    code: "03",
    name: "IE-Lean Room",
    summary: "Tối ưu hóa quy trình sản xuất, cân bằng chuyền và nâng cao hiệu suất vận hành tinh gọn.",
    images: ["/images/profile/ie-lean-room/page-18.jpg"],
  },
  {
    id: "warehouse",
    code: "04",
    name: "Warehouse",
    summary: "Hệ thống kho nguyên phụ liệu được sắp xếp khoa học, kiểm soát xuất nhập chặt chẽ.",
    images: [
      "/images/profile/warehouse/page-19.jpg",
      "/images/profile/warehouse/page-20.jpg",
    ],
  },
  {
    id: "fabric-inspection",
    code: "05",
    name: "Fabric Inspection",
    summary: "Kiểm tra chất lượng vải đầu vào bằng máy kiểm vải chuyên dụng trước khi đưa vào cắt.",
    images: ["/images/profile/fabric-inspection/page-21.jpg"],
  },
  {
    id: "cutting-department",
    code: "06",
    name: "Cutting Department",
    summary: "Trang bị máy trải vải và hệ thống cắt tự động bảo đảm độ chính xác cao cho từng chi tiết.",
    images: [
      "/images/profile/cutting-department/page-22.jpg",
      "/images/profile/cutting-department/page-23.jpg",
    ],
  },
  {
    id: "sewing-department",
    code: "07",
    name: "Sewing Department",
    summary: "Khu vực chuyền may quy mô lớn với hệ thống máy móc đồng bộ và đội ngũ công nhân lành nghề.",
    images: [
      "/images/profile/sewing-department/page-24.jpg",
      "/images/profile/sewing-department/page-25.jpg",
    ],
  },
  {
    id: "pressing-department",
    code: "08",
    name: "Pressing Department",
    summary: "Hoàn thiện phom dáng và bề mặt sản phẩm bằng hệ thống bàn ủi hơi công nghiệp chuyên dụng.",
    images: ["/images/profile/pressing-department/page-26.jpg"],
  },
  {
    id: "finishing-area",
    code: "09",
    name: "Finishing Area",
    summary: "Khu vực hoàn tất, gấp xếp, đóng gói và chuẩn bị lô hàng xuất khẩu theo tiêu chuẩn khách hàng.",
    images: [
      "/images/profile/finishing-area/page-27.jpg",
      "/images/profile/finishing-area/page-28.jpg",
    ],
  },
  {
    id: "quality-control",
    code: "10",
    name: "Quality Control",
    summary: "Kiểm soát chất lượng xuyên suốt trên chuyền và cuối chuyền, bảo đảm sản phẩm đạt chuẩn.",
    images: ["/images/profile/quality-control/page-29.jpg"],
  },
  {
    id: "drying-room",
    code: "11",
    name: "Drying Room",
    summary: "Phòng sấy và kiểm soát độ ẩm tiêu chuẩn giúp bảo quản hàng hóa ổn định trước khi đóng thùng.",
    images: [
      "/images/profile/drying-room/page-30.jpg",
      "/images/profile/drying-room/page-31.jpg",
    ],
  },
  {
    id: "finished-warehouse",
    code: "12",
    name: "Finished Warehouse",
    summary: "Kho thành phẩm rộng rãi, phân khu rõ ràng, sẵn sàng cho hoạt động kiểm hàng và xuất container.",
    images: ["/images/profile/finished-warehouse/page-32.jpg"],
  },
  {
    id: "sample-showroom",
    code: "13",
    name: "Sample Showroom",
    summary: "Không gian trưng bày các dòng sản phẩm mẫu tiêu biểu dành cho đối tác và khách hàng tham quan.",
    images: ["/images/profile/sample-showroom/page-33.jpg"],
  },
  {
    id: "lab-room",
    code: "14",
    name: "Lab Room",
    summary: "Phòng thí nghiệm nội bộ thực hiện các bài kiểm tra độ bền, giặt thử và chỉ tiêu vật liệu.",
    images: [
      "/images/profile/lab-room/page-34.jpg",
      "/images/profile/lab-room/page-35.jpg",
    ],
  },
  {
    id: "rd-team-ha-noi-office",
    code: "15",
    name: "R&D Team Ha Noi Office",
    summary: "Đội ngũ R&D tại Hà Nội phụ trách thiết kế 3D, phát triển mẫu, tìm nguồn nguyên phụ liệu và tính giá.",
    images: [
      "/images/profile/rd-team-ha-noi-office/page-36.jpg",
      "/images/profile/rd-team-ha-noi-office/page-37.jpg",
    ],
  },
  {
    id: "thanh-luong-ha-noi-office",
    code: "16",
    name: "Thanh Luong Ha Noi Office",
    summary: "Văn phòng đại diện tại Hà Nội — nơi làm việc của đội ngũ điều phối, kinh doanh và tiếp đón đối tác.",
    images: [
      "/images/profile/thanh-luong-ha-noi-office/page-38.jpg",
      "/images/profile/thanh-luong-ha-noi-office/page-39.jpg",
      "/images/profile/thanh-luong-ha-noi-office/page-40.jpg",
    ],
  },
  {
    id: "ha-noi-sample-room",
    code: "17",
    name: "Ha Noi Sample Room",
    summary: "Phòng may mẫu tại Hà Nội đáp ứng nhanh nhu cầu phát triển mẫu và hoàn thiện kỹ thuật cho khách hàng.",
    images: ["/images/profile/ha-noi-sample-room/page-41.jpg"],
  },
];

function DepartmentCard({ department }: { department: DepartmentItem }) {
  const [active, setActive] = useState(0);
  const hasMultiple = department.images.length > 1;

  useEffect(() => {
    if (!hasMultiple) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % department.images.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [hasMultiple, department.images.length]);

  return (
    <article className="team-department-card">
      <div className={`team-department-image ${hasMultiple ? "team-department-slideshow" : ""}`}>
        {department.images.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={department.name}
            loading={department.code === "01" || department.code === "02" ? "eager" : "lazy"}
            className={index === active ? "is-active" : ""}
          />
        ))}
        <span className="team-department-index">{department.code}</span>
        {hasMultiple ? (
          <div className="team-department-dots" aria-hidden="true">
            {department.images.map((src, index) => (
              <i key={src} className={index === active ? "is-active" : ""} />
            ))}
          </div>
        ) : null}
      </div>
      <div className="team-department-copy">
        <span>{department.name.toUpperCase()}</span>
        <h3>{department.name}</h3>
        <p>{department.summary}</p>
      </div>
    </article>
  );
}

export function OurDepartmentsSection() {
  return (
    <>
      <div className="team-departments-heading">
        <div>
          <span className="section-number">OUR DEPARTMENTS · 17 PHÒNG BAN</span>
          <h2>OUR DEPARTMENTS</h2>
        </div>
        <p>
          Toàn bộ 17 phòng ban và khu vực chuyên môn được trình bày theo đúng Company Profile 2026
          của Thanh Luong Garment.
        </p>
      </div>
      <div className="team-department-grid">
        {PROFILE_DEPARTMENTS.map((department) => (
          <DepartmentCard key={department.id} department={department} />
        ))}
      </div>
    </>
  );
}