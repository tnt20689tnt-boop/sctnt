import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Factory,
  Mail,
  MapPin,
  Phone,
  Shirt,
  Users,
  Waves,
} from "lucide-react";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "May Thanh Lương | Garment Solution",
      "Nhà máy sản xuất hàng may mặc xuất khẩu Thanh Lương tại Lương Sơn, Hòa Bình.",
    ),
  component: Home,
});

const verifiedFacts = [
  "Sản xuất hàng may mặc xuất khẩu",
  "Hoạt động từ tháng 01/2021",
  "Lương Sơn, Hòa Bình",
];

function Home() {
  return (
    <main id="top">
      <section className="hero-section">
        <div className="hero-pattern" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> GARMENT SOLUTION · HÒA BÌNH
            </p>
            <h1>
              May nên những
              <br />
              <em>giá trị bền lâu.</em>
            </h1>
            <p className="hero-lede">
              May Thanh Lương là nhà máy sản xuất hàng may mặc xuất khẩu, mang tinh thần trẻ, quy
              trình kỷ luật và niềm tự hào của người thợ may Việt Nam.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href="#about">
                Khám phá Thanh Lương <ArrowDownRight size={18} />
              </a>
              <a className="button button-ghost" href="#careers">
                Cơ hội nghề nghiệp <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="hero-facts">
              {verifiedFacts.map((fact) => (
                <span key={fact}>
                  <Check size={15} /> {fact}
                </span>
              ))}
            </div>
          </div>
          <div className="hero-card-stack" aria-label="Thông tin nổi bật">
            <div className="hero-card hero-card-main">
              <div className="card-kicker">MAY THANH LƯƠNG</div>
              <div className="card-monogram">
                TL<span>G</span>
              </div>
              <div className="card-rule" />
              <p>Con người tạo nên chất lượng. Chất lượng tạo nên niềm tin.</p>
            </div>
            <div className="hero-card hero-card-note">
              <Factory size={20} />
              <span>
                <strong>Nhà máy may mặc xuất khẩu</strong>
                <small>Thông tin được xác minh từ kênh công khai</small>
              </span>
            </div>
            <div className="hero-stamp">
              EST.
              <br />
              <b>2021</b>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#about">
          Cuộn để khám phá <ArrowDownRight size={17} />
        </a>
      </section>

      <section className="intro-strip" id="about">
        <div className="container intro-grid">
          <div className="section-label">
            <span>01</span>
            <i /> Giới thiệu
          </div>
          <div>
            <h2>
              Một tập thể trẻ.
              <br />
              <span>Một chuẩn mực chung.</span>
            </h2>
            <p className="large-copy">
              Theo thông tin công khai trên trang tuyển dụng, Thanh Lương bắt đầu hoạt động vào
              tháng 01 năm 2021. Từ đó, nhà máy theo đuổi một cách làm rõ ràng: tôn trọng con người,
              nhất quán trong công việc và cùng nhau tạo ra sản phẩm đạt chuẩn.
            </p>
            <div className="inline-link-row">
              <a href="https://www.facebook.com/MAYTHANHLUONG/" target="_blank" rel="noreferrer">
                Theo dõi Facebook công ty <ArrowUpRight size={15} />
              </a>
              <a
                href="https://www.facebook.com/Tuyendungthanhluong/"
                target="_blank"
                rel="noreferrer"
              >
                Xem kênh tuyển dụng <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark" id="products">
        <div className="container">
          <div className="section-heading light-heading">
            <div>
              <span className="section-number">02 / Năng lực</span>
              <h2>Sản phẩm &amp; năng lực</h2>
            </div>
            <p>Chúng tôi chỉ công bố những thông tin đã được xác minh.</p>
          </div>
          <div className="capability-grid">
            <article className="capability-feature">
              <div className="capability-icon">
                <Shirt />
              </div>
              <span className="card-index">A01</span>
              <h3>
                Hàng may mặc
                <br />
                xuất khẩu
              </h3>
              <p>Lĩnh vực hoạt động được giới thiệu công khai của May Thanh Lương.</p>
              <a href="https://www.facebook.com/MAYTHANHLUONG/" target="_blank" rel="noreferrer">
                Xem cập nhật công ty <ArrowUpRight size={15} />
              </a>
            </article>
            <article className="capability-muted">
              <span className="card-index">A02</span>
              <h3>Danh mục sản phẩm</h3>
              <p>
                Thông tin chi tiết về dòng sản phẩm, tiêu chuẩn kỹ thuật và năng lực đơn hàng đang
                được cập nhật. Vui lòng liên hệ để nhận thông tin chính thức.
              </p>
              <span className="status-pill">Đang cập nhật</span>
            </article>
            <article className="capability-muted">
              <span className="card-index">A03</span>
              <h3>Đối tác &amp; đơn hàng</h3>
              <p>
                Vui lòng liên hệ trực tiếp với May Thanh Lương cho các yêu cầu hợp tác và thông tin
                năng lực hiện hành.
              </p>
              <a href="#contact">
                Liên hệ với chúng tôi <ArrowUpRight size={15} />
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-paper" id="departments">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-number">03 / Con người</span>
              <h2>Phòng ban</h2>
            </div>
            <p>
              Chúng tôi đang hoàn thiện danh sách thông tin chính thức về các phòng ban tại nhà máy.
            </p>
          </div>
          <div className="departments-panel">
            <div className="department-signal">
              <Users size={32} />
              <span>TEAM / TL</span>
            </div>
            <div>
              <h3>Mỗi vị trí đều tạo nên một đường may hoàn chỉnh.</h3>
              <p>
                Thông tin chi tiết về các phòng ban, vai trò và đầu mối liên hệ sẽ được cập nhật sau
                khi được xác nhận chính thức.
              </p>
              <a className="text-link" href="mailto:hr@thanhluong.vn">
                Gửi câu hỏi tới HR <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="department-lines" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="section activity-section" id="activities">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-number">04 / Cập nhật</span>
              <h2>Hoạt động công ty</h2>
            </div>
            <a
              className="text-link"
              href="https://www.facebook.com/MAYTHANHLUONG/"
              target="_blank"
              rel="noreferrer"
            >
              Xem thêm trên Facebook <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="activity-layout">
            <div className="activity-image-card">
              <div className="activity-image-mark">TLG</div>
              <span className="activity-caption">MAY THANH LƯƠNG / OFFICIAL</span>
            </div>
            <div className="activity-list">
              <article>
                <span className="activity-tag">CÔNG TY</span>
                <h3>Câu chuyện nhà máy được cập nhật trên kênh chính thức.</h3>
                <p>Theo dõi các bài đăng mới nhất về hoạt động của May Thanh Lương.</p>
                <a href="https://www.facebook.com/MAYTHANHLUONG/" target="_blank" rel="noreferrer">
                  Mở Facebook công ty <ArrowUpRight size={15} />
                </a>
              </article>
              <article>
                <span className="activity-tag gold-tag">CỘNG ĐỒNG TUYỂN DỤNG</span>
                <h3>Thông tin việc làm và cơ hội gia nhập đội ngũ.</h3>
                <p>Kênh tuyển dụng Thanh Lương là nơi cập nhật thông tin dành cho ứng viên.</p>
                <a
                  href="https://www.facebook.com/Tuyendungthanhluong/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Mở Facebook tuyển dụng <ArrowUpRight size={15} />
                </a>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="careers-section" id="careers">
        <div className="container careers-layout">
          <div>
            <span className="section-number light-number">05 / Gia nhập đội ngũ</span>
            <h2>
              Sẵn sàng tạo nên
              <br />
              <em>đường may tiếp theo?</em>
            </h2>
            <p>
              Thanh Lương là một công ty trẻ trong lĩnh vực sản xuất hàng may mặc xuất khẩu. Xem
              thông tin tuyển dụng mới nhất trên kênh chính thức.
            </p>
            <a
              className="button button-gold"
              href="https://www.facebook.com/Tuyendungthanhluong/"
              target="_blank"
              rel="noreferrer"
            >
              Xem tin tuyển dụng <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="career-note">
            <div className="career-note-head">
              <Waves size={22} />
              <span>CAREER NOTE</span>
            </div>
            <h3>Thông tin tuyển dụng chính thức</h3>
            <p>
              Vai trò, yêu cầu và thời gian nhận hồ sơ được cập nhật trực tiếp trên trang Tuyển dụng
              Thanh Lương.
            </p>
            <div className="career-contact">
              <Mail size={16} />
              <a href="mailto:hr@thanhluong.vn">hr@thanhluong.vn</a>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact-info">
        <div className="container contact-layout">
          <div>
            <span className="section-number">06 / Kết nối</span>
            <h2>
              Cùng nói về
              <br />
              <span>điều bạn cần.</span>
            </h2>
          </div>
          <div className="contact-cards">
            <a
              href="https://www.google.com/maps/search/?api=1&query=JMMG%2BRF%20L%C6%B0%C6%A1ng%20S%C6%A1n%20H%C3%B2a%20B%C3%ACnh"
              target="_blank"
              rel="noreferrer"
            >
              <MapPin />
              <span>
                <small>ĐỊA ĐIỂM</small>
                <strong>JMMG+RF Lương Sơn, Hòa Bình</strong>
              </span>
              <ArrowUpRight size={17} />
            </a>
            <a href="tel:+84852259777">
              <Phone />
              <span>
                <small>ĐIỆN THOẠI</small>
                <strong>+84 85 225 9777</strong>
              </span>
              <ArrowUpRight size={17} />
            </a>
            <a href="mailto:hr@thanhluong.vn">
              <Mail />
              <span>
                <small>EMAIL TUYỂN DỤNG</small>
                <strong>hr@thanhluong.vn</strong>
              </span>
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <div className="site-credit">
        <div className="container">
          <span>May Thanh Lương</span>
          <span>Website giới thiệu doanh nghiệp</span>
        </div>
      </div>
    </main>
  );
}
