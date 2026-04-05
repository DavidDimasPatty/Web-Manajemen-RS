"use client";

import { useState, useEffect } from "react";
import { UserCheck, Hourglass, AlertTriangle, Printer, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api-client";
import { Doctor } from "@/types/api";

interface ScheduleStatsProps {
  refreshTrigger?: number;
}

export function ScheduleStats({ refreshTrigger }: ScheduleStatsProps) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const data = await api.get<Doctor[]>('/doctors');
        setDoctors(data);
      } catch (err) {
        console.error("Failed to fetch schedule stats:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchDoctors();
  }, [refreshTrigger]);

  const stats = [
    { label: "Staff Recorded", value: String(doctors.length), icon: UserCheck, color: "primary" },
    { label: "On Duty Today", value: "12", icon: Hourglass, color: "secondary" },
    { label: "Coverage Gaps", value: "0", icon: AlertTriangle, color: "error" },
  ];

  if (loading) {
    return (
      <div className="col-span-12 grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white dark:bg-slate-900 p-5 rounded-3xl flex items-center justify-center h-24 border border-slate-100 dark:border-slate-800">
            <Loader2 className="w-5 h-5 text-primary animate-spin" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="col-span-12 grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white dark:bg-slate-900 p-5 rounded-3xl flex items-center gap-5 border border-slate-100 dark:border-slate-800 shadow-sm group">
          <div className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center transition-transform group-hover:scale-110",
            stat.color === "primary" && "bg-primary/10 text-primary",
            stat.color === "secondary" && "bg-secondary/10 text-secondary",
            stat.color === "error" && "bg-error/10 text-error"
          )}>
            <stat.icon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-tight">{stat.label}</p>
            <p className="text-2xl font-black text-on-surface dark:text-white leading-none mt-1">{stat.value}</p>
          </div>
        </div>
      ))}
      
      {/* Export Report Card */}
      <div 
        onClick={() => window.print()}
        className="bg-primary text-white p-5 rounded-3xl flex items-center gap-5 shadow-lg shadow-primary/20 hover:translate-y-[-2px] transition-all cursor-pointer"
      >
        <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white">
          <Printer className="w-5 h-5" />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-[10px] font-black opacity-80 uppercase tracking-widest leading-none mb-1">Export Report</p>
          <p className="text-sm font-black text-white leading-none">Weekly Roster PDF</p>
        </div>
      </div>
    </div>
  );
}
