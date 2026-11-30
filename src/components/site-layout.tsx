import { useState, type ReactNode } from "react";
import { Menu, X, ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";

const navItems = [
  ["Giới thiệu", "about"],
  ["Sản phẩm", "products"],
  ["Phòng ban", "departments"],
  ["Hoạt động", "activities"],
  ["Tuyển dụng", "careers"],
  ["Liên hệ", "contact"],
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" onClick={() => setOpen(false)}>
            <span className="brand-mark" aria-hidden="true">
              TL
            </span>
            <span>
              <strong>MAY THANH LƯƠNG</strong>
              <small>GARMENT SOLUTION</small>
            </span>
          </a>
          <button
            className="mobile-menu"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav className={`nav ${open ? "mobile-open" : ""}`} aria-label="Điều hướng chính">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a
              className="nav-cta"
              href="https://www.facebook.com/Tuyendungthanhluong/"
              target="_blank"
              rel="noreferrer"
            >
              Xem tin tuyển dụng <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>
      {children}
      <footer className="footer" id="contact">
        <div className="container footer-grid">
          <div>
            <a className="brand footer-brand" href="#top">
              <span className="brand-mark" aria-hidden="true">
                TL
              </span>
              <span>
                <strong>MAY THANH LƯƠNG</strong>
                <small>GARMENT SOLUTION</small>
              </span>
            </a>
            <p className="footer-copy">Nhà máy sản xuất hàng may mặc xuất khẩu Thanh Lương.</p>
          </div>
          <div className="footer-contact">
            <a
              href="https://www.google.com/maps/search/?api=1&query=JMMG%2BRF%20L%C6%B0%C6%A1ng%20S%C6%A1n%20H%C3%B2a%20B%C3%ACnh"
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={16} /> JMMG+RF Lương Sơn, Hòa Bình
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
          <span>© 2026 May Thanh Lương</span>
          <span>Thông tin website được cập nhật theo các kênh công khai chính thức.</span>
        </div>
      </footer>
    </>
  );
}
