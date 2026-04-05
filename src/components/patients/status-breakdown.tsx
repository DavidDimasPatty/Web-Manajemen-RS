"use client";

import { useState, useEffect } from "react";
import { Stethoscope, LogOut, Clock, Plus, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api-client";
import { Patient, Room } from "@/types/api";

interface StatusBreakdownProps {
  refreshTrigger?: number;
  onAdd?: () => void;
}

export function StatusBreakdown({ refreshTrigger, onAdd }: StatusBreakdownProps) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [patientData, roomData] = await Promise.all([
          api.get<Patient[]>('/patients'),
          api.get<Room[]>('/rooms')
        ]);
        setPatients(patientData);
        setRooms(roomData);
      } catch (err) {
        console.error("Failed to fetch breakdown data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [refreshTrigger]);

  const admittedCount = patients.filter(p => p.status === 'Admitted').length;
  const dischargedCount = patients.filter(p => p.status === 'Discharged').length;
  const pendingCount = patients.filter(p => p.status === 'Pending').length;
  
  const occupiedRooms = rooms.filter(r => r.status === 'Occupied').length;
  const totalRooms = rooms.length;
  const wardCapacity = totalRooms > 0 ? (occupiedRooms / totalRooms * 100).toFixed(0) : 0;

  if (loading) {
    return (
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map(i => (
          <div key={i} className="p-8 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Live Status Card */}
      <div className="p-8 bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col group hover:translate-y-[-4px] transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <div className="p-3 bg-secondary/10 text-secondary rounded-2xl group-hover:scale-110 transition-transform">
            <Stethoscope className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-black text-slate-300 dark:text-slate-500 uppercase tracking-widest">Live Status</span>
        </div>
        <h3 className="text-3xl font-black text-on-surface dark:text-white leading-none">{admittedCount} Patients</h3>
        <p className="text-xs font-bold text-slate-500 mt-2">Currently Admitted</p>
        <div className="mt-6 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner">
          <div 
            className="h-full bg-secondary rounded-full shadow-[0_0_8px_rgba(0,106,106,0.5)] transition-all duration-1000" 
            style={{ width: `${wardCapacity}%` }}
          ></div>
        </div>
        <p className="text-[10px] text-secondary font-black uppercase tracking-tighter mt-3 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse"></span>
          {wardCapacity}% Ward Capacity
        </p>
      </div>

      {/* Daily Trend Card */}
      <div className="p-8 bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col group hover:translate-y-[-4px] transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <div className="p-3 bg-primary/10 text-primary rounded-2xl group-hover:scale-110 transition-transform">
            <LogOut className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-black text-slate-300 dark:text-slate-500 uppercase tracking-widest">Historical Status</span>
        </div>
        <h3 className="text-3xl font-black text-on-surface dark:text-white leading-none">{dischargedCount} Discharged</h3>
        <p className="text-xs font-bold text-slate-500 mt-2">Total records tracked</p>
        <div className="mt-6 flex items-end gap-1.5 h-8">
          <div className="w-3 h-3 bg-primary/10 rounded-t-lg"></div>
          <div className="w-3 h-5 bg-primary/30 rounded-t-lg"></div>
          <div className="w-3 h-4 bg-primary/20 rounded-t-lg"></div>
          <div className="w-3 h-8 bg-primary rounded-t-lg shadow-[0_0_8px_rgba(0,93,182,0.3)]"></div>
          <div className="w-3 h-6 bg-primary/60 rounded-t-lg"></div>
          <div className="w-3 h-7 bg-primary/80 rounded-t-lg"></div>
        </div>
        <p className="text-[10px] text-primary dark:text-blue-400 font-black uppercase tracking-tighter mt-3">Updated just now</p>
      </div>

      {/* Action Required Card */}
      <div className="p-8 bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col group hover:translate-y-[-4px] transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <div className="p-3 bg-error/10 text-error rounded-2xl group-hover:scale-110 transition-transform">
            <Clock className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-black text-slate-300 dark:text-slate-500 uppercase tracking-widest">Action Required</span>
        </div>
        <h3 className="text-3xl font-black text-on-surface dark:text-white leading-none">{pendingCount} Intake</h3>
        <p className="text-xs font-bold text-slate-500 mt-2">Pending admission</p>
        <div className="mt-6 flex -space-x-3">
          {[
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDfs5YE0N5GGQGUVNzPVKC388xa9H9qczRU1MFWlqUEn9d7-jT82-FeiJGbQcfimUB126VMgZVXlHn3rfGWy2mo3vucDobP-GcIEMTajhP7FQl9FujKZ2duOgRjvelXu3Ov2ADI4f9_ofysgMK0ckFUOShuWqim77gXtTScmsZj4pB-jlUsYOu_nDFqQflz2csoG-q2Y8XTC54qGgMzXYtoB715lboYQxZlPzFOPyiF8aRwwYufOriWCLOhMmSATdYX28vPwBCrjic",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuANa9PzMhlG17LT_LMBJL7w5lrxLYZhAOJu-vEdz2yuDkbrOJ2R5ojC0w5bGG9vBf7MWAnWHymsNLdhcuP73IKIxYgYYanAmdjvUafxPCAKlDLoF6DoFid-nFlfXoP59dWLQ4GfXaniYq5yQo-EnVa1W5qHEclP30MnIDQnIYUlqOhpy4RH2EP3MP0MAQA2x1zAOJkQHlB7i3rq60TjOsQZea2Wc-HYWVXz72W4aFNTOeEyQne9n2Pj9sqqIDSqvKqeWZJPmWaqzNA",
          ].map((src, i) => (
            <img key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 object-cover ring-2 ring-slate-100 dark:ring-slate-800 shadow-sm transition-transform hover:scale-110 hover:z-20" src={src} alt="Pending Intake" />
          ))}
          <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-[10px] font-black text-slate-500 shadow-sm z-0">
            +{pendingCount > 2 ? pendingCount - 2 : 0}
          </div>
        </div>
        <p className="text-[10px] text-error font-black uppercase tracking-tighter mt-4 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-error rounded-full animate-pulse"></span>
          Requires immediate review
        </p>
      </div>

      {/* Reusable FAB for the page */}
      <button 
        onClick={onAdd}
        className="fixed bottom-10 right-10 w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 shadow-primary/40 hover:rotate-90"
      >
         <Plus className="w-8 h-8" />
      </button>
    </div>
  );
}
