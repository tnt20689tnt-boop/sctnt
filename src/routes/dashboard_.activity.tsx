import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/workspace";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/dashboard_/activity")({
  head: () =>
    pageHead(
      "Lịch sử hoạt động",
      "Lịch sử hoạt động SafeCloudTNT với dữ liệu minh họa, không xử lý dữ liệu thật.",
    ),
  component: Page,
});
function Page() {
  return <Workspace area="customer" page="activity" />;
}
