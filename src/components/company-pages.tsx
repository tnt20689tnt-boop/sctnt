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
 const strip = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDADUlKC8oITUvKy88OTU/UIVXUElJUKN1e2GFwarLyL6qurfV8P//1eL/5re6////////////zv//////////////2wBDATk8PFBGUJ1XV53/3Lrc////////////////////////////////////////////////////////////////////wAARCABGAxADASIAAhEBAxEB/8QAGQAAAwEBAQAAAAAAAAAAAAAAAAIDAQQF/8QAMxAAAgIBAgQEBQQCAgMBAAAAAQIAEQMSIQQxQVETImFxFDJSgZEjQlOhM7FDciRiwdH/xAAYAQEBAQEBAAAAAAAAAAAAAAAAAQIDBP/EABsRAQEBAAMBAQAAAAAAAAAAAAABEQIhMRJB/9oADAMBAAIRAxEAPwDq36yfEFvAcWaqMrb77f3MzEHC4voZWQSYDI31GpgNop9BC9jAHNjnIaq2uMxNWJHITz9YWOgZ30/OZMG3UesmpOkGjvGx3rTY/MJFdeXbCSOYE5DmyZDpLE+5nVnP6D+047IYADauUqN0+UknkLlEXSgZGI29LiMxGI7dJuMsEA5D2gWbzLu7k+tSel1HzV7GMW7kmLqAGw3hDh9X7CPeYHUkV1M0sBtOVjpcVuQbkadGf/LXpJkDrA5RkzXy2qa3MwKYVqp0gbTj8ZUYXZrsJf4hPCLq49L7wLcq9TELeY7SWLK7kFyptttPICo4P6hlG2QarfnGs6gALveZzeap/V+0g0g6hYqaPmE1gSRRr7TApBsm/tKGhCEgXVRqPJHnKCRSN8xM0TMg2P2MQfP9pUWEYTJsDYQhAyFTYhJswHqZUWzQ3m3A2oVAcpsDhK0aMbw1IvWL9oETBfYQhdPmoQFcmBB7iUBOodr7Q6bi67mS3FGNFOQU189uRhkCAfKQfe4BqYUoHrBlvrEuliJi8jtLeHvMKUeUoUPt5to4aSI57bS6oNI9oG6zVajM5xgscLAmo35Eynl/jP5jhZtCBxGiIpoVKNi0Y1IJMmd4D69+UoGuRlFMBm5bSOvuLlTynM2Ya9IFjvA6lb9MEbQT5jMWvDG9bQwuHJI6bQKxMiBtzzqo4gQGGxkV5fEYzjbfl0k50ca1lR2nNe+0pTX1jfuuJ0qBMI9SP1f2/wDkURv+Su6wOYbxwJiih9o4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";
 return <main>
  <PageHero number="04 / CON NGƯỜI" title="Đội ngũ & phòng ban" lead="Khám phá từng bộ phận chuyên môn qua hình ảnh thực tế trong Company Profile 2026."/>
  <PageSection>
   <div className="team-departments-heading"><div><span className="section-number">OUR DEPARTMENTS · 01</span><h2>TECHNICAL ROOM</h2></div><p>7 hình ảnh thực tế trích từ trang 15–16 của Company Profile 2026.</p></div>
   <section style={{background:"#101b2c",borderRadius:24,overflow:"hidden",color:"#fff",padding:20}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,marginBottom:14}}><span style={{fontSize:12,letterSpacing:2,color:"#d5b77b"}}>TECHNICAL ROOM · THANH LUONG., JSC</span><span style={{fontSize:13,color:"#d8dee8"}}>{String(active+1).padStart(2,"0")} / 07</span></div>
    <div role="img" aria-label={slides[active]} style={{width:"100%",aspectRatio:"16 / 9",backgroundImage:"url("+strip+")",backgroundSize:"700% 100%",backgroundPosition:(active*100/6)+"% center",backgroundRepeat:"no-repeat",borderRadius:16}}/>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",padding:"16px 2px 4px"}}><div><div style={{fontSize:18,fontWeight:700}}>{slides[active]}</div><div style={{fontSize:12,color:"#b8c3d3",marginTop:4}}>Ảnh {active+1} · Tự động chuyển sau 2 giây</div></div><div style={{display:"flex",gap:8}}><button type="button" aria-label="Ảnh trước" onClick={()=>step(-1)} style={{border:"1px solid #64748b",background:"transparent",color:"white",borderRadius:999,width:42,height:42,cursor:"pointer"}}><ChevronLeft size={19}/></button><button type="button" onClick={()=>setPlaying(v=>!v)} style={{border:"1px solid #64748b",background:"#d5b77b",color:"#101b2c",borderRadius:999,width:42,height:42,cursor:"pointer"}}>{playing?<Pause size={18}/>:<Play size={18}/>}</button><button type="button" aria-label="Ảnh tiếp theo" onClick={()=>step(1)} style={{border:"1px solid #64748b",background:"transparent",color:"white",borderRadius:999,width:42,height:42,cursor:"pointer"}}><ChevronRight size={19}/></button></div></div>
    <div style={{display:"flex",gap:7,marginTop:12}}>{slides.map((s,i)=><button key={s} type="button" aria-label={"Chọn ảnh "+(i+1)} onClick={()=>setActive(i)} style={{height:5,flex:1,border:0,borderRadius:8,background:i===active?"#d5b77b":"#46556b",cursor:"pointer"}}/>)}</div>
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
