import { ArrowUpRight, ShieldCheck, Users, Mail, Phone, MapPin, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

function PageHero({ number, title, lead }: { number: string; title: string; lead: string }) {
  return (
    <section className="page-heading">
      <div className="container">
        <span className="overline">THANH LUONG., JSC · {number}</span>
        <h1>{title}</h1>
        <p>{lead}</p>
      </div>
    </section>
  );
}

function PageSection({ children }: { children: ReactNode }) {
  return <section className="section"><div className="container">{children}</div></section>;
}

function OverviewCarousel() {
  const slides = [
    { src: "/images/profile/page-13.jpg", title: "Toàn cảnh chuyền may", note: "Không gian sản xuất và đội ngũ công nhân tại nhà máy" },
    { src: "/images/profile/page-14.jpg", title: "Không gian sản xuất", note: "Hình ảnh khu vực chuyền may trong Company Profile 2026" },
  ];
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % slides.length), 2200);
    return () => window.clearInterval(timer);
  }, [playing, slides.length]);
  const slide = slides[active];
  return <section className="overview-section">
    <div className="overview-heading"><div><span className="section-number">FACTORY OVERVIEW</span><h2>Nhịp sống bên trong nhà máy</h2></div><span className="overview-counter">0{active + 1} / 0{slides.length}</span></div>
    <div className="overview-carousel">
      <img key={slide.src} className="overview-photo" src={slide.src} alt={slide.title} />
      <div className="overview-caption"><span>{slide.title}</span><small>{slide.note}</small></div>
      <div className="overview-controls">
        <button type="button" aria-label="Ảnh trước" onClick={() => setActive((active + slides.length - 1) % slides.length)}><ChevronLeft /></button>
        <button type="button" aria-label={playing ? "Tạm dừng trình chiếu" : "Tiếp tục trình chiếu"} onClick={() => setPlaying(!playing)}>{playing ? <Pause /> : <Play />}</button>
        <button type="button" aria-label="Ảnh tiếp theo" onClick={() => setActive((active + 1) % slides.length)}><ChevronRight /></button>
      </div>
      <div className="overview-progress"><span key={active} className={playing ? "is-playing" : ""} /></div>
    </div>
  </section>;
}

export function AboutPage() {
  return <main>
    <PageHero number="01 / GIỚI THIỆU" title="Một tập thể trẻ. Một chuẩn mực chung." lead="Tìm hiểu về THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY, quy mô nhà máy và năng lực sản xuất tại Phú Thọ." />
    <PageSection>
      <div className="departments-layout about-intro-layout">
        <div><span className="section-number">VỀ CHÚNG TÔI</span><h2>May nên những giá trị bền lâu.</h2>
          <p className="large-copy">THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY được thành lập ngày 02/01/2021, hoạt động trong lĩnh vực sản xuất hàng may mặc. Nhà máy đặt tại thôn Xuân Dương, xã Cao Dương, tỉnh Phú Thọ, Việt Nam.</p>
          <p>Với đội ngũ nhân sự và các bộ phận chuyên môn phối hợp xuyên suốt, công ty tập trung vào các dòng hàng knitwear, activewear và outdoor, hướng đến quy trình sản xuất kỷ luật, chất lượng ổn định và hợp tác dài hạn.</p>
        </div>
        <img className="about-feature-image" src="/images/profile/page-14.jpg" alt="Không gian sản xuất tại nhà máy Thanh Lương" />
      </div>
      <div className="metric-grid"><div><strong>2021</strong><span>Năm thành lập</span></div><div><strong>650</strong><span>Nhân sự theo profile 2026</span></div><div><strong>15</strong><span>Chuyền sản xuất</span></div><div><strong>21.000 m²</strong><span>Tổng diện tích nhà máy</span></div></div>
    </PageSection>
    <PageSection>
      <div className="factory-layout">
        <div className="factory-layout-copy"><span className="section-number">FACTORY MASTER PLAN</span><h2>Tổng quan vị trí nhà máy</h2><p>Phối cảnh tổng thể nhà máy được giới thiệu trong Company Profile 2026. Khuôn viên nhà máy có tổng diện tích 21.000 m², trong đó diện tích sản xuất là 13.000 m².</p><div className="factory-facts"><span><b>21.000 m²</b>Tổng diện tích</span><span><b>13.000 m²</b>Diện tích sản xuất</span></div></div>
        <div className="factory-map-panel"><iframe title="Bản đồ vị trí nhà máy May Thanh Lương" src="https://www.google.com/maps?q=Xuan%20Duong%20Hamlet%2C%20Cao%20Duong%20Commune%2C%20Phu%20Tho%2C%20Vietnam&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a href="https://www.google.com/maps/dir/?api=1&destination=Xuan+Duong+Hamlet%2C+Cao+Duong+Commune%2C+Phu+Tho%2C+Vietnam" target="_blank" rel="noreferrer">Mở Google Maps và chỉ đường <ArrowUpRight size={16}/></a></div>
      </div>
      <div className="distance-grid"><div><span className="section-number">KẾT NỐI GIAO THÔNG</span><strong>Sân bay Nội Bài</strong><p>Khoảng 80 km · khoảng 2 giờ đi ô tô theo Company Profile 2026</p></div><div><span className="section-number">KẾT NỐI GIAO THÔNG</span><strong>Cảng Hải Phòng</strong><p>Khoảng 166 km · khoảng 2 giờ 50 phút đi ô tô theo Company Profile 2026</p></div></div>
    </PageSection>
    <PageSection><OverviewCarousel /></PageSection>
  </main>;
}

