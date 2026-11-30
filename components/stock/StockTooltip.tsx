import { useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Lightbulb } from "lucide-react";
import type { AddStockType } from "@/types/types";
import { formatUsd } from "@/utils/stockMoney";

interface StockTooltipProps {
   stock: AddStockType;
   iconClassName: string;
   dialogOpen: boolean;
   onEdit: () => void;
}

export function StockInfoDates({ stock }: { stock: AddStockType }) {
   return (
      <div className="space-y-1 text-xs text-gray-500">
         <div>Created: {stock.createdAt ? new Date(stock.createdAt).toLocaleString() : "—"}</div>
         <div>Last refresh: {stock.lastDataRefresh ? new Date(stock.lastDataRefresh).toLocaleString() : "—"}</div>
      </div>
   );
}

export default function StockTooltip({ stock, iconClassName, dialogOpen, onEdit }: StockTooltipProps) {
   const tooltipId = useId();
   const triggerRef = useRef<HTMLButtonElement>(null);
   const tooltipRef = useRef<HTMLDivElement>(null);
   const [hovered, setHovered] = useState(false);
   const [focused, setFocused] = useState(false);
   const visible = !dialogOpen && (hovered || focused);

   useLayoutEffect(() => {
      const trigger = triggerRef.current;
      const tooltip = tooltipRef.current;
      if (!visible || !trigger || !tooltip) return;

      const updatePosition = () => {
         const { clientWidth, clientHeight } = document.documentElement;
         const anchor = trigger.getBoundingClientRect();
         if (anchor.bottom <= 0 || anchor.top >= clientHeight) {
            tooltip.style.visibility = "hidden";
            return;
         }

         const spacing = 8;
         const above = anchor.top - spacing * 2;
         const below = clientHeight - anchor.bottom - spacing * 2;
         const placeAbove = above > below;
         const width = Math.min(256, clientWidth - spacing * 2);
         const centeredLeft = anchor.left + (anchor.width - width) / 2;
         tooltip.style.width = `${width}px`;
         tooltip.style.left = `${Math.max(spacing, Math.min(centeredLeft, clientWidth - width - spacing))}px`;
         tooltip.style.top = placeAbove ? "auto" : `${anchor.bottom + spacing}px`;
         tooltip.style.bottom = placeAbove ? `${clientHeight - anchor.top + spacing}px` : "auto";
         tooltip.style.maxHeight = `${Math.max(0, above, below)}px`;
         tooltip.style.visibility = "visible";
      };

      const dismissOnEscape = (event: KeyboardEvent) => {
         if (event.key !== "Escape") return;
         setHovered(false);
         setFocused(false);
      };

      updatePosition();
      window.addEventListener("resize", updatePosition);
      window.addEventListener("scroll", updatePosition, true);
      window.addEventListener("keydown", dismissOnEscape);
      return () => {
         window.removeEventListener("resize", updatePosition);
         window.removeEventListener("scroll", updatePosition, true);
         window.removeEventListener("keydown", dismissOnEscape);
      };
   }, [visible]);

   const target = stock.targetPrice;
   return (
      <>
         <button
            ref={triggerRef}
            type="button"
            className="flex ml-1 hover:opacity-70"
            aria-label={`Edit info for ${stock.ticker}`}
            aria-haspopup="dialog"
            aria-describedby={visible ? tooltipId : undefined}
            onPointerEnter={event => {
               if (event.pointerType !== "touch") setHovered(true);
            }}
            onPointerLeave={() => setHovered(false)}
            onFocus={event => setFocused(event.currentTarget.matches(":focus-visible"))}
            onBlur={() => setFocused(false)}
            onClick={() => {
               setHovered(false);
               setFocused(false);
               onEdit();
            }}
         >
            <Lightbulb aria-hidden size={18} className={iconClassName} />
         </button>
         {visible && createPortal(
            <div
               ref={tooltipRef}
               id={tooltipId}
               role="tooltip"
               className="pointer-events-none fixed z-50 space-y-2 overflow-hidden rounded border border-gray-300 bg-white p-2 text-xs text-gray-800 shadow-lg"
            >
               <StockInfoDates stock={stock} />
               {target != null && target > 0 && <div className="font-semibold text-blue-600">Personal target {formatUsd(target)}</div>}
               {stock.info && <div className="whitespace-pre-wrap break-words">{stock.info}</div>}
            </div>,
            document.body,
         )}
      </>
   );
}
