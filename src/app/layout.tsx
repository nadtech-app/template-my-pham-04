import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sudes Perfume",
  description: "Sudes Perfume",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <script src="/demo-form.js" async />{children}</body>
    </html>
  );
}