export function CapabilityPage() {
  const stats = [["10–12M","Sản phẩm / năm – kế hoạch 2026"],["650K–850K","Sản phẩm / tháng – năng lực hiện tại"],["15","Chuyền sản xuất"],["500","Mẫu / tháng – sampling capacity"]];
  return <main><PageHero number="02 / NĂNG LỰC" title="Năng lực sản xuất" lead="Quy mô nhà máy, năng lực chuyền may và quy trình kiểm soát chất lượng theo Company Profile 2026." />
    <PageSection><div className="section-heading"><div><span className="section-number">NĂNG LỰC TỔNG QUAN</span><h2>Sẵn sàng cho những đơn hàng dài hạn.</h2></div></div><div className="metric-grid">{stats.map(([n,l])=><div key={n}><strong>{n}</strong><span>{l}</span></div>)}</div><div className="activity-gallery"><figure className="gallery-large"><img src="/images/profile/page-24.jpg" alt="Khu vực chuyền may" /><figcaption>KHU VỰC SẢN XUẤT</figcaption></figure><figure><img src="/images/profile/page-19.jpg" alt="Kho hàng" /><figcaption>KHO HÀNG</figcaption></figure><figure><img src="/images/profile/page-29.jpg" alt="Kiểm soát chất lượng" /><figcaption>KIỂM SOÁT CHẤT LƯỢNG</figcaption></figure></div></PageSection></main>;
}

export function ProductsPage() {
  const products = [["Pullover","page-42.jpg"],["Hoodies & Hoody Jackets","page-43.jpg"],["Polo & T-shirt","page-44.jpg"],["Outdoors","page-45.jpg"],["Jogger & Pant","page-55.jpg"],["Activewear","page-58.jpg"]];
  const brands = ["Karl Lagerfeld","H&M","Michael Kors","Calvin Klein","GJ","DKNY","Champion","Tommy Jeans","Tommy Hilfiger"];
  return <main><PageHero number="03 / SẢN PHẨM" title="Danh mục sản phẩm" lead="Các dòng hàng may mặc được giới thiệu trong hồ sơ năng lực doanh nghiệp." />
    <PageSection><div className="section-heading"><div><span className="section-number">PRODUCT PORTFOLIO</span><h2>Những dòng hàng chủ lực</h2></div><p>Hình ảnh tham khảo từ Company Profile 2026.</p></div><div className="product-grid">{products.map(([name,img])=><article className="product-card" key={name}><img src={"/images/profile/"+img} alt={name}/><div><span>PRODUCT CATEGORY</span><h3>{name}</h3></div></article>)}</div><div className="brand-strip"><span className="brand-strip-label">MAIN BRANDS IN PROFILE</span>{brands.map(b=><span key={b}>{b}</span>)}</div></PageSection></main>;
}

