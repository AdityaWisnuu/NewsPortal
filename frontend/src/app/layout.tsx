import type { Metadata } from "next";
import { inter, merriweather, jetbrainsMono } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "News-Noir Portal",
  description: "A sophisticated news platform with Tech-Noir aesthetics",
  keywords: ["news", "technology", "cybersecurity", "finance", "culture"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${merriweather.variable} ${jetbrainsMono.variable}`}
    >
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
