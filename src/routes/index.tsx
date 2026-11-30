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
            <div className="eyebrow">Giải pháp sao lưu & bảo vệ dữ liệu</div>
            <h1>
              SafeCloudTNT
              <br />
              Giữ dữ liệu an toàn.
              <br />
              <span>Giữ bạn an tâm.</span>
            </h1>
            <p className="hero-description">
              An toàn dữ liệu – Sao lưu tự động – An tâm mọi lúc.
              <br />
              Một nơi để quản lý, sao lưu và bảo vệ những dữ liệu quan trọng nhất của bạn.
            </p>
            <div className="hero-actions">
              <Button variant="hero" size="lg" asChild>
                <Link to="/register">
                  Dùng thử miễn phí <ArrowRight />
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
                <Check /> Không cần thẻ thanh toán
              </span>
              <span>
                <Check /> Trải nghiệm bằng dữ liệu mẫu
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
