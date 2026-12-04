import type { Metadata } from "next";
import { Cinzel, Raleway } from "next/font/google";
import "./globals.css";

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
  title: "thrumble.jewellery — BIS Hallmarked Fine Jewellery, Bullion & Atelier ERP",
  description:
    "Track live 24K/22K gold and silver rates straight from our showroom desk, explore fine bridal and everyday collections, and discover monthly Gold Savings Schemes — powered by thrumble.jewellery ERP.",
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
