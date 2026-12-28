import Footer from "../../components/Footer";
import ChatBox from "../../components/chat/ChatBox";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css"; // ✅ SENDE [lng] içinde olduğu için böyle
import { i18n, Locale } from "../../i18n-config";
import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

// ✅ FONTLAR
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ✅ SEO
export const metadata: Metadata = {
  title: "Norveç Kültür & Doğası - Grimstad",
  description: "Türklere Norveç, Norveçlilere Türkiye Turları",
};

// ✅ STATIC ROUTE (TR / NO / EN)
export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({
    lng: locale,
  }));
}

// ✅ TYPE
interface LayoutProps {
  children: ReactNode;
  params: { lng: Locale };
}

// ✅ ROOT LAYOUT
export default async function RootLayout({ children, params }: LayoutProps) {
  return (
    <html lang={(await params).lng}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Footer lng={(await params).lng} />
        <ChatBox lng={(await params).lng} />

        {/* ✅ TOAST (GLOBAL) */}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
