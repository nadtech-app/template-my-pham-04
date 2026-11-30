import type { Metadata } from "next";
import Header from "@/components/sites/sudes/Header";
import Footer from "@/components/sites/sudes/Footer";
import "./globals.css";

export const metadata: Metadata = { title: { default: "Sudes Perfume", template: "%s | Sudes Perfume" }, description: "Khám phá thế giới nước hoa chính hãng tại Sudes Perfume." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&family=Unbounded:wght@400;500;600;700&display=swap" />
      </head>
      <body suppressHydrationWarning><Header /><main>{children}</main><Footer /></body>
    </html>
  );
}
