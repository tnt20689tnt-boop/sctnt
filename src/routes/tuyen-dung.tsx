import { createFileRoute } from "@tanstack/react-router";
import { CareersPage } from "@/components/company-pages";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/tuyen-dung")({
  head: () => pageHead("Tuyển dụng", "Cơ hội nghề nghiệp và thông tin tuyển dụng tại May Thanh Lương."),
  component: CareersPage,
});
