import { createFileRoute } from "@tanstack/react-router";
import { ActivitiesPage } from "@/components/company-pages";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/hoat-dong")({
  head: () => pageHead("Hoạt động nhà máy", "Hình ảnh hoạt động sản xuất và đội ngũ May Thanh Lương."),
  component: ActivitiesPage,
});
