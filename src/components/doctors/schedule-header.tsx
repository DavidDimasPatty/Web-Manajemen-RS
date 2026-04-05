"use client";

import React from "react";
import { Calendar as CalendarIcon, Plus } from "lucide-react";

interface ScheduleHeaderProps {
  onAdd: () => void;
}

export function ScheduleHeader({ onAdd }: ScheduleHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
      <div>
        <h2 className="text-3xl font-black text-blue-900 dark:text-blue-100 tracking-tight mb-2">Doctor Schedules</h2>
        <p className="text-slate-500 dark:text-slate-400 flex items-center gap-2 font-medium">
          <CalendarIcon className="w-4 h-4 text-primary" />
          Week of October 23 - 29, 2023
        </p>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="flex bg-surface-container dark:bg-slate-800 rounded-xl p-1">
          <button className="px-4 py-2 text-sm font-bold rounded-lg bg-white dark:bg-slate-700 shadow-sm text-primary dark:text-blue-400 transition-all">Week</button>
          <button className="px-4 py-2 text-sm font-medium rounded-lg text-slate-500 hover:text-primary transition-all">Month</button>
        </div>
        
        <button 
          onClick={onAdd}
          className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-primary/20"
        >
          <Plus className="w-4 h-4" />
          New Shift
        </button>
      </div>
    </div>
  );
}
