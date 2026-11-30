"use client";

import Link from "next/link";
import { Circle, CircleCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { getStockPortfolio } from "@/services/dashboard";
import type { StockData } from "@/types/types";

const actionClass = "mt-2 inline-block rounded-md bg-yellow-400 px-3 py-1.5 text-sm font-semibold text-main-dark hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300";

export default function GettingStartedCard() {
   const [watchlist, setWatchlist] = useState<StockData | null | "loading" | "unavailable">("loading");

   useEffect(() => {
      let cancelled = false;
      void getStockPortfolio().then(portfolio => {
         if (cancelled) return;
         const validPortfolio = portfolio?._id && Array.isArray(portfolio.watchList);
         setWatchlist(portfolio === null || validPortfolio ? portfolio : "unavailable");
      });
      return () => { cancelled = true; };
   }, []);

   const activeWatchlist = typeof watchlist === "object" ? watchlist : null;
   const stocks = activeWatchlist?.watchList ?? [];
   const steps = [
      {
         title: "Create a watchlist",
         description: "Give your watchlist a name.",
         completed: Boolean(activeWatchlist),
         href: "/dashboard#new-watchlist",
         action: "Go to New Watchlist",
      },
      {
         title: "Add your first stock",
         description: "Enter the name, ticker and country code.",
         completed: stocks.length > 0,
         href: "/dashboard#add-stock",
         action: "Open Add Stock",
      },
      {
         title: "Load stock data",
         description: "Use the refresh button beside a ticker.",
         completed: stocks.some(stock => Boolean(stock.lastDataRefresh)),
         href: "/dashboard#watchlist",
         action: "Go to watchlist",
      },
   ];
   const nextStep = steps.find(step => !step.completed);

   return (
      <section id="getting-started" aria-labelledby="getting-started-title" aria-busy={watchlist === "loading"} className="mt-6 scroll-mt-24 rounded-xl border border-white/15 bg-[#161616] p-4 text-white shadow-lg sm:p-5">
         <h2 id="getting-started-title" className="text-lg font-semibold">Your progress</h2>
         {watchlist === "loading" ? (
            <p role="status" className="mt-3 text-sm text-gray-300">Loading your progress…</p>
         ) : watchlist === "unavailable" ? (
            <p role="status" className="mt-3 text-sm text-gray-300">Could not load your progress.</p>
         ) : (
            <ol className="mt-3 grid gap-2 sm:grid-cols-3">
               {steps.map(step => {
                  const isNext = step === nextStep;
                  const Icon = step.completed ? CircleCheck : Circle;
                  return (
                     <li key={step.title} aria-current={isNext ? "step" : undefined} className={`flex items-start gap-2.5 rounded-lg border p-3 ${isNext ? "border-yellow-400/60 bg-yellow-400/10" : "border-white/10 bg-white/5"}`}>
                        <Icon aria-hidden="true" size={18} className={`mt-0.5 shrink-0 ${step.completed ? "text-green-400" : isNext ? "text-yellow-300" : "text-gray-400"}`} />
                        <div>
                           <h3 className="text-sm font-semibold">
                              {step.title}
                              <span className="sr-only"> {step.completed ? "Completed" : "Pending"}</span>
                           </h3>
                           <p className="mt-1 text-xs text-gray-300">{step.description}</p>
                           {isNext && <Link href={step.href} scroll={false} className={actionClass}>{step.action}</Link>}
                        </div>
                     </li>
                  );
               })}
            </ol>
         )}
      </section>
   );
}
