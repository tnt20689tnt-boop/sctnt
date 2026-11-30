import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Play, Check, ShieldCheck, Clock3, Cloud, HardDrive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Features, Process, Pricing, FAQ, TrialCTA } from "@/components/public-sections";
import { pageHead } from "@/lib/metadata";
import hero from "@/assets/cloud-infrastructure.jpg";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Sao lưu tự động, bảo vệ dữ liệu",
      "SafeCloudTNT — An toàn dữ liệu – Sao lưu tự động – An tâm mọi lúc. Khám phá nền tảng sao lưu trực tuyến với dữ liệu demo.",
    ),
  component: Index,
});
function Index() {
  return (
    <main>
      <section className="hero">
        <img
          src={hero}
          width={1920}
          height={1024}
          className="hero-image"
          alt="Hạ tầng lưu trữ dữ liệu với biểu tượng khiên bảo vệ"
          fetchPriority="high"
        />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">Nền tảng quản lý sao lưu · Bản demo</div>
            <h1>
              SafeCloudTNT
              <br />
              Chủ động quản lý.
              <br />
              <span>An tâm dữ liệu.</span>
            </h1>
            <p className="hero-description">
              Khám phá giao diện quản lý sao lưu dữ liệu dành cho cá nhân và doanh nghiệp.
              <br />
              Trải nghiệm bảng điều khiển, theo dõi thiết bị và lịch sử bằng dữ liệu minh họa.
            </p>
            <div className="hero-actions">
              <Button variant="hero" size="lg" asChild>
                <Link to="/register">
                  Khám phá bản demo <ArrowRight />
                </Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/how-it-works">
                  <Play /> Xem cách hoạt động
                </Link>
              </Button>
            </div>
            <div className="hero-note">
              <span>
                <Check /> Không cần thanh toán
              </span>
              <span>
                <Check /> Không cần nhập thông tin cá nhân
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="assurance">
        <div className="container assurance-inner">
          {[
            { icon: ShieldCheck, title: "Bảo vệ đa lớp", sub: "An toàn trong từng bước" },
            { icon: Clock3, title: "Sao lưu tự động", sub: "Chủ động theo lịch của bạn" },
            { icon: Cloud, title: "Truy cập linh hoạt", sub: "Quản lý từ một nơi" },
            { icon: HardDrive, title: "Khôi phục dễ dàng", sub: "Sẵn sàng khi bạn cần" },
          ].map((a) => (
            <div className="assurance-item" key={a.title}>
              <a.icon />
              <div>
                <strong>{a.title}</strong>
                <span>{a.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Features preview />
      <Process />
      <Pricing />
      <FAQ />
      <TrialCTA />
    </main>
  );
}
