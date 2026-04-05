"use client";

import { useState, useEffect } from "react";
import { Bed, AlertTriangle, Spade as Broom, Timer, TrendingDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api-client";
import { Room } from "@/types/api";

interface RoomMetricsProps {
  refreshTrigger?: number;
}

export function RoomMetrics({ refreshTrigger }: RoomMetricsProps) {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRooms() {
      try {
        const data = await api.get<Room[]>('/rooms');
        setRooms(data);
      } catch (err) {
        console.error("Failed to fetch room metrics:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchRooms();
  }, [refreshTrigger]);

  const totalOccupancy = rooms.filter(r => r.status === 'Occupied').length;
  const icuCapacity = rooms.filter(r => r.type === 'ICU' && r.status === 'Available').length;
  const maintenance = rooms.filter(r => r.status === 'Maintenance').length;

  const metrics = [
    { 
      label: "Total Occupancy", 
      value: `${totalOccupancy}/${rooms.length}`, 
      icon: Bed, 
      subtext: "Live Now", 
      color: "secondary", 
      progress: rooms.length > 0 ? (totalOccupancy / rooms.length) * 100 : 0 
    },
    { 
      label: "ICU Capacity Remaining", 
      value: String(icuCapacity).padStart(2, '0'), 
      icon: AlertTriangle, 
      subtext: "Critical", 
      color: "error", 
      segments: Array.from({ length: 5 }, (_, i) => i < (5 - icuCapacity)) 
    },
    { 
      label: "Rooms in Maintenance", 
      value: String(maintenance), 
      icon: Broom, 
      subtext: "In Queue", 
      color: "primary", 
      badge: `${maintenance} Sterilizing` 
    },
    { 
      label: "Room Prep Time", 
      value: "42m", 
      icon: Timer, 
      subtext: "Avg. Turnaround", 
      color: "slate", 
      trend: "4% from yesterday" 
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48 bg-white dark:bg-slate-900 rounded-[2rem] border border-dashed border-slate-200 dark:border-slate-800 mb-10">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      {metrics.map((metric) => (
        <div key={metric.label} className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between group hover:translate-y-[-2px] transition-all">
          <div className="flex justify-between items-start">
            <div className={cn(
              "p-2 rounded-xl transition-transform group-hover:scale-110",
              metric.color === "secondary" && "bg-secondary/10 text-secondary",
              metric.color === "error" && "bg-error/10 text-error",
              metric.color === "primary" && "bg-primary/10 text-primary",
              metric.color === "slate" && "bg-slate-100 dark:bg-slate-800 text-slate-500"
            )}>
              <metric.icon className="w-5 h-5" />
            </div>
            <span className={cn(
              "text-[10px] font-black uppercase tracking-widest leading-none",
              metric.color === "secondary" && "text-secondary",
              metric.color === "error" && "text-error",
              metric.color === "primary" && "text-primary",
              metric.color === "slate" && "text-slate-400"
            )}>{metric.subtext}</span>
          </div>
          
          <div className="mt-8">
            <p className="text-3xl font-black text-on-surface dark:text-white tracking-tighter leading-none">{metric.value}</p>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{metric.label}</p>
          </div>

          <div className="mt-6">
            {metric.progress !== undefined && (
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-secondary h-full rounded-full transition-all duration-1000" style={{ width: `${metric.progress}%` }}></div>
              </div>
            )}
            {metric.segments && (
              <div className="flex gap-1.5">
                {metric.segments.map((active, i) => (
                  <div key={i} className={cn(
                    "h-1.5 flex-1 rounded-full bg-opacity-20 transition-colors",
                    active ? "bg-error opacity-100" : "bg-slate-200 dark:bg-slate-800"
                  )}></div>
                ))}
              </div>
            )}
            {metric.badge && (
              <span className="text-[9px] font-black text-primary px-2.5 py-1 bg-primary/10 rounded-full uppercase tracking-widest">{metric.badge}</span>
            )}
            {metric.trend && (
              <div className="flex items-center gap-1.5 text-secondary text-[10px] font-black uppercase tracking-tighter">
                <TrendingDown className="w-3 h-3" />
                <span>{metric.trend}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
