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
  metadataBase: new URL("https://pitchside-guide.vercel.app"),
  title: {
    default: "PITCHSIDE GUIDE | プレミアリーグ選手ガイド",
    template: "%s | PITCHSIDE GUIDE",
  },
  description:
    "プレミアリーグ20クラブと主力選手の特徴を、ことば・能力レーダー・ピッチ図でやさしく解説します。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
