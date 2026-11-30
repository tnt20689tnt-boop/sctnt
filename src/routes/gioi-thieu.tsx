import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/company-pages";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/gioi-thieu")({
  head: () => pageHead("Giới thiệu May Thanh Lương", "Tổng quan về Công ty Cổ phần May Thanh Lương và nhà máy tại Phú Thọ."),
  component: AboutPage,
});
