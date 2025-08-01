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
  title: "Rainbow Wallet App",
  description: "Connect your Rainbow Wallet and manage your crypto assets",
  openGraph: {
    title: "Rainbow Wallet App",
    description: "Connect your Rainbow Wallet and manage your crypto assets",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rainbow Wallet App",
    description: "Connect your Rainbow Wallet and manage your crypto assets",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
