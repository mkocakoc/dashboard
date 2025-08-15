import Dashboard from "@/components/dashboard-clean";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ana Sayfa - Dashboard",
  description: "Modern ve kullanıcı dostu dashboard ana sayfası",
  openGraph: {
    title: "Ana Sayfa - Dashboard",
    description: "Modern ve kullanıcı dostu dashboard ana sayfası",
    images: ["/dashboard-preview.png"],
  },
};

export default function Home() {
  return <Dashboard />;
}
