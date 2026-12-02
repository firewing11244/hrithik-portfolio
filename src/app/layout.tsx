import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hrithik-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Hrithik Narayan — Software Engineering | Applied AI & Robotics",
  description:
    "Interactive engineering portfolio of Hrithik Narayan: Software Engineering (Honours) at Deakin University, robot execution-failure ML research, 3D vision-language manipulation, and full-stack software.",
  openGraph: {
    title: "Hrithik Narayan — Software Engineering | Applied AI & Robotics",
    description:
      "Building intelligent systems from research to implementation. Deakin Honours student available across Australia from 15 January 2027.",
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hrithik Narayan — Software Engineering | Applied AI & Robotics",
    description:
      "Applied AI, robotics, and full-stack engineering portfolio of Hrithik Narayan.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
