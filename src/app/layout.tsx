import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { clsx } from "clsx";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DPSA - Premium Interior Contractor Indonesia",
  description: "PT. Dharma Putra Sejahtera Abadi (DPSA) - High-end interior contractor and furniture manufacturer with 30+ years of experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={clsx(inter.variable, playfair.variable)}>
      <body className="font-sans antialiased text-white bg-white">
        {children}
      </body>
    </html>
  );
}
