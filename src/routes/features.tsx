import { createFileRoute } from "@tanstack/react-router";
import { Features, TrialCTA } from "@/components/public-sections";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/features")({
  head: () =>
    pageHead(
      "Tính năng bảo vệ dữ liệu",
      "Khám phá tính năng sao lưu, quản lý phiên bản và bảo vệ dữ liệu của SafeCloudTNT.",
    ),
  component: Page,
});
function Page() {
  return (
    <main>
      <div className="page-heading">
        <div className="container">
          <span className="overline">SafeCloudTNT</span>
          <h1>Tính năng bảo vệ dữ liệu</h1>
          <p>Khám phá tính năng sao lưu, quản lý phiên bản và bảo vệ dữ liệu của SafeCloudTNT.</p>
        </div>
      </div>
      <Features />
      <TrialCTA />
    </main>
  );
}
