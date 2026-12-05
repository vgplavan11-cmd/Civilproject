import type { Metadata, Viewport } from "next";
import { Manrope, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Elite Home | Building Spaces, Elevating Lives.",
  description:
    "Elite Home provides residential and commercial construction solutions focused on quality workmanship, proper planning, reliable materials, and customer satisfaction.",
  keywords:
    "Elite Home, construction company, residential construction, commercial construction, house renovation, interior and exterior work",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body className="min-h-screen w-full max-w-full bg-[#f7f6f3] text-neutral-900 font-sans antialiased selection:bg-neutral-900 selection:text-white">
        <Navbar />

        <div className="min-h-screen w-full max-w-full flex flex-col min-w-0">
          <main className="flex-1 w-full max-w-full min-w-0">{children}</main>
          <Footer />
        </div>

        <WhatsAppButton />
      </body>
    </html>
  );
}
