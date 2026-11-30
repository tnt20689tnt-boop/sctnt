import { Link } from "@tanstack/react-router";
import {
  CloudUpload,
  LockKeyhole,
  History,
  RefreshCw,
  MonitorSmartphone,
  SlidersHorizontal,
  ArrowRight,
  Check,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { plans } from "@/lib/demo";
const features = [
  {
    icon: CloudUpload,
    title: "Sao lưu tự động",
    text: "Lên lịch sao lưu theo nhu cầu, để dữ liệu quan trọng luôn có một bản dự phòng.",
  },
  {
    icon: LockKeyhole,
    title: "Bảo vệ dữ liệu đa lớp",
    text: "Kiến trúc hướng đến mã hóa dữ liệu và kiểm soát truy cập trong từng bước sao lưu.",
  },
  {
    icon: History,
    title: "Lưu nhiều phiên bản",
    text: "Theo dõi các phiên bản thay đổi và tìm lại đúng bản dữ liệu bạn cần.",
  },
  {
    icon: RefreshCw,
    title: "Khôi phục linh hoạt",
    text: "Tìm kiếm bản sao lưu, xem thông tin và chuẩn bị khôi phục chỉ trong một nơi.",
  },
  {
    icon: MonitorSmartphone,
    title: "Quản lý nhiều thiết bị",
    text: "Tổng quan dữ liệu từ máy tính cá nhân, thiết bị văn phòng và nhóm làm việc.",
  },
  {
    icon: SlidersHorizontal,
    title: "Chủ động kiểm soát",
    text: "Theo dõi dung lượng, lịch sử hoạt động và thiết lập lịch sao lưu phù hợp.",
  },
];
export function Features({ preview = false }: { preview?: boolean }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <div>
            <span className="overline">Bảo vệ từ những điều nhỏ nhất</span>
            <h2>Mọi dữ liệu. Một nơi an toàn.</h2>
            <p className="section-intro">
              Giải pháp sao lưu được thiết kế để đơn giản hơn, chủ động hơn và luôn trong tầm kiểm
              soát.
            </p>
          </div>
          {preview && (
            <Button variant="link" asChild>
              <Link to="/features">
                Khám phá tính năng <ArrowRight />
              </Link>
            </Button>
          )}
        </div>
        <div className="feature-grid">
          {features.map((f) => (
            <article className="feature-card" key={f.title}>
              <div className="feature-icon">
                <f.icon />
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Process() {
  return (
    <section className="section soft">
      <div className="container">
        <span className="overline">Đơn giản trong từng bước</span>
        <h2>An tâm bắt đầu từ 3 bước.</h2>
        <p className="section-intro">
          Quy trình dự kiến cho hệ thống sao lưu trong giai đoạn tiếp theo.
        </p>
        <div className="steps">
          {[
            {
              title: "Thiết lập tài khoản",
              text: "Chọn gói dung lượng phù hợp và quản lý thiết bị cần bảo vệ.",
            },
            {
              title: "Chọn dữ liệu & lịch sao lưu",
              text: "Xác định thư mục quan trọng và thời điểm sao lưu phù hợp với bạn.",
            },
            {
              title: "Theo dõi & khôi phục",
              text: "Kiểm tra tình trạng bản sao lưu và truy cập phiên bản dữ liệu khi cần.",
            },
          ].map((s, i) => (
            <div key={s.title}>
              <div className="step-number">0{i + 1} /</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Pricing() {
  return (
    <section className="section soft">
      <div className="container">
        <div className="section-title">
          <div>
            <span className="overline">Dung lượng phù hợp với bạn</span>
            <h2>Một lựa chọn nhỏ. Sự an tâm lớn.</h2>
            <p className="section-intro">
              Ba gói dịch vụ minh họa cho nhu cầu cá nhân đến doanh nghiệp.
            </p>
          </div>
          <span className="sample-label">Giá mẫu · Chưa mở bán</span>
        </div>
        <div className="pricing-grid">
          {plans.map((p, i) => (
            <article className={`price-card ${i === 1 ? "featured" : ""}`} key={p.name}>
              {i === 1 && <span className="recommended">Gói đề xuất</span>}
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="price-value">
                {p.price}đ <small>/ tháng</small>
              </div>
              <p>{p.storage} dung lượng lưu trữ mẫu</p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
              <Button className="w-full" variant={i === 1 ? "default" : "outline"} asChild>
                <Link to="/register">
                  Trải nghiệm gói mẫu <ArrowRight />
                </Link>
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function FAQ() {
  return (
    <section className="section">
      <div className="container">
        <div className="text-center">
          <span className="overline">Chúng tôi ở đây để giúp bạn</span>
          <h2>Bạn hỏi, SafeCloudTNT trả lời.</h2>
        </div>
        <div className="faq-list">
          {[
            {
              q: "SafeCloudTNT hiện có sao lưu dữ liệu thật không?",
              a: "Chưa. Đây là phiên bản giao diện chạy thử, sử dụng dữ liệu mẫu. Không có dữ liệu khách hàng được tải lên, nhận hoặc lưu trữ.",
            },
            {
              q: "Tôi có thể dùng thử mà không cần thanh toán không?",
              a: "Có. Bạn có thể khám phá khu vực khách hàng và quản trị bằng tài khoản demo, không nhập thẻ hay thực hiện thanh toán.",
            },
            {
              q: "Dữ liệu sẽ được bảo vệ như thế nào?",
              a: "Kiến trúc dự kiến hướng tới mã hóa, kiểm soát truy cập và quản lý nhiều phiên bản. Các tính năng bảo vệ thật sẽ được triển khai và kiểm chứng ở giai đoạn sau.",
            },
            {
              q: "Có thể thay đổi gói dung lượng không?",
              a: "Trong bản demo, bạn có thể xem ba gói mẫu. Việc đăng ký, nâng cấp và thanh toán dịch vụ thật chưa được kích hoạt.",
            },
            {
              q: "Hệ thống đã kết nối với máy chủ Dell R630 chưa?",
              a: "Chưa. Bản chạy thử không kết nối Dell R630, không mở cổng Internet và không thay đổi cấu hình mạng.",
            },
          ].map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function TrialCTA() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>Dữ liệu quan trọng. An tâm mỗi ngày.</h2>
          <p>Khám phá trải nghiệm SafeCloudTNT với tài khoản và dữ liệu mẫu.</p>
        </div>
        <Button variant="hero" size="lg" asChild>
          <Link to="/register">
            Bắt đầu trải nghiệm <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function DemoNotice() {
  return (
    <div className="demo-notice">
      <ShieldCheck />
      <span>
        <strong>Chế độ trải nghiệm.</strong> Chỉ dùng dữ liệu mẫu; không tải lên, lưu dữ liệu thật
        hoặc thanh toán.
      </span>
    </div>
  );
}
