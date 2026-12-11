import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VELORA — أناقة هادئة، حضور لا يُنسى",
  description: "اكتشفي عبايات VELORA الفاخرة، بتصاميم مدروسة وخامات مختارة وتفاصيل تليق بحضورك.",
  openGraph: {
    title: "VELORA — أناقة هادئة، حضور لا يُنسى",
    description: "عبايات فاخرة بتفاصيل تصنع الفرق.",
    images: ["/images/images%20(100).jpeg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
