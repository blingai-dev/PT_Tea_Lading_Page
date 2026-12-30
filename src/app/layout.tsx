import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Phúc Trí Trà – Trà Việt Thượng Hạng",
    template: "%s | Phúc Trí Trà",
  },
  description:
    "Phúc Trí Trà – Thương hiệu trà Việt Nam thượng hạng. Khám phá các dòng trà tuyển chọn từ những vùng trà nổi tiếng.",
  keywords: ["trà việt nam", "trà thượng hạng", "phúc trí trà", "trà sạch"],
  metadataBase: new URL("https://phuctriutea.com.vn"),
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://phuctriutea.com.vn",
    siteName: "Phúc Trí Trà",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
