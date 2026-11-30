import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/company-pages";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/lien-he")({
  head: () => pageHead("Liên hệ May Thanh Lương", "Thông tin địa chỉ, điện thoại và email liên hệ May Thanh Lương."),
  component: ContactPage,
});
