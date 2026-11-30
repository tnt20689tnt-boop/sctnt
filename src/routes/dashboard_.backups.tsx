import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/workspace";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/dashboard_/backups")({
  head: () =>
    pageHead(
      "Bản sao lưu",
      "Bản sao lưu SafeCloudTNT với dữ liệu minh họa, không xử lý dữ liệu thật.",
    ),
  component: Page,
});
function Page() {
  return <Workspace area="customer" page="backups" />;
}
