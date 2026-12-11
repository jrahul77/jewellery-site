import type { Metadata } from "next";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

export const metadata: Metadata = {
  title: `${BRAND_LOGO_TEXT} — GIA-Certified Fine Jewellery, Bullion & Atelier ERP`,
  description:
    `Track live 24K/18K gold and platinum rates in USD straight from our Fifth Avenue desk, explore GIA-certified bridal and high jewellery collections, and discover our Atelier Gold & Bridal Vault Plan — powered by ${BRAND_LOGO_TEXT} ERP.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Raleway:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-[#FBF9F3] text-[#1A1A18] antialiased selection:bg-[#C9A24B]/25 selection:text-[#091713]">
        {children}
      </body>
    </html>
  );
}
