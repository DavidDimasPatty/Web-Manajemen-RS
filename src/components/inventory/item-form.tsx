"use client";

import React, { useState } from "react";
import { api } from "@/lib/api-client";
import { Loader2 } from "lucide-react";
import { Toast } from "@/lib/swal";

interface ItemFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export function ItemForm({ onSuccess, onCancel }: ItemFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    sku: `SKU-${Math.floor(Math.random() * 10000)}`,
    name: "",
    category: "Critical Supplies",
    stockLevel: 0,
    maxStock: 100,
    status: "Stable"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/inventory", formData);
      onSuccess();
    } catch (err: any) {
      Toast.fire({ icon: 'error', title: `Error: ${err.message}` });
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm font-bold text-on-surface dark:text-white focus:ring-2 focus:ring-primary/20 transition-all";
  const labelClasses = "text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block ml-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className={labelClasses}>Item Name</label>
          <input 
            required
            className={inputClasses}
            placeholder="e.g. Surgical Gloves (Large)"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div>
          <label className={labelClasses}>SKU (Auto-generated)</label>
          <input disabled className={cn(inputClasses, "opacity-50")} value={formData.sku} />
        </div>
        <div>
          <label className={labelClasses}>Category</label>
          <select 
            className={inputClasses}
            value={formData.category}
            onChange={e => setFormData({...formData, category: e.target.value})}
          >
            <option>Critical Supplies</option>
            <option>Medications</option>
            <option>Equipment</option>
            <option>General Supplies</option>
          </select>
        </div>
        <div>
          <label className={labelClasses}>Current Stock</label>
          <input 
            type="number"
            className={inputClasses}
            value={formData.stockLevel}
            onChange={e => setFormData({...formData, stockLevel: parseInt(e.target.value)})}
          />
        </div>
        <div>
          <label className={labelClasses}>Max Capacity</label>
          <input 
            type="number"
            className={inputClasses}
            value={formData.maxStock}
            onChange={e => setFormData({...formData, maxStock: parseInt(e.target.value)})}
          />
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button 
          type="button"
          onClick={onCancel}
          className="flex-1 px-6 py-4 bg-slate-100 dark:bg-slate-800 text-slate-500 font-black rounded-2xl hover:bg-slate-200 transition-all uppercase tracking-tighter text-xs"
        >
          Cancel
        </button>
        <button 
          type="submit"
          disabled={loading}
          className="flex-3 px-6 py-4 bg-primary text-white font-black rounded-2xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 uppercase tracking-tighter text-xs"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Confirm Order"}
        </button>
      </div>
    </form>
  );
}

// Helper for cn (simplified for this file if utils is not imported correctly)
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
