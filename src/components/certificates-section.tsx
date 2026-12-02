import { useEffect, useState } from "react";

type CertificateItem = {
  id: string;
  code: string;
  name: string;
  description: string;
  image: string;
};

export const PROFILE_CERTIFICATES: CertificateItem[] = [
  {
    id: "wrap-gold",
    code: "01",
    name: "WRAP Gold Certificate",
    description: "Chứng nhận tuân thủ trách nhiệm xã hội & sản xuất an toàn hạng Vàng (WRAP #129090).",
    image: "/images/certificates/wrap-gold.jpg",
  },
  {
    id: "champion",
    code: "02",
    name: "Champion",
    description: "Đánh giá tuân thủ tiêu chuẩn nhà cung cấp chính thức của thương hiệu Champion.",
    image: "/images/certificates/champion.jpg",
  },
  {
    id: "g-iii",
    code: "03",
    name: "G-III Apparel Group",
    description: "Chứng nhận nhà cung ứng đạt chuẩn cho hệ thống thương hiệu tập đoàn G-III.",
    image: "/images/certificates/g-iii.jpg",
  },
  {
    id: "higg-index",
    code: "04",
    name: "Higg Index (SAC)",
    description: "Hoàn thành mô-đun thẩm định phát triển bền vững của Hiệp hội May mặc Bền vững.",
    image: "/images/certificates/higg-index.jpg",
  },
  {
    id: "gmp",
    code: "05",
    name: "GMP Certified",
    description: "Chứng nhận Thực hành sản xuất tốt (Good Manufacturing Practice) theo tiêu chuẩn quốc tế.",
    image: "/images/certificates/gmp.jpg",
  },
  {
    id: "pvh",
    code: "06",
    name: "PVH Corp.",
    description: "Chứng nhận tuân thủ chuỗi cung ứng tập đoàn PVH (Calvin Klein, Tommy Hilfiger).",
    image: "/images/certificates/pvh.jpg",
  },
  {
    id: "grs",
    code: "07",
    name: "Global Recycled Standard",
    description: "Chứng nhận Tiêu chuẩn dệt may tái chế toàn cầu (GRS) cho chuỗi sản xuất bền vững.",
    image: "/images/certificates/grs.jpg",
  },
];

export function CertificatesSection() {
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section className="cert-section" aria-labelledby="certificates-heading">
      <div className="section-heading">
        <div>
          <span className="section-number">CHỨNG CHỈ &amp; TIÊU CHUẨN · 07 CHỨNG NHẬN</span>
          <h2 id="certificates-heading">Hệ thống chứng chỉ quốc tế &amp; tuân thủ nhà máy.</h2>
        </div>
      </div>
      <div className="cert-grid">
        {PROFILE_CERTIFICATES.map((cert) => (
          <button
            key={cert.id}
            type="button"
            className="cert-card"
            onClick={() => setSelected(cert)}
            aria-label={`Xem phóng to chứng chỉ ${cert.name}`}
          >
            <div className="cert-image-wrap">
              <img src={cert.image} alt={cert.name} loading="lazy" />
            </div>
            <div className="cert-body">
              <span className="cert-code">{cert.code}</span>
              <h3>{cert.name}</h3>
              <p>{cert.description}</p>
            </div>
          </button>
        ))}
      </div>

      {selected ? (
        <div className="cert-lightbox" role="dialog" aria-modal="true" aria-label={selected.name} onClick={() => setSelected(null)}>
          <div className="cert-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="cert-lightbox-close" onClick={() => setSelected(null)} aria-label="Đóng ảnh phóng to">
              ×
            </button>
            <div className="cert-lightbox-media">
              <img src={selected.image} alt={selected.name} />
            </div>
            <div className="cert-lightbox-caption">
              <h3>{selected.name}</h3>
              <p>{selected.description}</p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}