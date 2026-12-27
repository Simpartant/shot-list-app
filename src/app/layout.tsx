import type { Metadata } from "next";
import { Be_Vietnam_Pro, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "vietnamese"],
  weight: ["600", "800"],
});

export const metadata: Metadata = {
  title: "Gợi ý góc quay",
  description: "Nhập địa điểm, nhận câu chuyện 9 shot.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${bricolage.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col print:block">{children}</body>
    </html>
  );
}
