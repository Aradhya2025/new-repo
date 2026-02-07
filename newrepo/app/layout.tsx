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
  title: "Edistone Real Estates | Premium Properties in Ghaziabad",
  description: "Discover premium residential and commercial properties with Edistone Real Estates. Luxury villas, apartments, and modern homes in Ghaziabad. Expert real estate solutions for your dream home.",
  keywords: "real estate, properties, luxury villas, apartments, Ghaziabad, Edistone Real Estates",
  openGraph: {
    title: "Edistone Real Estates | Premium Properties",
    description: "Luxury residential and commercial properties in Ghaziabad",
    type: "website",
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
      >
        {children}
      </body>
    </html>
  );
}
