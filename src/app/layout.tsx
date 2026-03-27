import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LayoutClient from "./LayoutClient";

const inter = Inter({
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "CodeKitten",
  description: "CodeKitten is a code snippet manager for developers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.className} h-full`}
    >
      <body className="min-h-screen flex flex-col">
        <LayoutClient>
          {children}
        </LayoutClient>
      </body>
    </html>
  );
}
