export function pageHead(title: string, description: string) {
  const fullTitle = title.includes("May Thanh Lương") ? title : `${title} | May Thanh Lương`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { name: "author", content: "THANH LUONG GARMENT JSC." },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "vi_VN" },
      { property: "og:site_name", content: "May Thanh Lương" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
