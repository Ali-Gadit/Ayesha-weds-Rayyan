import type { Metadata } from "next";
import {
  Alex_Brush,
  Cormorant_Garamond,
  Montserrat,
  Scheherazade_New,
} from "next/font/google";
import "./globals.css";
import { WEDDING_DATA } from "@/data/wedding";

const alexBrush = Alex_Brush({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const scheherazade = Scheherazade_New({
  weight: ["400", "700"],
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${WEDDING_DATA.couple.bride} & ${WEDDING_DATA.couple.groom} — Wedding Invitation`,
  description: `You are warmly invited to celebrate the wedding of ${WEDDING_DATA.couple.bride} & ${WEDDING_DATA.couple.groom} on ${WEDDING_DATA.dateSummary}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${alexBrush.variable} ${cormorant.variable} ${montserrat.variable} ${scheherazade.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/couple-cutout.webp"
          type="image/webp"
        />
      </head>
      <body className="antialiased selection:bg-[#E6C687]/30 selection:text-[#FFF3D6]">
        {children}
      </body>
    </html>
  );
}