export function TeamPage() {
 const departments = [
  { name: "Sourcing Materials", vi: "Thu mua & cung ứng nguyên phụ liệu", image: "page-53.jpg", detail: "Kết nối nhà cung cấp, tìm kiếm và phát triển nguồn nguyên phụ liệu." },
  { name: "Costing", vi: "Phòng tính giá", image: "page-38.jpg", detail: "Phân tích định mức và xây dựng báo giá cho từng đơn hàng." },
  { name: "Merchandising", vi: "Phòng quản lý đơn hàng", image: "page-52.jpg", detail: "Theo dõi tiến độ đơn hàng và phối hợp giữa khách hàng với nhà máy." },
  { name: "Import – Export", vi: "Xuất nhập khẩu", image: "page-19.jpg", detail: "Phối hợp chứng từ, kho vận và luồng hàng xuất nhập khẩu." },
  { name: "Technical", vi: "Phòng kỹ thuật", image: "page-32.jpg", detail: "Theo dõi tài liệu kỹ thuật, mẫu và hướng dẫn sản xuất." },
  { name: "Production Supervisor", vi: "Quản lý sản xuất", image: "page-24.jpg", detail: "Điều phối chuyền may, nhân lực và tiến độ sản xuất." },
  { name: "QA / QC", vi: "Đảm bảo & kiểm soát chất lượng", image: "page-29.jpg", detail: "Kiểm tra chất lượng xuyên suốt các công đoạn sản xuất." },
  { name: "Compliance & Admin", vi: "Tuân thủ & hành chính", image: "page-40.jpg", detail: "Hỗ trợ vận hành, hồ sơ và các hoạt động tuân thủ." },
  { name: "Accounting", vi: "Kế toán", image: "page-16.jpg", detail: "Theo dõi nghiệp vụ kế toán và phối hợp quản lý tài chính." },
  { name: "Canteen, Doctor & Security", vi: "Nhà ăn, y tế & bảo vệ", image: "page-25.jpg", detail: "Chăm lo bữa ăn, hỗ trợ y tế và an ninh trong nhà máy." },
 ];
 const qa = ["Fabric & ACC Inspection","Cutting Panel QC","Printing / Embroidery QC","Inline & Endline QC","Packing & Finishing QC","Pre-final, Sample & Lab QA"];
 return <main>
  <PageHero number="04 / CON NGƯỜI" title="Đội ngũ & phòng ban" lead="Mỗi bộ phận là một mắt xích quan trọng trong hành trình tạo nên sản phẩm may mặc chất lượng."/>
  <PageSection>
   <div className="team-departments-heading"><div><span className="section-number">OUR DEPARTMENTS</span><h2>Những con người tạo nên năng lực Thanh Lương.</h2></div><p>Khám phá các bộ phận chuyên môn và hình ảnh hoạt động được giới thiệu trong Company Profile 2026.</p></div>
   <div className="team-department-grid">{departments.map((d,i)=><article className="team-department-card" key={d.name}>
    <div className="team-department-image"><img src={"/images/profile/"+d.image} alt={d.vi}/><span>{String(i+1).padStart(2,"0")}</span></div>
    <div className="team-department-copy"><span>{d.name}</span><h3>{d.vi}</h3><p>{d.detail}</p></div>
   </article>)}</div>
   <div className="qa-panel"><div><ShieldCheck size={28}/><span>QUALITY ASSURANCE / QUALITY CONTROL</span></div><p>Quy trình kiểm soát chất lượng theo các công đoạn trong hồ sơ năng lực.</p><div className="qa-steps">{qa.map((s,i)=><div key={s}><b>{String(i+1).padStart(2,"0")}</b>{s}</div>)}</div></div>
  </PageSection>
 </main>;
}

