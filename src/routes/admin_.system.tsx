import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/workspace";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/admin_/system")({
  head: () =>
    pageHead(
      "Trạng thái hệ thống",
      "Trạng thái hệ thống SafeCloudTNT với dữ liệu minh họa, không xử lý dữ liệu thật.",
    ),
  component: Page,
});
function Page() {
  return <Workspace area="admin" page="system" />;
}
