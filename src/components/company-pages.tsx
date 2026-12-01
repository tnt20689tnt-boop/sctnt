import { ArrowUpRight, ShieldCheck, Users, Mail, Phone, MapPin } from "lucide-react";
import type { ReactNode } from "react";

function PageHero({ number, title, lead }: { number: string; title: string; lead: string }) {
  return (
    <section className="page-heading">
      <div className="container">
        <span className="overline">THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY · {number}</span>
        <h1>{title}</h1>
        <p>{lead}</p>
      </div>
    </section>
  );
}

function PageSection({ children }: { children: ReactNode }) {
  return <section className="section"><div className="container">{children}</div></section>;
}

export function AboutPage() {
  return <main><PageHero number="01 / GIỚI THIỆU" title="Một tập thể trẻ. Một chuẩn mực chung." lead="Tìm hiểu về THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY, định hướng hoạt động và hành trình phát triển của nhà máy." />
    <PageSection><div className="departments-layout"><div><span className="section-number">VỀ CHÚNG TÔI</span><h2>May nên những giá trị bền lâu.</h2><p className="large-copy">THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY được thành lập ngày 02/01/2021, hoạt động trong lĩnh vực sản xuất hàng may mặc. Nhà máy đặt tại Xuân Dương, xã Cao Dương, tỉnh Phú Thọ.</p><p>Với đội ngũ nhân sự và các bộ phận chuyên môn phối hợp xuyên suốt, công ty hướng đến quy trình sản xuất kỷ luật, chất lượng ổn định và hợp tác dài hạn.</p></div><img className="about-feature-image" src="/images/profile/page-14.jpg" alt="Nhà máy THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY" /></div>
    <div className="metric-grid"><div><strong>2021</strong><span>Năm thành lập</span></div><div><strong>650</strong><span>Nhân sự theo profile 2026</span></div><div><strong>15</strong><span>Chuyền may</span></div><div><strong>21.000 m²</strong><span>Tổng diện tích</span></div></div></PageSection></main>;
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
 const departments = ["Costing","Materials Sourcing","Merchandising","Import-Export","Technical","Production Supervisor","QA / QC","Compliance & Admin","Accounting","Canteen, Doctor & Security"];
 const qa = ["Fabric & ACC Inspection","Cutting Panel QC","Printing / Embroidery QC","Inline & Endline QC","Packing & Finishing QC","Pre-final, Sample & Lab QA"];
 return <main><PageHero number="04 / CON NGƯỜI" title="Đội ngũ & phòng ban" lead="Các bộ phận chuyên môn phối hợp trong toàn bộ chuỗi vận hành sản xuất."/><PageSection><div className="departments-layout"><div className="department-intro"><Users size={32}/><h3>Mỗi vị trí tạo nên một đường may hoàn chỉnh.</h3><p>Từ sourcing, kỹ thuật và sản xuất đến compliance, hành chính và chất lượng — các bộ phận phối hợp trong một chuỗi vận hành thống nhất.</p></div><div className="department-list">{departments.map((d,i)=><div key={d}><span>{String(i+1).padStart(2,"0")}</span>{d}</div>)}</div></div><div className="qa-panel"><div><ShieldCheck size={28}/><span>QA / QC FLOW</span></div><p>Kiểm soát xuyên suốt từ nguyên phụ liệu đến thành phẩm</p><div className="qa-steps">{qa.map((s,i)=><div key={s}><b>{String(i+1).padStart(2,"0")}</b>{s}</div>)}</div></div></PageSection></main>;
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
