import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Users,
  Waves,
} from "lucide-react";
import { pageHead } from "@/lib/metadata";
import { CompanyHomeHero, factoryPhotos } from "@/components/company-home-hero";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "THANH LUONG., JSC | Garment Manufacturing in Vietnam",
      "Hồ sơ năng lực nhà máy may mặc Thanh Lương: 15 chuyền, 650 nhân sự và năng lực 10–12 triệu sản phẩm mỗi năm theo profile 2026.",
    ),
  component: Home,
});

const products = [
  ["Pullover", "/images/profile/page-42.jpg"],
  ["Hoodies & Hoody Jackets", "/images/profile/page-43.jpg"],
  ["Polo & T-shirt", "/images/profile/page-44.jpg"],
  ["Outdoors", "/images/profile/page-45.jpg"],
  ["Jogger & Pant", "/images/profile/page-55.jpg"],
  ["Activewear", "/images/profile/page-58.jpg"],
];

const departments = [
  "Costing",
  "Materials Sourcing",
  "Merchandising",
  "Import-Export",
  "Technical",
  "Production Supervisor",
  "QA / QC",
  "Compliance & Admin",
  "Accounting",
  "Canteen, Doctor & Security",
];

const qaSteps = [
  "Fabric & ACC Inspection",
  "Cutting Panel QC",
  "Printing / Embroidery QC",
  "Inline & Endline QC",
  "Packing & Finishing QC",
  "Pre-final, Sample & Lab QA",
];

const brands = [
  "Karl Lagerfeld",
  "H&M",
  "Michael Kors",
  "Calvin Klein",
  "GJ",
  "DKNY",
  "Champion",
  "Tommy Jeans",
  "Tommy Hilfiger",
];

