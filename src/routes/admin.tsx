import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/workspace";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/admin")({
  head: () =>
    pageHead(
      "Tổng quan quản trị",
      "Tổng quan quản trị SafeCloudTNT với dữ liệu minh họa, không xử lý dữ liệu thật.",
    ),
  component: Page,
});
function Page() {
  return <Workspace area="admin" page="overview" />;
}
