"use client";

import React, { useState, useEffect } from "react";
import { api } from "@/lib/api-client";
import { Loader2 } from "lucide-react";
import { Doctor } from "@/types/api";
import { Toast } from "@/lib/swal";

interface ShiftFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export function ShiftForm({ onSuccess, onCancel }: ShiftFormProps) {
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [formData, setFormData] = useState({
    doctorId: "",
    day: "Mon",
    startTime: "08:00",
    endTime: "16:00",
    type: "ward", // surgery, ward, opd, etc.
    top: 60, // visual position
    height: 120 // visual duration
  });

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const data = await api.get<Doctor[]>('/doctors');
        setDoctors(data);
        if (data.length > 0) setFormData(prev => ({...prev, doctorId: data[0].id}));
      } catch (err) {
        console.error("Failed to fetch doctors:", err);
      }
    }
    fetchDoctors();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/shifts", formData);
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
          <label className={labelClasses}>Select Practitioner</label>
          <select 
            required
            className={inputClasses}
            value={formData.doctorId}
            onChange={e => setFormData({...formData, doctorId: e.target.value})}
          >
            {doctors.map(doc => (
              <option key={doc.id} value={doc.id}>{doc.name} - {doc.role}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClasses}>Day</label>
          <select 
            className={inputClasses}
            value={formData.day}
            onChange={e => setFormData({...formData, day: e.target.value})}
          >
            <option>Mon</option>
            <option>Tue</option>
            <option>Wed</option>
            <option>Thu</option>
            <option>Fri</option>
            <option>Sat</option>
            <option>Sun</option>
          </select>
        </div>
        <div>
          <label className={labelClasses}>Shift Type</label>
          <select 
            className={inputClasses}
            value={formData.type}
            onChange={e => setFormData({...formData, type: e.target.value})}
          >
            <option value="ward">Ward Rounds</option>
            <option value="surgery">Surgery</option>
            <option value="opd">Outpatient</option>
            <option value="emergency">Emergency</option>
          </select>
        </div>
        <div>
          <label className={labelClasses}>Start Time</label>
          <input 
            type="time"
            className={inputClasses}
            value={formData.startTime}
            onChange={e => setFormData({...formData, startTime: e.target.value})}
          />
        </div>
        <div>
          <label className={labelClasses}>End Time</label>
          <input 
            type="time"
            className={inputClasses}
            value={formData.endTime}
            onChange={e => setFormData({...formData, endTime: e.target.value})}
          />
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button 
          type="button"
          onClick={onCancel}
          className="flex-1 px-6 py-4 bg-slate-100 dark:bg-slate-800 text-slate-500 font-black rounded-2xl hover:bg-slate-200 transition-all uppercase tracking-tighter text-xs"
        >
          Discard
        </button>
        <button 
          type="submit"
          disabled={loading}
          className="flex-3 px-6 py-4 bg-primary text-white font-black rounded-2xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 uppercase tracking-tighter text-xs"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Publish Shift"}
        </button>
      </div>
    </form>
  );
}
