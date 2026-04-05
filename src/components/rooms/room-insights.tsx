"use client";

import React from "react";
import { FileText, Thermometer, Wind, Droplets, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

export function RoomInsights() {
  return (
    <div className="mt-12 flex flex-col lg:flex-row gap-8 pb-12">
      {/* Wing Maintenance Schedule */}
      <div className="flex-1 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white dark:border-slate-800 shadow-xl shadow-blue-900/5 group">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-primary/10 text-primary rounded-xl group-hover:scale-110 transition-transform">
                <FileText className="w-5 h-5" />
             </div>
             <h3 className="font-black text-blue-900 dark:text-blue-100 tracking-tight text-lg uppercase tracking-tighter">Wing Maintenance Schedule</h3>
          </div>
          <button className="p-2 text-slate-400 hover:text-primary dark:hover:text-blue-400 transition-all">
             <Bell className="w-5 h-5" />
          </button>
        </div>
        
        <div className="space-y-4">
          {[
            { wing: "West Wing B - Sterilization", time: "14:00 - 16:00", color: "bg-amber-400", action: "Notify Staff" },
            { wing: "North Wing A - Inspections", time: "Tomorrow 09:00", color: "bg-secondary", action: "Set Reminder" }
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between bg-white/50 dark:bg-slate-800/50 p-5 rounded-2xl border border-white/40 dark:border-slate-700/40 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className={cn("w-2 h-10 rounded-full", item.color)}></div>
                <div>
                  <p className="text-sm font-black text-on-surface dark:text-white leading-tight">{item.wing}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-black tracking-widest mt-1">{item.time}</p>
                </div>
              </div>
              <button className="text-primary dark:text-blue-400 text-[10px] font-black uppercase tracking-widest px-4 py-2 hover:bg-primary/5 dark:hover:bg-blue-400/10 rounded-xl transition-all">
                {item.action}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Environmental Alerts */}
      <div className="w-full lg:w-96 bg-gradient-to-br from-white/90 to-blue-50/50 dark:from-slate-900 dark:to-slate-800 p-8 rounded-[2.5rem] border border-white/50 dark:border-slate-800 shadow-xl shadow-blue-900/5 group">
        <div className="flex items-center gap-3 mb-8">
           <div className="p-2 bg-error/10 text-error rounded-xl group-hover:scale-110 transition-transform">
              <Thermometer className="w-5 h-5" />
           </div>
           <h3 className="font-black text-blue-900 dark:text-blue-100 tracking-tight text-lg uppercase tracking-tighter">Environmental Alerts</h3>
        </div>
        
        <div className="space-y-6">
          {[
            { icon: Thermometer, label: "ICU 302 Temp: 21.4°C", status: "STABLE", color: "text-secondary" },
            { icon: Wind, label: "ER Bay 04 Airflow Low", status: "CRITICAL", color: "text-error" },
            { icon: Droplets, label: "Surgery OT-1 Humidity", status: "OPTIMAL", color: "text-primary" }
          ].map((alert, i) => (
            <div key={i} className="flex items-center gap-4 group/item">
              <alert.icon className={cn("w-4 h-4 transition-transform group-hover/item:scale-125", alert.color)} />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{alert.label}</span>
              <span className={cn("ml-auto text-[9px] font-black tracking-[0.2em] px-2 py-0.5 rounded-lg", 
                alert.status === "STABLE" && "bg-secondary/10 text-secondary",
                alert.status === "CRITICAL" && "bg-error/10 text-error",
                alert.status === "OPTIMAL" && "bg-primary/10 text-primary"
              )}>{alert.status}</span>
            </div>
          ))}
        </div>
        
        <button className="w-full mt-10 py-4 bg-white dark:bg-slate-800 border border-primary/10 dark:border-slate-700 rounded-2xl text-primary dark:text-blue-400 font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-blue-900/5 hover:translate-y-[-2px] active:translate-y-0 transition-all">
          System Diagnostics
        </button>
      </div>
    </div>
  );
}
