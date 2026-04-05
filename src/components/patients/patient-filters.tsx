"use client";

import React from "react";
import { SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export function PatientFilters() {
  const filters = [
    { label: "All Patients (1,284)", active: true, color: "primary" },
    { label: "Admitted (42)", active: false, color: "secondary" },
    { label: "Discharged (948)", active: false, color: "slate" },
    { label: "Pending (12)", active: false, color: "error" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3 mb-8 px-2">
      {filters.map((filter) => (
        <button 
          key={filter.label} 
          className={cn(
            "px-6 py-2 rounded-full text-xs font-black transition-all hover:scale-105 active:shadow-inner shadow-sm",
            filter.active 
              ? "bg-primary text-white" 
              : filter.color === "secondary" 
                ? "bg-secondary/10 text-secondary hover:bg-secondary/20" 
                : filter.color === "error" 
                  ? "bg-error/10 text-error hover:bg-error/20" 
                  : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700"
          )}
        >
          {filter.label}
        </button>
      ))}
      <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-3 self-center hidden sm:block"></div>
      <button className="flex items-center gap-2 text-xs font-black text-primary dark:text-blue-400 px-3 hover:underline">
        <SlidersHorizontal className="w-4 h-4" />
        <span>Advanced Search</span>
      </button>
    </div>
  );
}
