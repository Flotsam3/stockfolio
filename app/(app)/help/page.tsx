import Link from "next/link";
import GettingStartedCard from "./GettingStartedCard";

export const metadata = { title: "Help | Stockfolio" };

export default function HelpPage() {
   return (
      <article className="mx-auto max-w-3xl px-5 py-12 text-slate-800">
         <header className="rounded-xl bg-main-dark p-6 text-white sm:p-8">
            <h1 className="text-2xl font-bold sm:text-3xl">Getting started with Stockfolio</h1>
            <p className="mt-3 max-w-prose text-slate-200">
               Build a watchlist to track stocks, load fresh market data and compare prices with your own valuation assumptions.
            </p>
            <Link href="/dashboard" className="mt-5 inline-block rounded-md bg-yellow-400 px-4 py-2 text-sm font-semibold text-main-dark hover:bg-yellow-300">
               Open the dashboard
            </Link>
         </header>

         <GettingStartedCard />

         <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold">Add your first stock</h2>
            <ol className="mt-4 list-decimal space-y-4 pl-5 text-sm leading-relaxed">
               <li>
                  <strong>Create a watchlist.</strong> In the dashboard, give it a name under <strong>New Watchlist</strong> and select <strong>Create</strong>.
               </li>
               <li>
                  <strong>Add a stock.</strong> Open <strong>Add To Watchlist</strong> on the dashboard or choose <strong>Add Stock</strong> in the mobile menu.
                  For example, enter <strong>Stock</strong> NVIDIA, <strong>Ticker</strong> <code>NVDA</code> and <strong>Country Code</strong> <code>us</code>, then select <strong>Add</strong>.
                  ISIN and financial figures are optional.
               </li>
               <li>
                  <strong>Load stock data.</strong> Select <strong>Reload stock data</strong>, the circular arrow next to the ticker.
                  Available market data appears in the watchlist. The checklist shows a green check after the first successful refresh.
               </li>
            </ol>
         </section>

         <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold">Read your watchlist</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed">
               <p>Select the ticker for the stock details. The star marks stocks you own, and the lightbulb opens your notes, personal price target and refresh date.</p>
               <p><strong>Fv</strong> is Stockfolio’s value estimate. It uses earnings per share, forecast earnings growth, the average historical P/E and your target annual return. <strong>Safety</strong> measures how far the price is below that estimate.</p>
               <p>Open <Link className="font-medium underline" href="/fundamentals">Fundamentals</Link> for company financials or <Link className="font-medium underline" href="/exchanges">Exchanges</Link> for market hours.</p>
            </div>
         </section>
      </article>
   );
}
