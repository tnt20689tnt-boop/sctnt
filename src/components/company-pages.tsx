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
 const slides = ["Hành lang phòng kỹ thuật", "Đội ngũ kỹ thuật làm việc", "Máy in sơ đồ và giác sơ đồ", "Khu vực may mẫu kỹ thuật", "Nhân viên thao tác trên sản phẩm", "Máy in sơ đồ khổ lớn", "Cận cảnh máy in sơ đồ"];
 const [active, setActive] = useState(0);
 const [playing, setPlaying] = useState(true);
 useEffect(() => {
  if (!playing) return;
  const timer = window.setInterval(() => setActive(v => (v + 1) % slides.length), 2000);
  return () => window.clearInterval(timer);
 }, [playing, slides.length]);
 const step = (n: number) => setActive(v => (v + n + slides.length) % slides.length);
 return <main>
  <PageHero number="04 / CON NGƯỜI" title="Đội ngũ & phòng ban" lead="Khám phá từng bộ phận chuyên môn qua hình ảnh thực tế trong Company Profile 2026."/>
  <PageSection>
   <div className="team-departments-heading"><div><span className="section-number">OUR DEPARTMENTS · 01</span><h2>TECHNICAL ROOM</h2></div><p>Hình ảnh thực tế trích từ trang 15–16 của Company Profile 2026.</p></div>
   <section style={{background:"#101b2c",borderRadius:24,overflow:"hidden",color:"#fff",padding:20}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,marginBottom:14}}><span style={{fontSize:12,letterSpacing:2,color:"#d5b77b"}}>TECHNICAL ROOM · THANH LUONG., JSC</span><span style={{fontSize:13,color:"#d8dee8"}}>{String(active+1).padStart(2,"0")} / 07</span></div>
    <div role="img" aria-label={slides[active]} style={{width:"100%",aspectRatio:"16 / 9",backgroundImage:"url(data:image/jpeg;base64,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...)",backgroundSize:"700% 100%",backgroundPosition:`${active*100/6}% center`,backgroundRepeat:"no-repeat",borderRadius:16}}/>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",padding:"16px 2px 4px"}}><div><div style={{fontSize:18,fontWeight:700}}>{slides[active]}</div><div style={{fontSize:12,color:"#b8c3d3",marginTop:4}}>Ảnh {active+1} · Tự động chuyển sau 2 giây</div></div><div style={{display:"flex",gap:8}}><button type="button" aria-label="Ảnh trước" onClick={()=>step(-1)} style={{border:"1px solid #64748b",background:"transparent",color:"white",borderRadius:999,width:42,height:42,cursor:"pointer"}}><ChevronLeft size={19}/></button><button type="button" onClick={()=>setPlaying(v=>!v)} style={{border:"1px solid #64748b",background:"#d5b77b",color:"#101b2c",borderRadius:999,width:42,height:42,cursor:"pointer"}}>{playing?<Pause size={18}/>:<Play size={18}/>}</button><button type="button" aria-label="Ảnh tiếp theo" onClick={()=>step(1)} style={{border:"1px solid #64748b",background:"transparent",color:"white",borderRadius:999,width:42,height:42,cursor:"pointer"}}><ChevronRight size={19}/></button></div></div>
    <div style={{display:"flex",gap:7,marginTop:12}}>{slides.map((s,i)=><button key={s} type="button" aria-label={`Chọn ảnh ${i+1}`} onClick={()=>setActive(i)} style={{height:5,flex:1,border:0,borderRadius:8,background:i===active?"#d5b77b":"#46556b",cursor:"pointer"}}/>)}</div>
   </section>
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
