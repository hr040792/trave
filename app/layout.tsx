import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Servi Travels Patna - Premium Taxi & Travel Services",
  description: "Servi Travels Patna offers premium taxi services, airport transfers, outstation trips, wedding cars, and corporate travel. Ola & Uber attached vehicles available 24/7.",
  keywords: "taxi patna, travel patna, airport transfer patna, outstation travel, wedding cars patna, corporate travel patna",
  authors: [{ name: "Servi Travels Patna" }],
  openGraph: {
    title: "Servi Travels Patna - Premium Taxi & Travel Services",
    description: "Premium taxi and travel services in Patna. Airport transfers, outstation trips, wedding cars, and more.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
