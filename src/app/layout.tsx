import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BryanYogie BIRD | Premium Exotic Bird Breeder",
  description: "Exotic bird breeder specializing in Murai Batu and Lovebird. Quality breeding, professional care, and passion for wildlife.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebas.variable} ${manrope.variable}`}>
      <body className="antialiased selection:bg-gold selection:text-forest">
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}

