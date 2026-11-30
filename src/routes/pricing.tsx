import { createFileRoute } from "@tanstack/react-router";
import { Pricing, TrialCTA } from "@/components/public-sections";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/pricing")({
  head: () =>
    pageHead(
      "Bảng giá dịch vụ",
      "Ba gói dung lượng và mức giá minh họa của SafeCloudTNT, chưa mở bán.",
    ),
  component: Page,
});
function Page() {
  return (
    <main>
      <div className="page-heading">
        <div className="container">
          <span className="overline">SafeCloudTNT</span>
          <h1>Bảng giá dịch vụ</h1>
          <p>Ba gói dung lượng và mức giá minh họa của SafeCloudTNT, chưa mở bán.</p>
        </div>
      </div>
      <Pricing />
      <TrialCTA />
    </main>
  );
}
