import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: "بده ببینم | Bede Bebinam",
  description:
    "فیلم مناسب حال و هوای تو رو پیدا کن — با هوش مصنوعی، بر اساس مود و احساست بهترین فیلم‌ها رو بهت پیشنهاد می‌دیم.",
  keywords: ["movie", "recommendation", "AI", "فیلم", "پیشنهاد فیلم", "بده ببینم"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="dark">
      <body className={`${vazirmatn.variable} font-[var(--font-vazir)] antialiased film-grain`}>
        {children}
      </body>
    </html>
  );
}
