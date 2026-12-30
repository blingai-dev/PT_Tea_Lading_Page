import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Phúc Trìu Trà – Trà Việt Thượng Hạng",
    template: "%s | Phúc Trìu Trà",
  },
  description:
    "Phúc Trìu Trà – Thương hiệu trà Việt Nam thượng hạng. Khám phá các dòng trà tuyển chọn từ vùng chè Tân Cương, Thái Nguyên.",
  keywords: ["trà việt nam", "trà thượng hạng", "phúc trìu trà", "trà sạch", "trà tân cương", "trà thái nguyên"],
  metadataBase: new URL("https://phuctriutea.com.vn"),
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://phuctriutea.com.vn",
    siteName: "Phúc Trìu Trà",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${nunito.variable} h-full antialiased`}>
      <body className={`min-h-full flex flex-col font-[family-name:var(--font-nunito)]`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
