import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alpha Capital D | Integrated Services Ing Ltd",
  description: "A leading EPIC Nigeria Company in the field of Oil and Gas Sector, Power Generation, Industrial Plants, Civil Works, and Infrastructures.",
  keywords: ["Alpha Capital D", "Oil and Gas", "Nigeria", "Power Generation", "Civil Works", "Infrastructure", "EPIC", "Logistics", "Procurement"],
  authors: [{ name: "Alpha Capital D" }],
  icons: {
    icon: "https://res.cloudinary.com/dfwty72r9/image/upload/q_auto/f_auto/v1775578889/alphacapitald-logo-main_ao61hj.png",
    shortcut: "https://res.cloudinary.com/dfwty72r9/image/upload/q_auto/f_auto/v1775578889/alphacapitald-logo-main_ao61hj.png",
    apple: "https://res.cloudinary.com/dfwty72r9/image/upload/q_auto/f_auto/v1775578889/alphacapitald-logo-main_ao61hj.png"
  },
  openGraph: {
    title: "Alpha Capital D | Integrated Services Ing Ltd",
    description: "A leading EPIC Nigeria Company in the field of Oil and Gas Sector, Power Generation, Industrial Plants, Civil Works, and Infrastructures.",
    url: "https://alphacapitald.com",
    siteName: "Alpha Capital D",
    images: [
      {
        url: "https://res.cloudinary.com/dfwty72r9/image/upload/q_auto/f_auto/v1775578889/alphacapitald-logo-main_ao61hj.png",
        width: 800,
        height: 600,
        alt: "Alpha Capital D Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col m-0 p-0 text-white overflow-hidden" style={{ backgroundColor: "#3b153e" }}>{children}</body>
    </html>
  );
}
