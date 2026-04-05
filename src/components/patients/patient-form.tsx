"use client";

import React, { useState, useEffect } from "react";
import { api } from "@/lib/api-client";
import { Loader2 } from "lucide-react";
import { Room } from "@/types/api";
import { Toast } from "@/lib/swal";

interface PatientFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export function PatientForm({ onSuccess, onCancel }: PatientFormProps) {
  const [loading, setLoading] = useState(false);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    age: 25,
    gender: "Male",
    patientId: `PT-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000)}`,
    department: "General Medicine",
    roomNo: "",
    status: "Pending"
  });

  useEffect(() => {
    async function fetchRooms() {
      try {
        const data = await api.get<Room[]>('/rooms');
        setRooms(data.filter(r => r.status === 'Available'));
      } catch (err) {
        console.error("Failed to fetch rooms:", err);
      }
    }
    fetchRooms();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // If room is selected, check if it exists in the payload or logic
      await api.post("/patients", formData);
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
          <label className={labelClasses}>Full Name</label>
          <input 
            required
            className={inputClasses}
            placeholder="e.g. John Doe"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div>
          <label className={labelClasses}>Age</label>
          <input 
            type="number"
            required
            className={inputClasses}
            value={formData.age}
            onChange={e => setFormData({...formData, age: parseInt(e.target.value)})}
          />
        </div>
        <div>
          <label className={labelClasses}>Gender</label>
          <select 
            className={inputClasses}
            value={formData.gender}
            onChange={e => setFormData({...formData, gender: e.target.value})}
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className={labelClasses}>Patient ID (Auto)</label>
          <input disabled className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-900 border-none rounded-xl text-sm font-bold opacity-50" value={formData.patientId} />
        </div>
        <div>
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
            <option>ICU</option>
          </select>
        </div>
        <div className="col-span-2">
          <label className={labelClasses}>Assign Room (Optional)</label>
          <select 
            className={inputClasses}
            value={formData.roomNo}
            onChange={e => setFormData({...formData, roomNo: e.target.value, status: e.target.value ? 'Admitted' : 'Pending'})}
          >
            <option value="">No Room - Stay in Queue</option>
            {rooms.map(room => (
              <option key={room.id} value={room.number}>
                Room {room.number} - {room.wing} ({room.type})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <button 
          type="button"
          onClick={onCancel}
          className="flex-1 px-6 py-4 bg-slate-100 dark:bg-slate-800 text-slate-500 font-black rounded-2xl hover:bg-slate-200 transition-all uppercase tracking-tighter text-xs"
        >
          Cancel Admission
        </button>
        <button 
          type="submit"
          disabled={loading}
          className="flex-3 px-6 py-4 bg-primary text-white font-black rounded-2xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 uppercase tracking-tighter text-xs"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Complete Intake"}
        </button>
      </div>
    </form>
  );
}
