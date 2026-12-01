"use client";

import Economics from "@/components/economics/Economics";
import AddStock from "@/components/stock/AddStock";
import WatchListSection from "./WatchListSection";
import AddWatchList from "@/components/watchlist/AddWatchList";
import { getAllPortfolios, getStockPortfolio } from "@/services/dashboard";
import type { EconomicsType, StockData } from "@/types/types";
import { useEffect, useRef, useState } from "react";
import { useStockContext } from "@/context/StockContext";
import SafetyOverview from "@/components/stock/SafetyOverview";
import Link from "next/link";

export default function DashboardClient() {
   const { stockData, setStockData, showAddWatchlist, setShowAddWatchlist } = useStockContext();

   const [economics, setEconomics] = useState<EconomicsType>({
      inflation: [{ value: 0 }],
      cpi: [{ value: 0 }],
      unemployment: [{ value: 0 }],
      interest: [{ value: 0 }],
   });

   const [portfolioNames, setPortfolioNames] = useState<StockData[]>([]);
   const [loadingWatchlist, setLoadingWatchlist] = useState(true);
   const [targetReturn] = useState(12);
   const watchlistNameInput = useRef<HTMLInputElement>(null);
   const stockNameInput = useRef<HTMLInputElement>(null);

   useEffect(() => {
      let cancelled = false;

      async function loadWatchlists() {
         try {
            const [portfolio, portfolios] = await Promise.all([getStockPortfolio(), getAllPortfolios()]);
            if (cancelled) return;
            if (portfolio?._id) setStockData(portfolio);
            if (Array.isArray(portfolios)) setPortfolioNames(portfolios);
         } catch (error) {
            console.error("Could not load watchlists:", error);
         } finally {
            if (!cancelled) setLoadingWatchlist(false);
         }
      }

      void loadWatchlists();
      return () => { cancelled = true; };
   }, [setStockData]);

   useEffect(() => {
      if (showAddWatchlist) stockNameInput.current?.focus();
   }, [showAddWatchlist]);

   useEffect(() => {
      if (loadingWatchlist) return;

      switch (window.location.hash) {
         case "#new-watchlist":
            setShowAddWatchlist(false);
            watchlistNameInput.current?.focus();
            break;
         case "#add-stock": {
            const input = stockNameInput.current;
            if (input?.getClientRects().length) input.focus();
            else setShowAddWatchlist(true);
            break;
         }
         case "#watchlist":
            setShowAddWatchlist(false);
            document.getElementById("watchlist")?.focus();
            break;
      }
   }, [loadingWatchlist, setShowAddWatchlist]);

   const showSafetyOverview = (stockData?.watchList?.length ?? 0) > 3;
   const showSafetyPanel = loadingWatchlist || showSafetyOverview;

   return (
      <>
         <div className="relative isolate min-h-screen px-5 pb-8 pt-10">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-main-dark">
               <div className="absolute -inset-24 bg-cover bg-center bg-[url('/images/feature-bg.png')] blur-[15px]" />
            </div>
            <div className="flex flex-wrap items-start justify-between gap-5 md:flex-nowrap">
               <div className="flex flex-1 flex-col gap-5">
                  <Economics economics={economics} setEconomics={setEconomics} targetReturn={targetReturn} activeStock={stockData?.name || ""} setStockData={setStockData} />
                  <AddWatchList
                     portfolioNames={portfolioNames}
                     setPortfolioNames={setPortfolioNames}
                     setStockData={setStockData}
                     nameInputRef={watchlistNameInput}
                  />
               </div>

               <div className={`flex w-full flex-col items-center gap-3 md:min-w-0 md:flex-1 ${showSafetyPanel ? "" : "order-first md:order-none"}`}>
                  {loadingWatchlist ? (
                     <div className="w-full max-w-sm rounded-xl bg-white p-5 text-gray-800 shadow-md">
                        <h3 className="mb-4 text-center text-lg font-bold">Safety Overview</h3>
                        <div role="status" className="flex min-h-24 items-center justify-center">
                           <span aria-hidden="true" className="h-8 w-8 rounded-full border-2 border-yellow-400 border-t-transparent motion-safe:animate-spin" />
                           <span className="sr-only">Loading safety overview</span>
                        </div>
                     </div>
                  ) : showSafetyOverview && (
                     <SafetyOverview stockData={stockData} />
                  )}
                  <p className="w-full max-w-sm rounded-lg bg-[#161616] px-4 py-3 text-center text-sm text-gray-200">
                     Need help getting started?{" "}
                     <Link href="/help" className="rounded-sm font-medium text-yellow-300 underline underline-offset-4 hover:text-yellow-100 focus-visible:outline focus-visible:outline-offset-4">
                        Open the guide
                     </Link>
                  </p>
               </div>

               <div className={`${showAddWatchlist ? "absolute inset-0 z-10 flex flex-col items-center bg-neutral-100 px-5 pt-12" : "hidden"} md:static md:z-auto md:flex md:min-w-0 md:flex-1 md:flex-row md:items-start md:justify-end md:bg-transparent md:p-0`}>
                  {showAddWatchlist && (
                     <button type="button" className="absolute right-5 top-5 rounded px-2 py-1 text-slate-800 hover:bg-slate-200 md:hidden" onClick={() => setShowAddWatchlist(false)}>
                        Close
                     </button>
                  )}
                  <AddStock
                     setStockData={setStockData}
                     stockData={stockData}
                     nameInputRef={stockNameInput}
                     onAdded={() => setShowAddWatchlist(false)}
                  />
               </div>
            </div>
         </div>
         <WatchListSection loading={loadingWatchlist} />
      </>
   );
}
