import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VaniGrid — A little more independence. A lot more connection.",
  description:
    "VaniGrid is an AI companion on the wrist, built for older adults in India. Speak naturally in Kannada, Hindi, Tamil, Telugu, Malayalam or English — it listens, remembers and helps you through everyday life.",
  applicationName: "VaniGrid",
  authors: [{ name: "VaniGrid Labs" }],
  openGraph: {
    title: "VaniGrid — A little more independence. A lot more connection.",
    description:
      "An intelligent companion on your wrist that listens, remembers and helps you through everyday life.",
    type: "website",
    siteName: "VaniGrid",
  },
  twitter: {
    card: "summary_large_image",
    title: "VaniGrid — A little more independence. A lot more connection.",
    description: "Your language. Your companion.",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body className="bg-[#f7f7f7] antialiased">{children}</body>
    </html>
  );
}
