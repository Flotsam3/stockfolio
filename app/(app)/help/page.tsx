import Link from "next/link";
import GettingStartedCard from "./GettingStartedCard";

export const metadata = { title: "Help | Stockfolio" };

const watchlistFields = [
   {
      name: "Ticker, ISIN and flag",
      description: "The ticker opens the technical analysis guide. The ISIN identifies the security, and the flag reflects the saved country code.",
   },
   {
      name: "Price (USD)",
      description: "The stored stock price in US dollars. Use the circular arrow next to the ticker to refresh the available market data.",
   },
   {
      name: "EPS (USD)",
      description: "Diluted earnings per share over the last twelve months, shown in US dollars.",
   },
   {
      name: "PE Ratio (5y)",
      description: "The average of the saved annual price-to-earnings ratios. A question mark means fewer than five values were used.",
   },
   {
      name: "Fv",
      description: "The estimated current fundamental value per share in US dollars. Stockfolio projects earnings per share five years ahead at the forecast growth rate, applies the average P/E ratio and discounts the result using your target annual return.",
   },
   {
      name: "Safety",
      description: "How far the price is below Fv, expressed as a fraction of Fv.",
   },
];

export default function HelpPage() {
   return (
      <article className="mx-auto max-w-3xl px-5 py-12 text-slate-800">
         <header className="rounded-xl bg-main-dark p-6 text-white sm:p-8">
            <h1 className="text-2xl font-bold sm:text-3xl">Getting started with Stockfolio</h1>
            <p className="mt-3 max-w-prose text-slate-200">
               Build a watchlist for selected stocks and follow them using fundamental data and technical indicators.
            </p>
            <dl className="mt-4 max-w-prose space-y-3 text-sm leading-relaxed text-slate-200">
               <div>
                  <dt className="font-semibold text-white">Fundamental analysis</dt>
                  <dd>
                     Use <strong>Fv</strong> and <strong>Safety</strong> in the dashboard for an initial valuation.
                     In <Link className="font-medium underline" href="/fundamentals">Fundamentals</Link>, select a company from your active watchlist and choose <strong>Update Data</strong> for detailed financial figures.
                     This data fetch uses supported tickers without an exchange prefix.
                  </dd>
               </div>
               <div>
                  <dt className="font-semibold text-white">Technical analysis</dt>
                  <dd>
                     Select a ticker in the dashboard to open instructions for methods such as moving averages and RSI.
                     Choose <strong>Evaluate on Yahoo Finance</strong> to open the chart, select an indicator and evaluate it yourself using the instructions.
                  </dd>
               </div>
            </dl>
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
                  <p className="mt-1">
                     For <strong>Ticker</strong>, use a symbol supported by Stock Analysis so the dashboard can load its data.
                     For listings outside the US, include the exchange prefix, as in <code>CPH:JYSK</code>.
                  </p>
                  <p className="mt-1">
                     For example, enter <strong>Stock</strong> NVIDIA, <strong>Ticker</strong> <code>NVDA</code> and <strong>Country Code</strong> <code>us</code>, then select <strong>Add</strong>.
                     ISIN and financial figures are optional.
                  </p>
               </li>
               <li>
                  <strong>Load stock data.</strong> Select <strong>Reload stock data</strong>, the circular arrow next to the ticker.
                  Available market data appears in the watchlist. The checklist shows a green check after the first successful refresh.
               </li>
            </ol>

            <div className="mt-5 border-t border-slate-200 pt-4 text-sm leading-relaxed">
               <h3 className="font-semibold">Set your target annual return</h3>
               <p className="mt-2">
                  The target annual return is the percentage return you aim for each year. On the dashboard, enter your target under <strong>Annual Target Return</strong> and select <strong>Change</strong> to save it for the active watchlist. Enter <code>8</code> for 8%.
               </p>
               <p className="mt-2">
                  Stockfolio uses your target to convert the projected share value in five years into today&apos;s <strong>Fv</strong>. With the same price and earnings assumptions, a higher target lowers Fv and leaves a smaller margin of safety.
               </p>
               <p className="mt-2">
                  For a historical comparison, the MSCI World Index had an annualized net return of 7.4% in USD from December 29, 2000 to October 30, 2026. Returns for an ETF tracking the index vary with fund costs, currency and period.{" "}
                  <a
                     className="font-medium underline"
                     href="https://www.msci.com/documents/10199/4db922ce-68d2-446d-2f9e-4ed408a9db29#page=1"
                     target="_blank"
                     rel="noopener noreferrer"
                  >
                     MSCI factsheet (PDF)
                  </a>
               </p>
            </div>
         </section>

         <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold">Read your watchlist</h2>
            <dl className="mt-3 divide-y divide-slate-200 text-sm leading-relaxed">
               {watchlistFields.map(({ name, description }) => (
                  <div key={name} className="grid gap-1 py-2 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
                     <dt className="font-semibold">{name}</dt>
                     <dd>{description}</dd>
                  </div>
               ))}
            </dl>

            <h3 className="mt-5 font-semibold">How to read Safety</h3>
            <div className="mt-3 space-y-3 text-sm leading-relaxed">
               <p>
                  With an <strong>Fv</strong> of $100 and a price of $80, the stock row displays <code>0.20</code> and <strong>Safety Overview</strong> displays <code>20%</code>.
               </p>
               <p>
                  Look for a positive value in the <code>0.01</code> to <code>0.99</code> range.
                  As a rule of thumb, <code>0.20</code> or higher can support a decision to buy. Smaller positive margins also appear in green.
                  <code>N/A</code> appears when the inputs are insufficient or the price exceeds Fv.
               </p>
               <p>
                  Fundamental analysis offers an indication of a stock&apos;s valuation and is one factor among many.
                  Future share price gains are never guaranteed.
               </p>
               <p>The star marks stocks you own. Select the lightbulb to see when the entry was created and last refreshed and to edit your personal price target and notes.</p>
               <p>Open <Link className="font-medium underline" href="/exchanges">Exchanges</Link> for market hours.</p>
            </div>
         </section>
      </article>
   );
}
