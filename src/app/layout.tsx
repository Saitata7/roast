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
  title: "ROAST — Brutally Honest AI Website Reviews",
  description:
    "Paste any URL. Get a savage, brutally honest AI review of your website's design, copy, UX, and everything in between. No sugar-coating.",
  keywords: ["website review", "AI roast", "UX feedback", "design critique"],
  openGraph: {
    title: "ROAST — Your Website Needs Therapy",
    description:
      "Paste any URL. Get a brutally honest AI review. No sugar-coating.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ROAST — Brutally Honest AI Website Reviews",
    description: "Paste any URL. Get roasted. No sugar-coating.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} grain antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
