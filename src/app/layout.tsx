import type { Metadata } from "next";
import { Pixelify_Sans, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ShipCheck ⛏️ Minecraft Edition",
  description: "Craft production-ready UI components without missing a block.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${pixelify.variable} ${geistSans.variable} ${geistMono.variable} antialiased font-pixel bg-[#edf5fe] text-[#1e293b] selection:bg-[#3b82f6] selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}