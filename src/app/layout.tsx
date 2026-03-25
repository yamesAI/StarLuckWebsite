import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@100..900&family=JetBrains+Mono:wght@100..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen" style={{ background: "#0d0015" }}>
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
