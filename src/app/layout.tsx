import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dont Speak Digital | Web Design & Ecommerce Agency South Africa",
    template: "%s | Dont Speak Digital"
  },
  description: "Dont Speak Digital - We build brands that matter. Expert web design, ecommerce development, and digital scaling for South African brands.",
  metadataBase: new URL('https://www.dontspeakdigital.co.za'),
  openGraph: {
    title: "Dont Speak Digital | Web Design & Ecommerce Agency South Africa",
    description: "Launch, grow, and scale your brand online with our expert web design and ecommerce services.",
    url: 'https://www.dontspeakdigital.co.za',
    siteName: 'Dont Speak Digital',
    locale: 'en_ZA',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
