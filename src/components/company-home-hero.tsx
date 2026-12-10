import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

// Ảnh gốc nằm trong public/images/home để chạy được cả khi tự triển khai (Ubuntu/Nitro).
const overview = { url: "/images/home/production-overview.jpg" };
const space = { url: "/images/home/factory-space.jpg" };
const sewing = { url: "/images/home/sewing-lines.jpg" };
const finishing = { url: "/images/home/finishing.jpg" };
const team = { url: "/images/home/factory-team.jpg" };
const solar = { url: "/images/home/solar-project.jpg" };

export const factoryPhotos = [
  { asset: overview, title: "Toàn cảnh nhà máy", detail: "Không gian sản xuất Thanh Lương" },
  { asset: sewing, title: "Chuyền may Thanh Lương", detail: "Con người & năng lực sản xuất" },
  { asset: finishing, title: "Hoàn thiện sản phẩm", detail: "Chăm chút từng công đoạn" },
  { asset: space, title: "Không gian nhà xưởng", detail: "Quy mô sản xuất tập trung" },
  { asset: team, title: "Tập thể May Thanh Lương", detail: "Gắn kết cùng phát triển" },
  { asset: solar, title: "Dự án điện mặt trời", detail: "Lễ khởi công · Tháng 6/2026" },
];

export function CompanyHomeHero() {
  const [viewportRef, carousel] = useEmblaCarousel({ loop: true, duration: 45 });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!carousel) return;
    const update = () => setSelected(carousel.selectedScrollSnap());
    update();
    carousel.on("select", update);
    return () => { carousel.off("select", update); };
  }, [carousel]);

  useEffect(() => {
    if (!carousel || paused || hovered || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) carousel.scrollNext();
    }, 4000);
    return () => window.clearInterval(timer);
  }, [carousel, paused, hovered, reducedMotion, selected]);

  return (
    <section className="company-home-hero">
      <img className="company-home-backdrop" src={overview.url} alt="" fetchPriority="high" />
      <div className="container company-home-layout">
        <div className="company-home-copy">
          <p className="company-home-eyebrow">GARMENT SOLUTIONS · PHÚ THỌ, VIỆT NAM</p>
          <h1>May Thanh Lương<span>Chất lượng trong từng đường may.</span></h1>
          <p className="company-home-lede">Nhà sản xuất may mặc Việt Nam chuyên knitwear, activewear và outdoor. Từ phát triển mẫu đến thành phẩm, chúng tôi cùng đối tác tạo nên giá trị bền lâu.</p>
          <div className="company-home-actions">
            <Button asChild className="company-home-cta"><Link to="/nang-luc">Khám phá năng lực <ArrowUpRight /></Link></Button>
            <Button asChild variant="ghost" className="company-home-contact"><Link to="/lien-he">Kết nối hợp tác <ArrowRight /></Link></Button>
          </div>
          <div className="company-home-facts">
            <div><strong>650</strong><span>Nhân sự</span></div>
            <div><strong>15</strong><span>Chuyền may</span></div>
            <div><strong>21.000 m²</strong><span>Tổng diện tích</span></div>
          </div>
        </div>
        <div className="factory-carousel" role="region" aria-label="Hình ảnh May Thanh Lương" aria-roledescription="carousel" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setHovered(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false); }}>
          <div className="factory-carousel-heading"><span>THANH LUONG / INSIDE THE FACTORY</span><span key={selected}>{String(selected + 1).padStart(2, "0")} / 06</span></div>
          <div className="factory-carousel-viewport" ref={viewportRef}>
            <div className="factory-carousel-track">
              {factoryPhotos.map((photo, index) => (
                <figure className="factory-carousel-slide" key={photo.asset.asset_id} aria-hidden={index !== selected}>
                  <img src={photo.asset.url} alt={photo.title} loading={index === 0 ? "eager" : "lazy"} />
                  <figcaption><strong>{photo.title}</strong><span>{photo.detail}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="factory-carousel-footer">
            <div className="factory-carousel-dots">
              {factoryPhotos.map((photo, index) => <Button key={photo.asset.asset_id} variant="ghost" size="icon" className={`factory-dot ${selected === index ? "is-selected" : ""}`} title={photo.title} aria-label={`Ảnh ${index + 1}: ${photo.title}`} aria-pressed={selected === index} onClick={() => carousel?.scrollTo(index)}><span /></Button>)}
            </div>
            <div className="factory-carousel-controls">
              <Button variant="ghost" size="icon" title="Ảnh trước" aria-label="Ảnh trước" onClick={() => carousel?.scrollPrev()}><ArrowLeft /></Button>
              <Button variant="ghost" size="icon" title={paused || reducedMotion ? "Chạy tự động" : "Tạm dừng"} aria-label={paused || reducedMotion ? "Chạy tự động" : "Tạm dừng"} aria-pressed={paused || reducedMotion} onClick={() => { setPaused(!(paused || reducedMotion)); setReducedMotion(false); }}>{paused || reducedMotion ? <Play /> : <Pause />}</Button>
              <Button variant="ghost" size="icon" title="Ảnh tiếp theo" aria-label="Ảnh tiếp theo" onClick={() => carousel?.scrollNext()}><ArrowRight /></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}