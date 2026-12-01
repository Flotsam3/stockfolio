import React from 'react';
import "../globals.css";
import Navigation from "@/components/navigation/Navigation";
import SiteFooter from "@/components/navigation/SiteFooter";
import { StockProvider } from "../../context/StockContext";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <StockProvider>
      <div className="flex min-h-screen flex-col">
        <Navigation />
        <main className="flex-1 bg-neutral-100 pt-16">
          {children}
        </main>
        <SiteFooter />
      </div>
    </StockProvider>
  );
}
