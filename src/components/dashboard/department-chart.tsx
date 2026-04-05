"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface DeptRevenue {
  name: string;
  value: number;
  color: string;
}

interface DepartmentChartProps {
  data: DeptRevenue[];
}

export function DepartmentChart({ data }: DepartmentChartProps) {
  return (
    <div className="bg-surface-container-low dark:bg-slate-900 shadow-sm rounded-3xl p-8 border border-slate-100 dark:border-slate-800">
      <h4 className="text-sm font-bold text-on-surface dark:text-white mb-6 uppercase tracking-widest">Revenue by Department</h4>
      <div className="space-y-4">
        {data.map((dept) => (
          <div key={dept.name} className="space-y-1">
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-600 dark:text-slate-400">{dept.name}</span>
              <span className="text-primary dark:text-blue-400">${dept.value}k</span>
            </div>
            <div className="h-2 w-full bg-surface-container-high dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-1000" 
                style={{ width: `${(dept.value / 20) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SystemHealth() {
  return (
    <div className="bg-white dark:bg-slate-900 shadow-sm rounded-3xl p-8 border border-slate-100 dark:border-slate-800 flex items-center gap-6">
      <div className="flex-1">
        <h4 className="text-sm font-bold text-on-surface dark:text-white mb-2">System Health</h4>
        <p className="text-xs text-slate-500 mb-4 leading-relaxed">All critical infrastructure systems are performing within optimal parameters.</p>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
          <span className="text-[10px] font-black uppercase text-secondary tracking-widest">Live Syncing</span>
        </div>
      </div>
      <div className="w-24 h-24 rounded-full border-8 border-secondary/20 border-t-secondary flex items-center justify-center relative">
        <span className="text-lg font-black text-secondary">99%</span>
        <div className="absolute inset-0 rounded-full border-8 border-transparent border-t-secondary rotate-[45deg]"></div>
      </div>
    </div>
  );
}
