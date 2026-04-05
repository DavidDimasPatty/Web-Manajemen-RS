"use client";

import React, { useState } from "react";
import { api } from "@/lib/api-client";
import { Loader2 } from "lucide-react";
import { Toast } from "@/lib/swal";

interface RoomFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export function RoomForm({ onSuccess, onCancel }: RoomFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    number: "",
    wing: "North",
    level: "1",
    department: "General Medicine",
    type: "General Ward",
    status: "Available"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/rooms", formData);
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
        <div>
          <label className={labelClasses}>Room Number</label>
          <input 
            required
            className={inputClasses}
            placeholder="e.g. 101-A"
            value={formData.number}
            onChange={e => setFormData({...formData, number: e.target.value})}
          />
        </div>
        <div>
          <label className={labelClasses}>Wing</label>
          <select 
            className={inputClasses}
            value={formData.wing}
            onChange={e => setFormData({...formData, wing: e.target.value})}
          >
            <option>North</option>
            <option>East</option>
            <option>West</option>
            <option>South</option>
            <option>ICU Central</option>
          </select>
        </div>
        <div>
          <label className={labelClasses}>Floor</label>
          <input 
            required
            className={inputClasses}
            placeholder="e.g. 1"
            value={formData.level}
            onChange={e => setFormData({...formData, level: e.target.value})}
          />
        </div>
        <div>
          <label className={labelClasses}>Room Type</label>
          <select 
            className={inputClasses}
            value={formData.type}
            onChange={e => setFormData({...formData, type: e.target.value})}
          >
            <option>General Ward</option>
            <option>Private Suite</option>
            <option>ICU</option>
            <option>Operating Room</option>
          </select>
        </div>
        <div className="col-span-2">
          <label className={labelClasses}>Department</label>
          <select 
            className={inputClasses}
            value={formData.department}
            onChange={e => setFormData({...formData, department: e.target.value})}
          >
            <option>General Medicine</option>
            <option>Cardiology</option>
            <option>Surgery</option>
            <option>Pediatrics</option>
            <option>Critical Care</option>
          </select>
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
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Register Facility"}
        </button>
      </div>
    </form>
  );
}