function Home() {
  return (
    <main id="top">
      <CompanyHomeHero />

      <section className="intro-strip" id="about">
        <div className="container intro-grid">
          <div className="section-label">
            <span>01</span>
            <i /> Giới thiệu
          </div>
          <div>
            <h2>
              Một tập thể trẻ.
              <br />
              <span>Một chuẩn mực chung.</span>
            </h2>
            <p className="large-copy">
              THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY được thành lập ngày 02/01/2021. Theo profile doanh nghiệp
              2026, nhà máy đặt tại Xuân Dương, xã Cao Dương, tỉnh Phú Thọ và tập trung vào các dòng
              hàng knit, activewear và outdoors.
            </p>
            <div className="inline-link-row">
              <a href="https://www.facebook.com/MAYTHANHLUONG/" target="_blank" rel="noreferrer">
                Theo dõi Facebook công ty <ArrowUpRight size={15} />
              </a>
              <a
                href="https://www.facebook.com/Tuyendungthanhluong/"
                target="_blank"
                rel="noreferrer"
              >
                Xem kênh tuyển dụng <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section metrics-section" id="capability">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-number">02 / Năng lực</span>
              <h2>Sản phẩm &amp; năng lực</h2>
            </div>
            <p>Thông tin được trích từ Company Profile 2026 do doanh nghiệp cung cấp.</p>
          </div>
          <div className="metric-grid">
            <div>
              <strong>10–12M</strong>
              <span>
                Sản phẩm / năm
                <br />
                kế hoạch 2026
              </span>
            </div>
            <div>
              <strong>650K–850K</strong>
              <span>
                Sản phẩm / tháng
                <br />
                năng lực hiện tại
              </span>
            </div>
            <div>
              <strong>15</strong>
              <span>
                Chuyền sản xuất
                <br />
                20–22 người / chuyền
              </span>
            </div>
            <div>
              <strong>500</strong>
              <span>
                Mẫu / tháng
                <br />
                sampling capacity
              </span>
            </div>
          </div>
          <div className="product-grid">
            {products.map(([name, image]) => (
              <article className="product-card" key={name}>
                <img src={image} alt={name} />
                <div>
                  <span>PRODUCT CATEGORY</span>
                  <h3>{name}</h3>
                </div>
              </article>
            ))}
          </div>
          <div className="brand-strip">
            <span className="brand-strip-label">MAIN BRANDS</span>
            {brands.map((brand) => (
              <span key={brand}>{brand}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark" id="departments">
        <div className="container">
          <div className="section-heading light-heading">
            <div>
              <span className="section-number">03 / Con người</span>
              <h2>Đội ngũ vận hành</h2>
            </div>
            <p>Sơ đồ tổ chức và QA/QC được thể hiện trong profile doanh nghiệp.</p>
          </div>
          <div className="departments-layout">
            <div className="department-intro">
              <Users size={32} />
              <h3>Mỗi vị trí tạo nên một đường may hoàn chỉnh.</h3>
              <p>
                Từ sourcing, kỹ thuật và sản xuất đến compliance, hành chính và chất lượng — các bộ
                phận phối hợp trong một chuỗi vận hành thống nhất.
              </p>
            </div>
            <div className="department-list">
              {departments.map((department, index) => (
                <div key={department}>
                  <span>0{index + 1}</span>
                  {department}
                </div>
              ))}
            </div>
          </div>
          <div className="qa-panel">
            <div>
              <ShieldCheck size={28} />
              <span>QA / QC FLOW</span>
            </div>
            <p>Kiểm soát xuyên suốt từ nguyên phụ liệu đến thành phẩm</p>
            <div className="qa-steps">
              {qaSteps.map((step, index) => (
                <div key={step}>
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section activity-section" id="activities">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-number">04 / Hoạt động</span>
              <h2>Nhịp sống nhà máy</h2>
            </div>
            <a
              className="text-link"
              href="https://www.facebook.com/MAYTHANHLUONG/"
              target="_blank"
              rel="noreferrer"
            >
              Xem thêm trên Facebook <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="activity-gallery">
            <figure className="gallery-large">
              <img src={factoryPhotos[0]?.asset.url} alt="Toàn cảnh chuyền may Thanh Lương" loading="lazy" />
              <figcaption>SEWING DEPARTMENT / PRODUCTION FLOOR</figcaption>
            </figure>
            <figure>
              <img src={factoryPhotos[2]?.asset.url} alt="Hoàn thiện sản phẩm" loading="lazy" />
              <figcaption>FINISHING / PRODUCTION</figcaption>
            </figure>
            <figure>
              <img src={factoryPhotos[5]?.asset.url} alt="Lễ khởi công dự án điện mặt trời" loading="lazy" />
              <figcaption>SOLAR ENERGY PROJECT</figcaption>
            </figure>
            <figure>
              <img src={factoryPhotos[4]?.asset.url} alt="Hoạt động đội ngũ Thanh Lương" loading="lazy" />
              <figcaption>TEAM / COMMUNITY</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="careers-section" id="careers">
        <div className="container careers-layout">
          <div>
            <span className="section-number light-number">05 / Gia nhập đội ngũ</span>
            <h2>
              Sẵn sàng tạo nên
              <br />
              <em>đường may tiếp theo?</em>
            </h2>
            <p>
              Thông tin vai trò, yêu cầu và thời gian nhận hồ sơ được cập nhật trực tiếp trên kênh
              tuyển dụng Thanh Lương.
            </p>
            <a
              className="button button-gold"
              href="https://www.facebook.com/Tuyendungthanhluong/"
              target="_blank"
              rel="noreferrer"
            >
              Xem tin tuyển dụng <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="career-note">
            <div className="career-note-head">
              <Waves size={22} />
              <span>CAREER NOTE</span>
            </div>
            <h3>Đi cùng một nhà máy đang lớn lên.</h3>
            <p>Hãy liên hệ qua Facebook tuyển dụng để nhận thông tin mới nhất từ đội ngũ.</p>
            <div className="career-contact">
              <Mail size={16} />
              <a href="mailto:hr@thanhluong.vn">hr@thanhluong.vn</a>
              <small>kênh tuyển dụng Facebook</small>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact-info">
        <div className="container contact-layout">
          <div>
            <span className="section-number">06 / Kết nối</span>
            <h2>
              Cùng nói về
              <br />
              <span>điều bạn cần.</span>
            </h2>
            <p className="contact-source">
              Địa chỉ theo Company Profile 2026; điện thoại và email theo Facebook công ty.
            </p>
          </div>
          <div className="contact-cards">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Xuan+Duong+Hamlet+Cao+Duong+Commune+Phu+Tho+Vietnam"
              target="_blank"
              rel="noreferrer"
            >
              <MapPin />
              <span>
                <small>ĐỊA CHỈ NHÀ MÁY</small>
                <strong>Xuân Dương, xã Cao Dương, tỉnh Phú Thọ</strong>
              </span>
              <ArrowUpRight size={17} />
            </a>
            <a href="tel:+84852259777">
              <Phone />
              <span>
                <small>ĐIỆN THOẠI</small>
                <strong>+84 85 225 9777</strong>
              </span>
              <ArrowUpRight size={17} />
            </a>
            <a href="mailto:hr@thanhluong.vn">
              <Mail />
              <span>
                <small>EMAIL CÔNG TY</small>
                <strong>hr@thanhluong.vn</strong>
              </span>
              <ArrowUpRight size={17} />
            </a>
            <div className="contact-meta">
              <Ruler size={17} />
              <span>
                <small>QUY MÔ</small>
                <strong>21.000 m² tổng diện tích · 13.000 m² sản xuất</strong>
              </span>
            </div>
          </div>
        </div>
      </section>
      <div className="site-credit">
        <div className="container">
          <span>THANH LUONG., JSC</span>
          <span>Website giới thiệu doanh nghiệp · Profile 2026</span>
        </div>
      </div>
    </main>
  );
}
