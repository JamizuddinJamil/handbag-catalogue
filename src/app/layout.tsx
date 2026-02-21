import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// 1. Import your components
import Navbar from "../../components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HandbagWorld | Premium Collection",
  description: "Explore our curated catalogue of luxury handbags.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* 2. Place Navbar at the top */}
        <Navbar />

        {/* 3. Wrap children in a min-height container so the footer stays at the bottom */}
        <div className="min-h-screen">
          {children}
        </div>

        {/* 4. Place Footer at the bottom */}
        <Footer />
      </body>
    </html>
  );
}