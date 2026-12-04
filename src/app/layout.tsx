import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "thrumble.jewellery — BIS Hallmarked Fine Jewellery, Bullion & Atelier ERP",
  description: "Track live 24K/22K gold and silver rates straight from our showroom desk, explore fine bridal and everyday collections, and discover monthly Gold Savings Schemes \u2014 powered by thrumble.jewellery ERP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fontSans.className} bg-white text-slate-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
