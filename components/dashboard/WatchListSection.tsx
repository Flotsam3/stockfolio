// components/dashboard/WatchListSection.tsx
"use client";

import WatchListPanel from "@/components/watchlist/WatchListPanel";
import { useStockContext } from "@/context/StockContext";

export default function WatchListSection({ loading }: { loading: boolean }) {
  const { stockData, setStockData } = useStockContext();

  if (loading) {
    return (
      <div className="flex flex-col items-center bg-main-dark pb-7">
        <h2 className="mt-4 text-2xl text-white">Loading data...</h2>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center bg-main-dark pb-7">
      <h2 id="watchlist" tabIndex={-1} className="scroll-mt-24 text-center text-white text-3xl pt-8">
        {stockData?.name || ""}
      </h2>
      
      {(() => {
        const firstWatchName = stockData?.watchList?.[0]?.name ?? "";
        return firstWatchName !== "" ? (
          <WatchListPanel 
            watchList={stockData.watchList} 
            stockData={stockData} 
            setStockData={setStockData} 
          />
        ) : (
          <h2 className="text-xl text-white">
            {stockData?.active 
              ? "Add your first stock to the watchlist!" 
              : "Add your first Watchlist!"}
          </h2>
        );
      })()}
    </div>
  );
}
