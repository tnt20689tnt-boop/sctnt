import { createFileRoute } from "@tanstack/react-router";
import { FAQ, TrialCTA } from "@/components/public-sections";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead(
      "Câu hỏi thường gặp",
      "Giải đáp về phiên bản chạy thử, bảo vệ dữ liệu và dịch vụ SafeCloudTNT.",
    ),
  component: Page,
});
function Page() {
  return (
    <main>
      <div className="page-heading">
        <div className="container">
          <span className="overline">SafeCloudTNT</span>
          <h1>Câu hỏi thường gặp</h1>
          <p>Giải đáp về phiên bản chạy thử, bảo vệ dữ liệu và dịch vụ SafeCloudTNT.</p>
        </div>
      </div>
      <FAQ />
      <TrialCTA />
    </main>
  );
}
