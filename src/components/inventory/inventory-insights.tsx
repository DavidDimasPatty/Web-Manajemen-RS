"use client";

import React from "react";
import { BarChart4, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";
import { Toast } from "@/lib/swal";

export function InventoryInsights() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pb-12">
      {/* Smart Procurement Insight */}
      <div className="col-span-1 md:col-span-2 bg-gradient-to-br from-tertiary-fixed/30 to-white dark:from-slate-800 dark:to-slate-900 p-8 rounded-[2rem] border border-white dark:border-slate-800 relative overflow-hidden shadow-xl shadow-slate-100 dark:shadow-none transition-all group">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 text-primary rounded-xl group-hover:scale-110 transition-transform">
              <BarChart4 className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-black text-on-tertiary-fixed dark:text-blue-100 uppercase tracking-tighter">Smart Procurement Insight</h3>
          </div>
          <p className="text-on-tertiary-fixed-variant dark:text-slate-400 mt-2 max-w-md font-medium leading-relaxed">
            Based on last month&apos;s surgical schedule, you are projected to run out of <span className="font-extrabold text-primary dark:text-blue-400 underline decoration-primary/30 decoration-2 underline-offset-4 cursor-help">Surgical Kit - Tier 1</span> in 4 days. Automated reorder has been drafted for your approval.
          </p>
          <button 
            onClick={() => Toast.fire({ icon: 'info', title: 'Smart Roster: Surgical Kit reorder draft saved to Procurement module.' })}
            className="mt-8 px-6 py-3 bg-primary text-white font-black rounded-2xl text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
          >
            Review Reorder Draft
          </button>
        </div>
        
        {/* Background icon decoration */}
        <BarChart4 className="absolute -right-8 -bottom-8 w-48 h-48 text-primary/5 dark:text-white/5 rotate-12 transition-transform group-hover:rotate-6 duration-700" />
      </div>

      {/* Sustainable Inventory Card */}
      <div className="col-span-1 bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 flex flex-col justify-center items-center text-center space-y-6 shadow-xl shadow-slate-100/50 dark:shadow-none group hover:translate-y-[-4px] transition-all">
        <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center transition-all group-hover:scale-110 group-hover:rotate-12">
          <Leaf className="w-10 h-10 text-secondary" fill="currentColor" fillOpacity={0.1} />
        </div>
        <div>
          <h4 className="text-lg font-black text-on-surface dark:text-white uppercase tracking-tighter mb-2">Sustainable Inventory</h4>
          <p className="text-xs text-on-surface-variant dark:text-slate-400 font-bold leading-relaxed max-w-[200px] mx-auto opacity-70">92% of current medical waste disposal follows protocol.</p>
        </div>
        <div className="flex items-center gap-1.5 px-4 py-1.5 bg-secondary/5 rounded-full">
           <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse"></span>
           <span className="text-[9px] font-black uppercase text-secondary tracking-widest">Optimized Waste Control</span>
        </div>
      </div>
    </div>
  );
}
