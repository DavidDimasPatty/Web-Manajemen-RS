"use client";

import React from "react";
import { ChevronRight, ListFilter, UserPlus } from "lucide-react";

interface PatientHeaderProps {
  onAdd: () => void;
  onExport: () => void;
}

export function PatientHeader({ onAdd, onExport }: PatientHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
      <div>
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-3">
          <span>Clinical Ethereal</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-primary dark:text-blue-400 font-bold uppercase tracking-tighter">Patient Management</span>
        </nav>
        <h2 className="text-3xl font-black text-blue-900 dark:text-blue-100 tracking-tight leading-none">Patient Directory</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Real-time status tracking for active and historic clinical records.</p>
      </div>
      
      <div className="flex items-center gap-3">
        <button 
          onClick={onExport}
          className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-highest dark:bg-slate-800 text-on-surface-variant dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-sm shadow-sm"
        >
          <ListFilter className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
        <button 
          onClick={onAdd}
          className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-primary to-primary-container text-white font-black rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all text-sm"
        >
          <UserPlus className="w-4 h-4" />
          <span>Admit Patient</span>
        </button>
      </div>
    </div>
  );
}
