import { createFileRoute } from "@tanstack/react-router";
import { CapabilityPage } from "@/components/company-pages";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/nang-luc")({
  head: () => pageHead("Năng lực sản xuất", "Quy mô nhà máy, năng lực sản xuất và hệ thống kiểm soát chất lượng May Thanh Lương."),
  component: CapabilityPage,
});
