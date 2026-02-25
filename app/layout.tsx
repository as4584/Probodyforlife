import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "Pro Body For Life | Champion-Grade Supplements",
  description:
    "35+ years of elite sports supplementation. Trusted by competitive athletes in the USA and Colombia.",
  openGraph: {
    title: "Pro Body For Life",
    description: "Champion-grade supplements for serious athletes.",
    url: "https://pb4l.co",
    siteName: "Pro Body For Life",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-[#080808]">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#080808]`}>
        {children}
      </body>
    </html>
  );
}


