import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface KpiStatItem {
  label: string;
  value: string;
  delta: string;
  sub?: string;
  isPositive?: boolean;
  accent?: boolean;
}

interface KpiStatGridProps {
  items: KpiStatItem[];
  onStatClick?: (label: string) => void;
}

/**
 * Shared editorial KPI card grid used across all dashboard tabs.
 * Wraps cleanly at narrow mobile widths so labels and badges never overlap or clip.
 */
export function KpiStatGrid({ items, onStatClick }: KpiStatGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
      {items.map((stat, i) => {
        const positive = stat.isPositive !== false;
        return (
          <div
            key={i}
            onClick={() => onStatClick?.(stat.label)}
            className={cn(
              "group relative p-2.5 sm:p-4 rounded-xl border transition-all duration-200 cursor-pointer min-w-0",
              stat.accent
                ? "bg-white border-emerald-500/35 shadow-[0_2px_12px_-2px_rgba(16,185,129,0.12)] hover:border-emerald-500/60"
                : "bg-white border-zinc-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-zinc-300"
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
              <span className="text-[11px] sm:text-xs font-medium text-zinc-500 leading-tight">
                {stat.label}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 text-[10px] sm:text-[11px] font-semibold px-1.5 py-0.5 rounded-md tabular-nums shrink-0",
                  positive ? "text-emerald-700 bg-emerald-50" : "text-rose-700 bg-rose-50"
                )}
              >
                {positive ? (
                  <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                ) : (
                  <ArrowDownRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                )}
                {stat.delta}
              </span>
            </div>
            <div className="text-lg sm:text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums">
              {stat.value}
            </div>
            {stat.sub && (
              <div className="text-[10px] sm:text-[11px] text-zinc-400 mt-1 leading-tight">
                {stat.sub}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
