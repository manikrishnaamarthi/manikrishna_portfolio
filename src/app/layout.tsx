import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./index.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amarthi Manikrishna | Full Stack Developer · AI Applications & Agents · FinTech",
  description:
    "Portfolio of Amarthi Manikrishna, a Full Stack Developer and Technical Lead with nearly 4 years of experience building scalable fintech, B2B, and AI-driven applications with Python, FastAPI, Django, React, and Next.js.",
  icons: {
    icon: "/favicon.png",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
