import type { Metadata } from "next";
import { IBM_Plex_Serif, Poppins, Coral_Pixels } from "next/font/google";
import "./globals.css";

const serif = IBM_Plex_Serif({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-plex-serif" });
const sans = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });
const pixel = Coral_Pixels({ subsets: ["latin"], weight: "400", variable: "--font-coral-pixels" });

export const metadata: Metadata = {
  title: "Daisy Fernandez-Reyes",
  description: "Daisy's digital design diary (and portfolio)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${pixel.variable}`}>
      <body>{children}</body>
    </html>
  );
}