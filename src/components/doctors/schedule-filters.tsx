"use client";

import React from "react";
import Image from "next/image";
import { UserCheck } from "lucide-react";

export function ScheduleFilters() {
  const departments = [
    { label: "Cardiology", color: "bg-primary", value: 92 },
    { label: "Neurology", color: "bg-secondary", value: 78 },
    { label: "ER/Trauma", color: "bg-error", value: 64 },
  ];

  return (
    <div className="col-span-12 lg:col-span-3 space-y-6">
      {/* Daily Coverage Capacity */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Daily Coverage</h3>
        <div className="space-y-5">
          {departments.map((dept) => (
            <div key={dept.label}>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-slate-600 dark:text-slate-400">{dept.label}</span>
                <span className={dept.label === "ER/Trauma" ? "text-error" : "text-primary dark:text-blue-400 text-secondary"}>{dept.value}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${dept.label === "Neurology" ? "bg-secondary" : dept.label === "ER/Trauma" ? "bg-error" : "bg-primary"} rounded-full transition-all duration-1000`} 
                  style={{ width: `${dept.value}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Department Filter Checkbox Group */}
      <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl border border-transparent">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Filter Departments</h3>
        <div className="space-y-2">
          {["All Departments", "Cardiology", "Neurology", "Pediatrics"].map((dept, idx) => (
            <label key={dept} className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all duration-300 ${idx === 0 ? 'bg-white dark:bg-slate-800 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700' : 'hover:bg-white/50 dark:hover:bg-white/5'}`}>
              <input 
                type="checkbox" 
                defaultChecked={idx === 0}
                className="w-4 h-4 rounded-lg border-2 border-slate-200 text-primary focus:ring-primary focus:ring-offset-0 transition-all" 
              />
              <span className="text-sm font-bold text-on-surface dark:text-slate-300">{dept}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Emergency Contact Card */}
      <div className="bg-surface-container-highest dark:bg-slate-800 p-6 rounded-3xl border border-white dark:border-slate-700 shadow-xl shadow-slate-200/50 dark:shadow-none">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Emergency Contact</h3>
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-12">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTbsAIi9LGu465_nKPoXJSAiRyXiz7x8-lST9k_hM0vwCF5NfVcuctNZL75LE8o4dpaaJU5RSndX1F_KvS8T9zOsBJxGMQ_mZCqeLoMN6fbNqsOWmvcqiIJr4O9lBhVElvOPF13EHGz_MDLrO57p-U0lFOPyt3PFdmUFb1kzHBk3i1zE-krPsgAO8hWYhojkCIA9xPUu9V3XnfI6M-pb3Szg8tQ9ujzxQYUHWE-0g_r8VHBLzjN2cQTO_Y_YeQKmdcleSQiztbBAk" 
              alt="Dr. James Wilson"
              className="w-full h-full rounded-full object-cover ring-2 ring-primary ring-offset-2"
            />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-secondary rounded-full border-2 border-white flex items-center justify-center">
              <UserCheck className="w-2 h-2 text-white" />
            </div>
          </div>
          <div>
            <p className="text-sm font-black text-on-surface dark:text-white">Dr. James Wilson</p>
            <p className="text-[10px] text-primary dark:text-blue-400 font-bold uppercase tracking-tighter">Chief of Trauma • On Call</p>
          </div>
        </div>
      </div>
    </div>
  );
}
