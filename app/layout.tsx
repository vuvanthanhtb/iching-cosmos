import type { Metadata, Viewport } from "next";
import Nav from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "I Ching Cosmos – Kinh Dịch 3D",
  description:
    "Khám phá 64 quẻ Kinh Dịch, Bát Quái, Ngũ Hành, Hà Đồ – Lạc Thư, 24 Tiết Khí và Tứ Tượng trong không gian 3D.",
};

export const viewport: Viewport = {
  themeColor: "#07080c",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,600;1,400&family=Noto+Serif+TC:wght@400;600&display=swap"
        />
      </head>
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
