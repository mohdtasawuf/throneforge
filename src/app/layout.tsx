import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ThroneForge Studios | A New Era of Chess Begins",
  description: "Premier detailed strategy games. Introducing King's Rebellion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          inter.variable,
          cinzel.variable,
          "antialiased bg-studio-black text-white min-h-screen selection:bg-studio-gold selection:text-black"
        )}
      >
        {children}
      </body>
    </html>
  );
}
