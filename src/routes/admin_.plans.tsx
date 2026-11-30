import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/workspace";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/admin_/plans")({
  head: () =>
    pageHead(
      "Quản lý gói dịch vụ",
      "Quản lý gói dịch vụ SafeCloudTNT với dữ liệu minh họa, không xử lý dữ liệu thật.",
    ),
  component: Page,
});
function Page() {
  return <Workspace area="admin" page="plans" />;
}
