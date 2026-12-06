import type { Metadata } from "next";
import { Cinzel, Raleway } from "next/font/google";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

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
    <html lang="en" className={`${cinzel.variable} ${raleway.variable}`}>
      <body className="font-body bg-[#FBF9F3] text-[#1A1A18] antialiased selection:bg-[#C9A24B]/25 selection:text-[#091713]">
        {children}
      </body>
    </html>
  );
}
