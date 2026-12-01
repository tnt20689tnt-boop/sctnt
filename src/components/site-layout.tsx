import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";

const navItems = [
  ["Giới thiệu", "/gioi-thieu"],
  ["Năng lực", "/nang-luc"],
  ["Sản phẩm", "/san-pham"],
  ["Đội ngũ", "/doi-ngu"],
  ["Hoạt động", "/hoat-dong"],
  ["Tuyển dụng", "/tuyen-dung"],
  ["Liên hệ", "/lien-he"],
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<"vi" | "en">(() => {
    if (typeof window === "undefined") return "vi";
    return window.localStorage.getItem("tlg-language") === "en" ? "en" : "vi";
  });

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("tlg-language", language);
  }, [language]);

  return (
    <>
      <div className="language-bar" aria-label="Chọn ngôn ngữ">
        <div className="container language-bar-inner">
          <div className="language-switch" role="group" aria-label="Language selection">
            <button type="button" className={language === "vi" ? "active" : ""} aria-pressed={language === "vi"} onClick={() => setLanguage("vi")}><span aria-hidden="true">🇻🇳</span> Tiếng Việt</button>
            <span className="language-divider" aria-hidden="true">|</span>
            <button type="button" className={language === "en" ? "active" : ""} aria-pressed={language === "en"} onClick={() => setLanguage("en")}><span aria-hidden="true">🇺🇸</span> English</button>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="/" onClick={() => setOpen(false)}>
            <img
              className="brand-logo"
              src="/images/brand/tlg-garment-solutions.jpg"
              alt="TLG Garment Solutions"
            />
            <span>
              <strong>THANH LUONG., JSC</strong>
              <small>GARMENT SOLUTION</small>
            </span>
          </a>
          <button
            className="mobile-menu"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav
            id="primary-navigation"
            className={`nav ${open ? "mobile-open" : ""}`}
            aria-label="Điều hướng chính"
          >
            {navItems.map(([label, path]) => (
              <a key={path} href={path} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a className="nav-cta" href="/tuyen-dung">
              Tuyển dụng <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>
      {children}
      <footer className="footer" id="contact">
        <div className="container footer-grid">
          <div>
            <a className="brand footer-brand" href="/">
              <img
                className="brand-logo"
                src="/images/brand/tlg-garment-solutions.jpg"
                alt="TLG Garment Solutions"
              />
              <span>
                <strong>THANH LUONG., JSC</strong>
                <small>GARMENT SOLUTION</small>
              </span>
            </a>
            <p className="footer-copy">
              THANH LUONG., JSC · Nhà máy sản xuất hàng may mặc tại Phú Thọ.
            </p>
          </div>
          <div className="footer-contact">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Xuan+Duong+Hamlet+Cao+Duong+Commune+Phu+Tho+Vietnam"
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={16} /> Xuân Dương, Cao Dương, Phú Thọ
            </a>
            <a href="tel:+84852259777">
              <Phone size={16} /> +84 85 225 9777
            </a>
            <a href="mailto:hr@thanhluong.vn">
              <Mail size={16} /> hr@thanhluong.vn
            </a>
          </div>
          <div className="footer-links">
            <a href="https://www.facebook.com/MAYTHANHLUONG/" target="_blank" rel="noreferrer">
              Facebook công ty <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.facebook.com/Tuyendungthanhluong/"
              target="_blank"
              rel="noreferrer"
            >
              Facebook tuyển dụng <ArrowUpRight size={14} />
            </a>
            <a href="https://thanhluong.vn" target="_blank" rel="noreferrer">
              thanhluong.vn <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY</span>
          <span>Thông tin profile được cung cấp bởi doanh nghiệp.</span>
        </div>
      </footer>
    </>
  );
}
