import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Seat Design Studio | Kỹ thuật Chính xác & Công thái học",
  description: "Ứng dụng thiết kế ghế ngồi ô tô chuyên nghiệp dành cho kỹ sư.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
