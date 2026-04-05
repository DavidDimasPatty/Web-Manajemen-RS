"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { ScheduleHeader } from "@/components/doctors/schedule-header";
import { ScheduleStats } from "@/components/doctors/schedule-stats";
import { CalendarView } from "@/components/doctors/calendar-view";
import { Modal } from "@/components/shared/modal";
import { ShiftForm } from "@/components/doctors/shift-form";

import { cn } from "@/lib/utils";

export default function DoctorsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleAddSuccess = () => {
    setIsModalOpen(false);
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background text-on-background bg-[#f7f9fb] dark:bg-[#191c1e] transition-colors duration-300">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className={cn(
        "flex flex-col min-h-screen transition-all duration-300",
        "lg:ml-64"
      )}>
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 p-4 md:p-8 vignette">
          <div className="max-w-7xl mx-auto">
            {/* Header Area */}
            <ScheduleHeader onAdd={() => setIsModalOpen(true)} />

            {/* Quick Summary View */}
            <ScheduleStats refreshTrigger={refreshTrigger} />

            {/* Calendar / Roster View */}
            <div className="mt-12 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-[2.5rem] border border-white dark:border-slate-800 shadow-2xl p-8 overflow-hidden">
               <CalendarView refreshTrigger={refreshTrigger} />
            </div>
          </div>
        </main>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Schedule Clinical Shift"
      >
        <ShiftForm 
          onSuccess={handleAddSuccess} 
          onCancel={() => setIsModalOpen(false)} 
        />
      </Modal>
    </div>
  );
}