export function ActivitiesPage() {
 return <main><PageHero number="05 / HOẠT ĐỘNG" title="Nhịp sống nhà máy" lead="Không gian sản xuất, hoạt động đội ngũ và những hình ảnh từ hồ sơ doanh nghiệp."/><PageSection><div className="activity-gallery"><figure className="gallery-large"><img src="/images/profile/page-24.jpg" alt="Khu vực chuyền may"/><figcaption>SEWING DEPARTMENT / PRODUCTION FLOOR</figcaption></figure><figure><img src="/images/profile/page-29.jpg" alt="Khu vực kiểm soát chất lượng"/><figcaption>QUALITY CONTROL</figcaption></figure><figure><img src="/images/profile/page-19.jpg" alt="Kho hàng Thanh Lương"/><figcaption>WAREHOUSE</figcaption></figure><figure><img src="/images/profile/page-40.jpg" alt="Hoạt động đội ngũ"/><figcaption>TEAM / COMMUNITY</figcaption></figure></div><p className="inline-link-row"><a href="https://www.facebook.com/MAYTHANHLUONG/" target="_blank" rel="noreferrer">Theo dõi hoạt động trên Facebook <ArrowUpRight size={15}/></a></p></PageSection></main>;
}

export function CareersPage() {
 return <main><PageHero number="06 / TUYỂN DỤNG" title="Cùng phát triển với Thanh Lương" lead="Thông tin tuyển dụng và cơ hội nghề nghiệp được cập nhật qua kênh tuyển dụng chính thức."/><PageSection><div className="departments-layout"><div><span className="section-number">CAREER OPPORTUNITIES</span><h2>Sẵn sàng tạo nên đường may tiếp theo?</h2><p className="large-copy">Thanh Lương chào đón những ứng viên mong muốn làm việc trong môi trường sản xuất chuyên nghiệp, phối hợp và phát triển cùng tập thể.</p><a className="button button-gold" href="https://www.facebook.com/Tuyendungthanhluong/" target="_blank" rel="noreferrer">Xem tin tuyển dụng <ArrowUpRight size={18}/></a></div><div className="career-note"><div className="career-note-head"><Users size={22}/><span>JOIN OUR TEAM</span></div><h3>Kết nối với bộ phận tuyển dụng.</h3><p>Vui lòng xem tin mới nhất và hướng dẫn ứng tuyển trên trang Facebook tuyển dụng.</p><div className="career-contact"><Mail size={16}/><a href="mailto:hr@thanhluong.vn">hr@thanhluong.vn</a></div></div></div></PageSection></main>;
}

export function ContactPage() {
 return <main><PageHero number="07 / KẾT NỐI" title="Liên hệ với chúng tôi" lead="Kết nối với THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY để trao đổi về hợp tác, sản xuất và cơ hội nghề nghiệp."/><PageSection><div className="contact-layout"><div><span className="section-number">CONTACT</span><h2>Cùng nói về điều bạn cần.</h2><p className="contact-source">Thông tin liên hệ theo hồ sơ doanh nghiệp và kênh Facebook công ty.</p></div><div className="contact-cards"><a href="https://www.google.com/maps/search/?api=1&query=Xuan+Duong+Hamlet+Cao+Duong+Commune+Phu+Tho+Vietnam" target="_blank" rel="noreferrer"><MapPin/><span><small>ĐỊA CHỈ NHÀ MÁY</small><strong>Xuân Dương, xã Cao Dương, tỉnh Phú Thọ</strong></span><ArrowUpRight size={17}/></a><a href="tel:+84852259777"><Phone/><span><small>ĐIỆN THOẠI</small><strong>+84 85 225 9777</strong></span><ArrowUpRight size={17}/></a><a href="mailto:hr@thanhluong.vn"><Mail/><span><small>EMAIL CÔNG TY</small><strong>hr@thanhluong.vn</strong></span><ArrowUpRight size={17}/></a></div></div></PageSection></main>;
}
