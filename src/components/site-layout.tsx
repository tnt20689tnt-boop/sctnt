import { useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, Menu, X, ShieldCheck, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "@/components/brand";
export function SiteLayout({ children }: { children: ReactNode }) {
  const path = useLocation({ select: (l) => l.pathname });
  const [open, setOpen] = useState(false);
  if (path.startsWith("/dashboard") || path.startsWith("/admin")) return <>{children}</>;
  return (
    <>
      <div className="demo-topline">
        <div className="container demo-topline-inner">
          <span>
            <FlaskConical size={14} /> BẢN TRẢI NGHIỆM SAFECloudTNT
          </span>
          <span>Chỉ sử dụng dữ liệu minh họa · Chưa nhận dữ liệu thật</span>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav className={`nav ${open ? "mobile-open" : ""}`} aria-label="Điều hướng chính">
            <Link
              to="/"
              activeProps={{ className: "active" }}
              activeOptions={{ exact: true }}
              onClick={() => setOpen(false)}
            >
              Trang chủ
            </Link>
            <Link
              to="/features"
              activeProps={{ className: "active" }}
              onClick={() => setOpen(false)}
            >
              Tính năng
            </Link>
            <Link
              to="/how-it-works"
              activeProps={{ className: "active" }}
              onClick={() => setOpen(false)}
            >
              Cách hoạt động
            </Link>
            <Link
              to="/pricing"
              activeProps={{ className: "active" }}
              onClick={() => setOpen(false)}
            >
              Bảng giá
            </Link>
            <Link to="/faq" activeProps={{ className: "active" }} onClick={() => setOpen(false)}>
              Hỗ trợ
            </Link>
          </nav>
          <div className="header-actions">
            <Button variant="ghost" asChild className="login-link">
              <Link to="/login">Đăng nhập</Link>
            </Button>
            <Button asChild className="trial-button">
              <Link to="/register">
                Khám phá demo <ArrowRight />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu"
              aria-label={open ? "Đóng menu" : "Mở menu"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
      {children}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <Brand />
              <p>An toàn dữ liệu – Sao lưu tự động – An tâm mọi lúc.</p>
              <span className="sample-label">
                <ShieldCheck size={13} /> Bản demo · Không nhận dữ liệu thật
              </span>
            </div>
            <div className="footer-links">
              <div>
                <strong>Sản phẩm</strong>
                <Link to="/features">Tính năng</Link>
                <Link to="/pricing">Gói dịch vụ</Link>
                <Link to="/how-it-works">Cách hoạt động</Link>
              </div>
              <div>
                <strong>Khám phá</strong>
                <Link to="/faq">Câu hỏi thường gặp</Link>
                <Link to="/login">Khu vực khách hàng</Link>
                <Link to="/register">Trải nghiệm miễn phí</Link>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 SafeCloudTNT. Bảo vệ những điều quan trọng.</span>
            <span>Phiên bản giới thiệu · Chưa kích hoạt sao lưu hoặc khôi phục dữ liệu thật</span>
          </div>
        </div>
      </footer>
    </>
  );
}
