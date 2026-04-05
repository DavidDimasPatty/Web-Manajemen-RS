"use client";

import React from "react";
import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: string;
  trendType?: "up" | "down" | "neutral";
  icon: keyof typeof LucideIcons;
  color: string;
  capLabel?: string;
}

export function StatCard({ 
  label, 
  value, 
  trend, 
  trendType = "neutral", 
  icon, 
  color,
  capLabel 
}: StatCardProps) {
  const Icon = (LucideIcons[icon] || LucideIcons.CircleHelp || LucideIcons.HelpCircle) as React.ElementType;

  return (
    <div className="glass p-5 rounded-3xl hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all cursor-default group flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-3">
        <span className={cn(
          "p-2 rounded-xl transition-transform group-hover:scale-110 shadow-sm",
          color === "primary" && "bg-primary/10 text-primary",
          color === "secondary" && "bg-secondary/10 text-secondary",
          color === "error" && "bg-error/10 text-error",
          color === "blue-900" && "bg-blue-900/10 text-blue-900"
        )}>
          <Icon className="w-5 h-5" />
        </span>
        {trend && (
          <span className={cn(
            "text-[10px] font-bold px-2 py-1 rounded-full",
            trendType === "up" && "text-secondary bg-secondary/10",
            trendType === "down" && "text-error bg-error/10",
            trendType === "neutral" && "text-slate-400 bg-slate-100 dark:bg-slate-800"
          )}>
            {trend}
          </span>
        )}
        {!trend && capLabel && (
          <span className="text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full">
            {capLabel}
          </span>
        )}
      </div>
      <div>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{label}</p>
        <p className="text-2xl font-black text-on-surface dark:text-white transition-all group-hover:translate-x-1">{value}</p>
      </div>
    </div>
  );
}
