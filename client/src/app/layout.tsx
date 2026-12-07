import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./provider";

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans'
});

export const metadata: Metadata = {
  title: "StockX: Sneakers, Streetwear, Trading card, Handbags, Watch",
  description: "Discover and explore a marketplace for sneakers, streetwear, trading cards, handbags, and watches. Browse products, place bids, and find your next favorite item.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
