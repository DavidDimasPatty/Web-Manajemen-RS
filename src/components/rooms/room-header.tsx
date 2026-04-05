"use client";

import React from "react";
import { ListFilter, PlusSquare } from "lucide-react";

interface RoomHeaderProps {
  onAdd: () => void;
}

export function RoomHeader({ onAdd }: RoomHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
      <div>
        <h2 className="text-3xl font-black text-blue-900 dark:text-blue-100 tracking-tight leading-none">Room & Facility Status</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Real-time occupancy and environmental monitoring across wings.</p>
      </div>
      
      <div className="flex gap-3">
        <button className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-800 text-primary dark:text-blue-400 font-bold rounded-xl border border-primary/10 dark:border-slate-700 shadow-sm hover:bg-blue-50 dark:hover:bg-slate-700 transition-all text-sm">
          <ListFilter className="w-4 h-4" />
          Advanced Filters
        </button>
        <button 
          onClick={onAdd}
          className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-primary to-primary-container text-white font-black rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all text-sm"
        >
          <PlusSquare className="w-4 h-4" />
          Assign Room
        </button>
      </div>
    </div>
  );
}
