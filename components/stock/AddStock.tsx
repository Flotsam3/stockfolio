"use client"

import React, { useState, Dispatch, Ref, SetStateAction } from 'react';
import { StockData } from '@/types/types';
import { AddStockType } from '@/types/types';
import { postNewWatchList } from '@/services/dashboard';
import toast, {Toaster} from "react-hot-toast";

export default function AddStock({ setStockData, stockData, nameInputRef, onAdded }: {
    setStockData: Dispatch<SetStateAction<StockData>>;
    stockData: StockData;
    nameInputRef: Ref<HTMLInputElement>;
    onAdded: () => void;
}) {
    const [input, setInput] = useState<AddStockType>({
        name:"",
        ticker:"",
        isin:"",
        country:"",
        rate: null,
        dilutedEps: null,
        growthForecast: null,
        peRatio:""
    });

    const notify = () => toast.error("You need to create a watchlist first!");

    async function handleForm(evt: React.FormEvent<HTMLFormElement>){
        evt.preventDefault();
        try {
            if (!stockData.name) return notify();
            const name = input.name.trim();
            const ticker = input.ticker.trim();
            const country = input.country.trim();
            if (!name || !ticker || !country) return toast.error("Enter a stock name, ticker, and country code.");
            const data = await postNewWatchList({ ...input, name, ticker, country }, stockData.name);
            setStockData(current => current._id === data._id ? data : current);
            setInput({
                name:"",
                ticker:"",
                isin:"",
                country:"",
                rate: null,
                dilutedEps: null,
                growthForecast: null,
                peRatio:""
            })
            onAdded();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not add the stock.");
        }
    }
    
  return (
    <div className='w-64 max-w-full bg-[#161616] text-white rounded-lg'>
        <p className='pl-5 pt-3'>Add To Watchlist</p>
        <form onSubmit={handleForm} className='flex flex-col items-center gap-3 p-3 [&>label>input]:rounded-sm [&>label>input]:outline-none [&>label>input]:p-1 text-sm [&>label>input]:flex [&>label]:flex-col [&>label>input]:w-full [&>label>input]:bg-[#212224] [&>label]:w-full'>
            <label>Stock<span aria-hidden="true" className="ml-1 text-xs">*</span>
                <input id="add-stock" ref={nameInputRef} type="text" name='stock' required placeholder="e.g. NVIDIA" className="scroll-mt-24 focus:ring-2 focus:ring-yellow-400" onChange={(evt)=>setInput({...input, name:evt.target.value})} value={input.name}/>
            </label>
            <label>Ticker<span aria-hidden="true" className="ml-1 text-xs">*</span>
                <input type="text" name='ticker' required placeholder="NVDA or CPH:JYSK" onChange={(evt)=>setInput({...input, ticker:evt.target.value})} value={input.ticker}/>
            </label>
            <label>ISIN
                <input type="text" name='isin' placeholder="12-character code" onChange={(evt)=>setInput({...input, isin:evt.target.value})} value={input.isin}/>
            </label>
            <label>Country Code<span aria-hidden="true" className="ml-1 text-xs">*</span>
                <input type="text" maxLength={2} name='country' required placeholder="e.g. us" onChange={(evt)=>setInput({...input, country:evt.target.value})} value={input.country}/>
            </label>
            <label>Price (USD)
                <input type="number" step="any" name='rate' placeholder="e.g. 125.00" onChange={(evt)=>setInput({...input, rate:evt.target.value === "" ? null : evt.target.valueAsNumber})} value={input.rate ?? ""}/>
            </label>
            <label title='yahoo.com/statistiken/GuV'>Diluted EPS (TTM, USD)
                <input type="number" step="any" name='eps-diluted' placeholder="e.g. 4.25" onChange={(evt)=>setInput({...input, dilutedEps:evt.target.value === "" ? null : evt.target.valueAsNumber})} value={input.dilutedEps ?? ""}/>
            </label>
            <label title='stockanalysis.com/stocks/statistics/Analyst-Forecast'>5-year earnings growth forecast
                <input type="number" step="any" name='growth-forecast' placeholder="e.g. 12.5 for 12.5%" onChange={(evt)=>setInput({...input, growthForecast:evt.target.value === "" ? null : evt.target.valueAsNumber})} value={input.growthForecast ?? ""}/>
            </label>
            <label title='stockanalysis.com/stocks/financials/ratios'>PE Ratio (semicolon separated)
                <input type="text" name='pe-ratio' placeholder="e.g. 15;18;20;22;25" onChange={(evt)=>setInput({...input, peRatio:evt.target.value})} value={input.peRatio}/>
            </label>
            <p className="self-start text-xs text-gray-300">Fields marked with * are required.</p>
            <button type="submit" className='bg-yellow-400 px-4 py-1 text-main-dark rounded-md font-bold hover:bg-white'>Add</button>
        </form>
        <Toaster />
    </div>
  )
}
