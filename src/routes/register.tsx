import { createFileRoute } from "@tanstack/react-router";
import { DemoAuth } from "@/components/demo-auth";
import { pageHead } from "@/lib/metadata";
export const Route = createFileRoute("/register")({
  head: () =>
    pageHead(
      "Đăng ký trải nghiệm",
      "Trải nghiệm SafeCloudTNT với tài khoản mẫu, không thu thập thông tin cá nhân.",
    ),
  component: Page,
});
function Page() {
  return <DemoAuth register={true} />;
}
