import { createFileRoute } from "@tanstack/react-router";
import { TeamPage } from "@/components/company-pages";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/doi-ngu")({
  head: () => pageHead("Đội ngũ và phòng ban", "Các bộ phận chuyên môn và quy trình QA QC tại May Thanh Lương."),
  component: TeamPage,
});
