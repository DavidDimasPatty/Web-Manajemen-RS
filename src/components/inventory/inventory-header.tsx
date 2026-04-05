"use client";

import React from "react";
import { Download, Plus } from "lucide-react";

interface InventoryHeaderProps {
  onAdd: () => void;
  onExport: () => void;
}

export function InventoryHeader({ onAdd, onExport }: InventoryHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
      <div>
        <h2 className="text-3xl font-black text-blue-900 dark:text-blue-100 tracking-tight">Inventory & Supplies</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Real-time stock monitoring and procurement oversight.</p>
      </div>
      
      <div className="flex gap-3">
        <button 
          onClick={onExport}
          className="px-5 py-2.5 bg-secondary-container dark:bg-slate-800 text-on-secondary-container dark:text-blue-400 font-bold rounded-xl flex items-center gap-2 hover:bg-secondary/10 transition-all transition-colors"
        >
          <Download className="w-4 h-4" />
          Export Report
        </button>
        <button 
          onClick={onAdd}
          className="px-5 py-2.5 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          New Purchase Order
        </button>
      </div>
    </div>
  );
}
