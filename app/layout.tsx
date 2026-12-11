import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bangla",
});

export const metadata: Metadata = {
  title: 'খাঁটি গাওয়া ঘি (৫০০ গ্রাম) | All In One Market By "Papia"',
  description:
    "গরুর টাটকা দুধের ক্রিম জাল দিয়ে তৈরি ১০০% খাঁটি গাওয়া ঘি। ৫০০ গ্রাম ৭৫০ টাকা + ডেলিভারি ১০০ টাকা = ৮৫০ টাকা। ক্যাশ অন ডেলিভারি।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={hindSiliguri.variable}>
      <body>{children}</body>
    </html>
  );
}
