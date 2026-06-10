import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://noxar.io"),
  title: {
    default: "Noxar — The operating system for music producers",
    template: "%s · Noxar",
  },
  description:
    "Manage projects, deliver tracks, and get paid — without leaving your workflow. Noxar is the studio management tool built for professional music producers.",
  keywords: [
    "music producer",
    "studio management",
    "client delivery",
    "music invoicing",
    "beat licensing",
    "DAW",
  ],
  openGraph: {
    title: "Noxar — The operating system for music producers",
    description:
      "Manage projects, deliver tracks, and get paid — without leaving your workflow.",
    url: "https://noxar.io",
    siteName: "Noxar",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Noxar — The operating system for music producers",
    description:
      "Manage projects, deliver tracks, and get paid — without leaving your workflow.",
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
      className={`dark scroll-smooth ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="bg-night text-ink min-h-full">{children}</body>
    </html>
  );
}
