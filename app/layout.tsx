import type { Metadata } from "next";
import localFont from "next/font/local";
import { connection } from "next/server";
import "./globals.css";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import "./cookie-consent.css";
import { CookieConsent } from "@/components/navigation/PrivacySettings";
import { Providers } from "./providers";

const geistSans = localFont({
   src: "../fonts/GeistVF.woff",
   variable: "--font-geist-sans",
   weight: "100 900",
});
const geistMono = localFont({
   src: "../fonts/GeistMonoVF.woff",
   variable: "--font-geist-mono",
   weight: "100 900",
});

export const metadata: Metadata = {
   title: "Stockfolio - Stock Watchlists & Investment Analysis",
   description:
      "Create personalized stock watchlists, track market trends, and explore technical and fundamental data to support informed investment decisions.",
   icons: {
      icon: [{ url: "/favicon.ico" }, { url: "/favicon.png", type: "image/png" }],
   },
};

export default async function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   // Next.js applies the Proxy-generated CSP nonce while rendering each request.
   await connection();

   return (
      <html lang="en">
         <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
            <Providers>{children}</Providers>
            <CookieConsent />
         </body>
      </html>
   );
}
