import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VELORA — Elegance, Reimagined",
  description: "عبايات راقية بتفاصيل تصنع الفرق. اكتشفي مجموعة VELORA.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}