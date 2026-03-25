import type { Metadata } from "next";
import { Oswald, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "StarLuck Jackpot — Win With the Stars",
  description:
    "The house tracks odds. We track planets. Use cosmic timing to maximize your luck and play smarter with astrological insight.",
  keywords: [
    "astrology",
    "luck",
    "jackpot",
    "planetary timing",
    "zodiac",
    "lucky numbers",
  ],
  openGraph: {
    title: "StarLuck Jackpot — Win With the Stars",
    description: "The house tracks odds. We track planets.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen" style={{ background: "#0d0015" }}>
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
