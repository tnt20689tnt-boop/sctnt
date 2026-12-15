import { createFileRoute } from "@tanstack/react-router";
import { ProductsPage } from "@/components/company-pages";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/san-pham")({
  head: () => pageHead("Danh mục sản phẩm", "Các dòng sản phẩm may mặc do May Thanh Lương sản xuất."),
  component: ProductsPage,
});
