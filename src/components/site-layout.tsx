import { useEffect, useRef, useState, type ReactNode } from "react";
import { Menu, X, ArrowUpRight, MapPin, Phone, Mail, Eye } from "lucide-react";

const WEBSITE_VISITOR_COUNTER_URL =
  "https://counterapi.com/api/thanhluong-garment/view/website-total";

const navItems = [
  ["Giới thiệu", "About", "/gioi-thieu"],
  ["Năng lực", "Capabilities", "/nang-luc"],
  ["Sản phẩm", "Products", "/san-pham"],
  ["Đội ngũ", "Our Team", "/doi-ngu"],
  ["Hoạt động", "Activities", "/hoat-dong"],
  ["Tuyển dụng", "Careers", "/tuyen-dung"],
  ["Liên hệ", "Contact", "/lien-he"],
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const originalText = useRef(new WeakMap<Text, string>());
  const [language, setLanguage] = useState<"vi" | "en">("vi");
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  useEffect(() => {
    if (window.localStorage.getItem("tlg-language") === "en") {
      setLanguage("en");
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetch(WEBSITE_VISITOR_COUNTER_URL, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error(`Visitor counter returned ${response.status}`);
        return response.json() as Promise<{ value?: number }>;
      })
      .then((data) => {
        if (!cancelled && typeof data.value === "number") setVisitorCount(data.value);
      })
      .catch((error) => {
        console.warn("Unable to load the global visitor counter.", error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const changeLanguage = (next: "vi" | "en") => {
    window.localStorage.setItem("tlg-language", next);
    setLanguage(next);
  };

  useEffect(() => {
    document.documentElement.lang = language;

    const dictionary: Record<string, string> = {
      "May Thanh Lương": "Thanh Luong Garment",
      "GARMENT SOLUTIONS · PHÚ THỌ, VIỆT NAM": "GARMENT SOLUTIONS · PHU THO, VIETNAM",
      "Chất lượng trong từng đường may.": "Quality in every stitch.",
      "Nhà sản xuất may mặc Việt Nam chuyên knitwear, activewear và outdoor. Từ phát triển mẫu đến thành phẩm, chúng tôi cùng đối tác tạo nên giá trị bền lâu.": "A Vietnamese manufacturer specializing in knitwear, activewear and outdoor apparel. From sample development to finished garments, we work with our partners to create lasting value.",
      "Kết nối hợp tác": "Let's work together",
      "Nhân sự": "Employees",
      "Chuyền may": "Sewing lines",
      "Toàn cảnh nhà máy": "Factory overview",
      "Không gian sản xuất Thanh Lương": "Inside Thanh Luong's production facility",
      "Chuyền may Thanh Lương": "Thanh Luong sewing lines",
      "Con người & năng lực sản xuất": "People & manufacturing capabilities",
      "Hoàn thiện sản phẩm": "Garment finishing",
      "Chăm chút từng công đoạn": "Care in every production stage",
      "Không gian nhà xưởng": "Factory floor",
      "Quy mô sản xuất tập trung": "Integrated manufacturing at scale",
      "Tập thể May Thanh Lương": "The Thanh Luong team",
      "Gắn kết cùng phát triển": "Growing together",
      "Dự án điện mặt trời": "Solar energy project",
      "Lễ khởi công · Tháng 6/2026": "Groundbreaking ceremony · June 2026",
      "Một tập thể trẻ. Một chuẩn mực chung.": "A young team. One shared standard.",
      "May nên những": "Crafting",
      "giá trị bền lâu.": "lasting value.",
      "Nhà máy may mặc Việt Nam với quy trình kỷ luật, năng lực sản xuất quy mô và tinh thần hợp tác dài hạn.": "A Vietnamese garment manufacturer with disciplined processes, strong production capacity and a long-term partnership mindset.",
      "Khám phá năng lực": "Explore our capabilities",
      "Cơ hội nghề nghiệp": "Career opportunities",
      "Thành lập 02/01/2021": "Established 02 Jan 2021",
      "650 nhân sự": "650 employees",
      "15 chuyền may": "15 sewing lines",
      "Cuộn để khám phá": "Scroll to explore",
      "Giới thiệu": "About",
      "Năng lực": "Capabilities",
      "Sản phẩm": "Products",
      "Đội ngũ": "Our Team",
      "Hoạt động": "Activities",
      "Tuyển dụng": "Careers",
      "Liên hệ": "Contact",
      "Một tập thể trẻ.": "A young team.",
      "Một chuẩn mực chung.": "One shared standard.",
      "Theo dõi Facebook công ty": "Follow our company on Facebook",
      "Xem kênh tuyển dụng": "Visit our recruitment channel",
      "Sản phẩm & năng lực": "Products & Capabilities",
      "Thông tin được trích từ Company Profile 2026 do doanh nghiệp cung cấp.": "Information is taken from the company's 2026 Company Profile.",
      "Sản phẩm / năm": "Products / year",
      "kế hoạch 2026": "2026 plan",
      "Sản phẩm / tháng": "Products / month",
      "năng lực hiện tại": "Current capacity",
      "Chuyền sản xuất": "Production lines",
      "20–22 người / chuyền": "20–22 people / line",
      "Mẫu / tháng": "Samples / month",
      "Đội ngũ vận hành": "Our people at work",
      "Sơ đồ tổ chức và QA/QC được thể hiện trong profile doanh nghiệp.": "The organization chart and QA/QC process are shown in the company profile.",
      "Mỗi vị trí tạo nên một đường may hoàn chỉnh.": "Every role contributes to a finished garment.",
      "Từ sourcing, kỹ thuật và sản xuất đến compliance, hành chính và chất lượng — các bộ phận phối hợp trong một chuỗi vận hành thống nhất.": "From sourcing, technical and production to compliance, administration and quality, our teams work together in one integrated operation.",
      "Kiểm soát xuyên suốt từ nguyên phụ liệu đến thành phẩm": "End-to-end quality control, from materials to finished goods",
      "Nhịp sống nhà máy": "Life at the factory",
      "Xem thêm trên Facebook": "See more on Facebook",
      "Sẵn sàng tạo nên": "Ready to create",
      "đường may tiếp theo?": "the next great seam?",
      "Thông tin vai trò, yêu cầu và thời gian nhận hồ sơ được cập nhật trực tiếp trên kênh tuyển dụng Thanh Lương.": "Role details, requirements and application dates are updated on Thanh Luong's official recruitment channel.",
      "Xem tin tuyển dụng": "View job openings",
      "Đi cùng một nhà máy đang lớn lên.": "Grow with an expanding factory.",
      "Hãy liên hệ qua Facebook tuyển dụng để nhận thông tin mới nhất từ đội ngũ.": "Contact our recruitment team on Facebook for the latest updates.",
      "Cùng nói về": "Let's talk about",
      "điều bạn cần.": "what you need.",
      "Địa chỉ theo Company Profile 2026; điện thoại và email theo Facebook công ty.": "Address from Company Profile 2026; phone and email from the company's Facebook page.",
      "ĐỊA CHỈ NHÀ MÁY": "FACTORY ADDRESS",
      "ĐIỆN THOẠI": "PHONE",
      "EMAIL CÔNG TY": "COMPANY EMAIL",
      "QUY MÔ": "SCALE",
      "Website giới thiệu doanh nghiệp · Profile 2026": "Company website · Profile 2026",
      "Tìm hiểu về THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY, quy mô nhà máy và năng lực sản xuất tại Phú Thọ.": "Discover THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY, its factory scale and manufacturing capabilities in Phu Tho.",
      "VỀ CHÚNG TÔI": "ABOUT US",
      "May nên những giá trị bền lâu.": "Crafting lasting value.",
      "được thành lập ngày 02/01/2021, hoạt động trong lĩnh vực sản xuất hàng may mặc. Nhà máy đặt tại thôn Xuân Dương, xã Cao Dương, tỉnh Phú Thọ, Việt Nam.": "was established on 2 January 2021 and operates in garment manufacturing. The factory is located in Xuan Duong, Cao Duong, Phu Tho Province, Vietnam.",
      "Với đội ngũ nhân sự và các bộ phận chuyên môn phối hợp xuyên suốt, công ty tập trung vào các dòng hàng knitwear, activewear và outdoor, hướng đến quy trình sản xuất kỷ luật, chất lượng ổn định và hợp tác dài hạn.": "With coordinated teams and specialist departments, the company focuses on knitwear, activewear and outdoor apparel, with disciplined production, consistent quality and long-term partnerships.",
      "Năm thành lập": "Year established",
      "Nhân sự theo profile 2026": "Employees (2026 profile)",
      "Tổng diện tích nhà máy": "Total factory area",
      "Video giới thiệu Thanh Lương": "Introducing Thanh Luong",
      "Khám phá doanh nghiệp qua video giới thiệu.": "Discover our company in this introduction video.",
      "Tổng quan vị trí nhà máy": "Factory location overview",
      "Phối cảnh tổng thể nhà máy được giới thiệu trong Company Profile 2026. Khuôn viên nhà máy có tổng diện tích 21.000 m², trong đó diện tích sản xuất là 13.000 m².": "The factory overview is presented in Company Profile 2026. The site covers 21,000 m², including 13,000 m² of production space.",
      "Tổng diện tích": "Total area",
      "Diện tích sản xuất": "Production area",
      "Mở Google Maps và chỉ đường": "Open Google Maps & get directions",
      "KẾT NỐI GIAO THÔNG": "TRANSPORT CONNECTIONS",
      "Khoảng 80 km · khoảng 2 giờ đi ô tô theo Company Profile 2026": "Approx. 80 km · around 2 hours by car, according to Company Profile 2026",
      "Khoảng 166 km · khoảng 2 giờ 50 phút đi ô tô theo Company Profile 2026": "Approx. 166 km · around 2 hours 50 minutes by car, according to Company Profile 2026",
      "Toàn cảnh chuyền may": "Sewing line overview",
      "Không gian sản xuất": "Production area",
      "Danh mục sản phẩm": "Product portfolio",
      "Các dòng hàng may mặc được giới thiệu trong hồ sơ năng lực doanh nghiệp.": "Garment categories featured in the company's profile.",
      "Những dòng hàng chủ lực": "Our key product categories",
      "Hình ảnh tham khảo từ Company Profile 2026.": "Images from Company Profile 2026.",
      "Toàn bộ 17 phòng ban và khu vực chuyên môn được trình bày theo đúng Company Profile 2026 của Thanh Luong Garment.": "All 17 departments and specialist areas are presented in accordance with Thanh Luong Garment's Company Profile 2026.",
      "Phụ trách kỹ thuật, thiết kế rập, giác sơ đồ và hỗ trợ tiêu chuẩn sản xuất may mặc.": "Responsible for garment engineering, pattern design, marker making and production-standard support.",
      "Khu vực kiểm định tiêu chuẩn kỹ thuật và đánh giá chất lượng sản phẩm theo quy trình.": "A dedicated area for technical-standard inspections and product quality assessments.",
      "Tối ưu hóa quy trình sản xuất, cân bằng chuyền và nâng cao hiệu suất vận hành tinh gọn.": "Optimizes production processes, balances sewing lines and improves lean operational efficiency.",
      "Hệ thống kho nguyên phụ liệu được sắp xếp khoa học, kiểm soát xuất nhập chặt chẽ.": "A well-organized raw-materials and accessories warehouse with strict inbound and outbound controls.",
      "Kiểm tra chất lượng vải đầu vào bằng máy kiểm vải chuyên dụng trước khi đưa vào cắt.": "Incoming fabric is checked with specialized fabric-inspection machines before cutting.",
      "Trang bị máy trải vải và hệ thống cắt tự động bảo đảm độ chính xác cao cho từng chi tiết.": "Equipped with fabric-spreading machines and automated cutting systems to ensure precision for every component.",
      "Khu vực chuyền may quy mô lớn với hệ thống máy móc đồng bộ và đội ngũ công nhân lành nghề.": "Large-scale sewing lines equipped with synchronized machinery and a skilled workforce.",
      "Hoàn thiện phom dáng và bề mặt sản phẩm bằng hệ thống bàn ủi hơi công nghiệp chuyên dụng.": "Finishes garment shape and appearance using specialized industrial steam-ironing equipment.",
      "Khu vực hoàn tất, gấp xếp, đóng gói và chuẩn bị lô hàng xuất khẩu theo tiêu chuẩn khách hàng.": "Handles final finishing, folding, packing and preparation of export orders to customer standards.",
      "Kiểm soát chất lượng xuyên suốt trên chuyền và cuối chuyền, bảo đảm sản phẩm đạt chuẩn.": "Monitors quality throughout production and at the end of each line to ensure products meet required standards.",
      "Phòng sấy và kiểm soát độ ẩm tiêu chuẩn giúp bảo quản hàng hóa ổn định trước khi đóng thùng.": "A drying room with standard humidity controls to keep goods stable before carton packing.",
      "Kho thành phẩm rộng rãi, phân khu rõ ràng, sẵn sàng cho hoạt động kiểm hàng và xuất container.": "A spacious, clearly zoned finished-goods warehouse ready for inspection and container loading.",
      "Không gian trưng bày các dòng sản phẩm mẫu tiêu biểu dành cho đối tác và khách hàng tham quan.": "A showroom displaying representative product samples for visiting partners and customers.",
      "Phòng thí nghiệm nội bộ thực hiện các bài kiểm tra độ bền, giặt thử và chỉ tiêu vật liệu.": "An in-house laboratory conducting durability tests, wash tests and material-performance checks.",
      "Đội ngũ R&D tại Hà Nội phụ trách thiết kế 3D, phát triển mẫu, tìm nguồn nguyên phụ liệu và tính giá.": "The Hanoi-based R&D team handles 3D design, sample development, material sourcing and costing.",
      "Văn phòng đại diện tại Hà Nội — nơi làm việc của đội ngũ điều phối, kinh doanh và tiếp đón đối tác.": "The Hanoi representative office, home to coordination and sales teams and a welcoming space for business partners.",
      "Phòng may mẫu tại Hà Nội đáp ứng nhanh nhu cầu phát triển mẫu và hoàn thiện kỹ thuật cho khách hàng.": "The Hanoi sample room responds quickly to sample-development needs and technical refinement for customers.",
      "17 PHÒNG BAN": "17 DEPARTMENTS",
      "Đội ngũ & phòng ban": "Our Team & Departments",
      "Khám phá từng bộ phận chuyên môn qua hình ảnh thực tế trong Company Profile 2026.": "Explore each specialist department through actual images from Company Profile 2026.",
      "Năng lực sản xuất": "Manufacturing capabilities",
      "Quy mô nhà máy, năng lực chuyền may và quy trình kiểm soát chất lượng theo Company Profile 2026.": "Factory scale, sewing-line capacity and quality-control processes from Company Profile 2026.",
      "Sẵn sàng cho những đơn hàng dài hạn.": "Ready for long-term orders.",
      "Không gian sản xuất, hoạt động đội ngũ và những hình ảnh từ hồ sơ doanh nghiệp.": "Production spaces, team activities and images from the company profile.",
      "Cùng phát triển với Thanh Lương": "Grow with Thanh Luong",
      "Thông tin tuyển dụng và cơ hội nghề nghiệp được cập nhật qua kênh tuyển dụng chính thức.": "Recruitment information and career opportunities are updated through our official recruitment channel.",
      "Sẵn sàng tạo nên đường may tiếp theo?": "Ready to create the next great seam?",
      "Thanh Lương chào đón những ứng viên mong muốn làm việc trong môi trường sản xuất chuyên nghiệp, phối hợp và phát triển cùng tập thể.": "Thanh Luong welcomes candidates seeking a professional manufacturing environment where teams collaborate and grow together.",
      "Kết nối với bộ phận tuyển dụng.": "Connect with our recruitment team.",
      "Vui lòng xem tin mới nhất và hướng dẫn ứng tuyển trên trang Facebook tuyển dụng.": "Please visit our recruitment Facebook page for the latest openings and application instructions.",
      "Liên hệ với chúng tôi": "Contact us",
      "Kết nối với THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY để trao đổi về hợp tác, sản xuất và cơ hội nghề nghiệp.": "Contact THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY to discuss partnerships, manufacturing and career opportunities.",
      "Cùng nói về điều bạn cần.": "Let's talk about what you need.",
      "Thông tin liên hệ theo hồ sơ doanh nghiệp và kênh Facebook công ty.": "Contact details from the company profile and official Facebook page.",
      "COMPANY INTRODUCTION": "COMPANY INTRODUCTION",
      "FACTORY OVERVIEW": "FACTORY OVERVIEW",
      "FACTORY MASTER PLAN": "FACTORY MASTER PLAN",
      "PRODUCT PORTFOLIO": "PRODUCT PORTFOLIO",
      "CAREER OPPORTUNITIES": "CAREER OPPORTUNITIES",
      "THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY được thành lập ngày 02/01/2021. Theo profile doanh nghiệp 2026, nhà máy đặt tại Xuân Dương, xã Cao Dương, tỉnh Phú Thọ và tập trung vào các dòng hàng knit, activewear và outdoors.": "THANH LUONG GARMENT IMPORT EXPORT JOINT STOCK COMPANY was established on 2 January 2021. According to the 2026 company profile, the factory is located in Xuan Duong, Cao Duong, Phu Tho Province and specializes in knitwear, activewear and outdoor apparel.",
      "21.000 m² tổng diện tích · 13.000 m² sản xuất": "21,000 m² total area · 13,000 m² production",
      "21.000 m² tổng diện tích": "21,000 m² total area",
      "13.000 m² khu vực sản xuất": "13,000 m² production area",
      "PHÚ THỌ": "PHU THO",
      "01 / GIỚI THIỆU": "01 / ABOUT US",
      "02 / NĂNG LỰC": "02 / CAPABILITIES",
      "03 / SẢN PHẨM": "03 / PRODUCTS",
      "03 / Con người": "03 / Our People",
      "04 / CON NGƯỜI": "04 / OUR PEOPLE",
      "05 / HOẠT ĐỘNG": "05 / ACTIVITIES",
      "05 / Gia nhập đội ngũ": "05 / Join Our Team",
      "06 / TUYỂN DỤNG": "06 / CAREERS",
      "06 / Kết nối": "06 / Contact",
      "07 / KẾT NỐI": "07 / CONTACT",
      "kênh tuyển dụng Facebook": "Facebook recruitment channel",
      "Xuân Dương, xã Cao Dương, tỉnh Phú Thọ": "Xuan Duong, Cao Duong, Phu Tho Province",
      "Xuân Dương, Cao Dương, Phú Thọ": "Xuan Duong, Cao Duong, Phu Tho",
      "Nhà máy sản xuất hàng may mặc tại Phú Thọ.": "Garment manufacturing factory in Phu Tho, Vietnam.",
      "Facebook công ty": "Company Facebook",
      "Facebook tuyển dụng": "Recruitment Facebook",
      "Thông tin profile được cung cấp bởi doanh nghiệp.": "Profile information provided by the company.",
      "Sân bay Nội Bài": "Noi Bai Airport",
      "Cảng Hải Phòng": "Hai Phong Port",
      "Nhịp sống bên trong nhà máy": "Life inside the factory",
      "Không gian sản xuất và đội ngũ công nhân tại nhà máy": "Production area and factory workforce",
      "NĂNG LỰC TỔNG QUAN": "OVERVIEW CAPABILITIES",
      "KHU VỰC SẢN XUẤT": "PRODUCTION FLOOR",
      "KHO HÀNG": "WAREHOUSE",
      "KIỂM SOÁT CHẤT LƯỢNG": "QUALITY CONTROL",
      "CHỨNG CHỈ & TIÊU CHUẨN · 07 CHỨNG NHẬN": "CERTIFICATES & STANDARDS · 07 CERTIFICATIONS",
      "Hệ thống chứng chỉ quốc tế & tuân thủ nhà máy.": "International certifications & factory compliance.",
      "Chứng nhận tuân thủ trách nhiệm xã hội & sản xuất an toàn hạng Vàng (WRAP #129090).": "Gold-level social responsibility and safe manufacturing compliance certification (WRAP #129090).",
      "Đánh giá tuân thủ tiêu chuẩn nhà cung cấp chính thức của thương hiệu Champion.": "Official vendor compliance audit approved by Champion.",
      "Chứng nhận nhà cung ứng đạt chuẩn cho hệ thống thương hiệu tập đoàn G-III.": "Approved supplier certification for G-III Apparel Group brands.",
      "Hoàn thành mô-đun thẩm định phát triển bền vững của Hiệp hội May mặc Bền vững.": "Completion of Verified Module by the Sustainable Apparel Coalition.",
      "Chứng nhận Thực hành sản xuất tốt (Good Manufacturing Practice) theo tiêu chuẩn quốc tế.": "International Good Manufacturing Practice (GMP) certification.",
      "Chứng nhận tuân thủ chuỗi cung ứng tập đoàn PVH (Calvin Klein, Tommy Hilfiger).": "Supply chain compliance certification for PVH Corp. (Calvin Klein, Tommy Hilfiger).",
      "Chứng nhận Tiêu chuẩn dệt may tái chế toàn cầu (GRS) cho chuỗi sản xuất bền vững.": "Global Recycled Standard (GRS) certification for sustainable production.",
      "Những nhãn hàng đồng hành": "Partner brands",
      "Các thương hiệu được giới thiệu trong Company Profile 2026.": "Brands featured in Company Profile 2026.",
      "PRODUCT CATALOGUE · 22 TRANG": "PRODUCT CATALOGUE · 22 PAGES",
      "Bộ sưu tập hình ảnh sản phẩm": "Product image gallery",
      "Toàn bộ 22 trang hình ảnh sản phẩm từ trang 42 đến 63 trong Company Profile 2026.": "All 22 product showcase pages (pages 42–63) from Company Profile 2026.",
      "Theo dõi hoạt động trên Facebook": "Follow activities on Facebook",
    };

    const entries = Object.entries(dictionary).sort((a, b) => b[0].length - a[0].length);
    const originals = originalText.current;
    const translateNode = (node: Text) => {
      if (node.parentElement?.closest(".language-switch")) return;
      if (!originals.has(node)) originals.set(node, node.data);
      const original = originals.get(node) ?? node.data;
      let translated = language === "en" ? original.replace(/\s+/g, " ") : original;
      if (language === "en") {
        for (const [vi, en] of entries) {
          if (translated.includes(vi)) {
            translated = translated.split(vi).join(en);
          }
        }
      }
      if (node.data !== translated) node.data = translated;
    };
    const scan = (root: ParentNode) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node: Node | null;
      while ((node = walker.nextNode())) translateNode(node as Text);
    };
    scan(document.body);
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "characterData" && record.target.nodeType === Node.TEXT_NODE) translateNode(record.target as Text);
        record.addedNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) translateNode(node as Text);
          else if (node instanceof Element) scan(node);
        });
      }
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, [language]);

  return (
    <>
      <div className="language-bar" aria-label="Chọn ngôn ngữ">
        <div className="container language-bar-inner">
          <div className="language-switch" role="group" aria-label="Language selection">
            <button type="button" className={language === "vi" ? "active" : ""} aria-pressed={language === "vi"} onClick={() => changeLanguage("vi")}><span aria-hidden="true">🇻🇳</span> Tiếng Việt</button>
            <span className="language-divider" aria-hidden="true">|</span>
            <button type="button" className={language === "en" ? "active" : ""} aria-pressed={language === "en"} onClick={() => changeLanguage("en")}><span aria-hidden="true">🇺🇸</span> English</button>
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
            {navItems.map(([label, english, path]) => (
              <a key={path} href={path} onClick={() => setOpen(false)}>
                {language === "en" ? english : label}
              </a>
            ))}
            <a className="nav-cta" href="/tuyen-dung">
              {language === "en" ? "Careers" : "Tuyển dụng"} <ArrowUpRight size={15} />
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
        <div className="container visitor-counter" aria-live="polite">
          <Eye size={15} aria-hidden="true" />
          <span>
            <strong>{visitorCount ?? "—"}</strong>
            <small>{language === "en" ? "TOTAL WEBSITE VISITS" : "LƯỢT TRUY CẬP TOÀN WEBSITE"}</small>
          </span>
        </div>
      </footer>
    </>
  );
}
