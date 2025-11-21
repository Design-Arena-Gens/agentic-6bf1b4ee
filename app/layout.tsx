import "./globals.css";
import { IBM_Plex_Sans_KR, Inter } from "next/font/google";
import { ReactNode } from "react";

const ibmPlexSans = IBM_Plex_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata = {
  title: "Night in Korea",
  description: "Immerse yourself in the neon-lit nights and cultural vibrancy of South Korea."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${ibmPlexSans.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
