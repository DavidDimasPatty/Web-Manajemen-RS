"use client";

import React, { useState } from "react";
import { Download, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Toast } from "@/lib/swal";
import { Sidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { StatCard } from "@/components/dashboard/stat-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { DepartmentChart, SystemHealth } from "@/components/dashboard/department-chart";
import { AlertPanel, ActivityLog } from "@/components/dashboard/alert-panel";
import { useHospitalData } from "@/hooks/use-hospital-data";

export default function Dashboard() {
  const { stats, revenueData, deptRevenue, activities, alerts } = useHospitalData();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-on-background bg-[#f7f9fb] dark:bg-[#191c1e] transition-colors duration-300">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      <div className={cn(
        "flex flex-col min-h-screen transition-all duration-300",
        "lg:ml-64"
      )}>
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        
        <main className="flex-1 p-4 md:p-8 vignette">
          <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <h2 className="text-3xl font-black text-blue-900 dark:text-blue-100 tracking-tight mb-1">
                Dashboard Overview
              </h2>
              <p className="text-on-surface-variant dark:text-slate-400 font-medium">
                System status for <span className="text-primary font-bold">Saint Ethereal Medical</span> • {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              </p>
            </div>
            
            <div className="flex gap-3">
              <button 
                onClick={() => window.print()}
                className="bg-surface-container-highest dark:bg-slate-800 px-4 py-2 rounded-full text-sm font-semibold text-primary dark:text-blue-400 hover:bg-primary hover:text-white transition-all flex items-center gap-2 shadow-sm"
              >
                <Download className="w-4 h-4" /> Export Report
              </button>
              <button 
                onClick={() => window.location.href = '/patients'}
                className="bg-gradient-to-r from-primary to-primary-container px-6 py-2 rounded-full text-sm font-bold text-white shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Admit Patient
              </button>
            </div>
          </header>

          
          {/* Bento Grid Layout */}
          <div className="grid grid-cols-12 gap-6">
            {/* Left Column: Metrics & Charts */}
            <div className="col-span-12 lg:col-span-8 space-y-6">
              {/* StatCards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {stats.map((stat) => (
                  <StatCard 
                    key={stat.id}
                    label={stat.label}
                    value={stat.value}
                    trend={stat.trend}
                    trendType={stat.trendType}
                    icon={stat.icon as any}
                    color={stat.color}
                    capLabel={stat.capLabel}
                  />
                ))}
              </div>

              {/* Main Revenue Chart */}
              <RevenueChart data={revenueData} />

              {/* Department & System Health */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DepartmentChart data={deptRevenue} />
                <SystemHealth />
              </div>
            </div>

            {/* Right Column: Alerts & Activity */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <AlertPanel alerts={alerts as any} />
              <ActivityLog activities={activities} />
            </div>
          </div>
        </main>
      </div>

      {/* Contextual FAB */}
      <button 
        onClick={() => Toast.fire({ icon: 'info', title: 'Quick Admission Hub: Redirecting to Patient module for immediate triage.' })}
        className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 shadow-primary/40"
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
