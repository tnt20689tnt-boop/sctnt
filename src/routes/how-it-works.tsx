import { createFileRoute } from "@tanstack/react-router";
import { Process, TrialCTA } from "@/components/public-sections";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead(
      "Cách hoạt động",
      "Quy trình thiết lập, sao lưu và khôi phục dữ liệu dự kiến của SafeCloudTNT.",
    ),
  component: Page,
});
function Page() {
  return (
    <main>
      <div className="page-heading">
        <div className="container">
          <span className="overline">SafeCloudTNT</span>
          <h1>Cách hoạt động</h1>
          <p>Quy trình thiết lập, sao lưu và khôi phục dữ liệu dự kiến của SafeCloudTNT.</p>
        </div>
      </div>
      <Process />
      <TrialCTA />
    </main>
  );
}
