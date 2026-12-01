import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Factory,
  Mail,
  MapPin,
  Phone,
  Ruler,
  Shirt,
  ShieldCheck,
  Users,
  Waves,
} from "lucide-react";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY | THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY",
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
      <section className="hero-section">
        <div className="hero-photo" aria-hidden="true" />
        <div className="hero-pattern" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY · PHÚ THỌ
            </p>
            <h1>
              May nên những
              <br />
              <em>giá trị bền lâu.</em>
            </h1>
            <p className="hero-lede">
              Nhà máy may mặc Việt Nam với quy trình kỷ luật, năng lực sản xuất quy mô và tinh thần
              hợp tác dài hạn.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href="/nang-luc">
                Khám phá năng lực <ArrowDownRight size={18} />
              </a>
              <a className="button button-ghost" href="/tuyen-dung">
                Cơ hội nghề nghiệp <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="hero-facts">
              <span>
                <Check size={15} /> Thành lập 02/01/2021
              </span>
              <span>
                <Check size={15} /> 650 nhân sự
              </span>
              <span>
                <Check size={15} /> 15 chuyền may
              </span>
            </div>
          </div>
          <div className="hero-card-stack" aria-label="Thông tin năng lực nổi bật">
            <div className="hero-photo-card">
              <img src="/images/profile/page-14.jpg" alt="Xưởng THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY" />
            </div>
            <div className="hero-card-note">
              <Factory size={20} />
              <span>
                <strong>21.000 m² tổng diện tích</strong>
                <small>13.000 m² khu vực sản xuất</small>
              </span>
            </div>
            <div className="hero-stamp">
              EST.
              <br />
              <b>2021</b>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="/gioi-thieu">
          Cuộn để khám phá <ArrowDownRight size={17} />
        </a>
      </section>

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
              <img src="/images/profile/page-24.jpg" alt="Khu vực chuyền may" />
              <figcaption>SEWING DEPARTMENT / PRODUCTION FLOOR</figcaption>
            </figure>
            <figure>
              <img src="/images/profile/page-29.jpg" alt="Khu vực kiểm soát chất lượng" />
              <figcaption>QUALITY CONTROL</figcaption>
            </figure>
            <figure>
              <img src="/images/profile/page-19.jpg" alt="Kho hàng Thanh Lương" />
              <figcaption>WAREHOUSE</figcaption>
            </figure>
            <figure>
              <img src="/images/profile/page-40.jpg" alt="Hoạt động đội ngũ" />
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
          <span>THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY</span>
          <span>Website giới thiệu doanh nghiệp · Profile 2026</span>
        </div>
      </div>
    </main>
  );
}
