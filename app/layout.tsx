import type { Metadata } from "next";
import { Playfair_Display, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import SoundToggle from "@/components/SoundToggle";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "700", "900"],
});

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hành trình Hình thành Tư tưởng Hồ Chí Minh",
  description:
    "Web game tương tác tái hiện các cơ sở hình thành Tư tưởng Hồ Chí Minh — Sản phẩm sáng tạo môn HCM202",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${playfair.variable} ${beVietnam.variable}`}>
      <body className="min-h-screen bg-parchment text-ink font-body antialiased">
        {children}
        <SoundToggle />
      </body>
    </html>
  );
}
