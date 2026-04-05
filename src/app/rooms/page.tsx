"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { RoomHeader } from "@/components/rooms/room-header";
import { RoomMetrics } from "@/components/rooms/room-metrics";
import { RoomTable } from "@/components/rooms/room-table";
import { Modal } from "@/components/shared/modal";
import { RoomForm } from "@/components/rooms/room-form";

import { cn } from "@/lib/utils";

export default function RoomsPage() {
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
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header Area */}
            <RoomHeader onAdd={() => setIsModalOpen(true)} />

            {/* Matrix Stats */}
            <RoomMetrics refreshTrigger={refreshTrigger} />

            {/* Room List Table */}
            <RoomTable refreshTrigger={refreshTrigger} />
          </div>
        </main>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Assign New Facility"
      >
        <RoomForm 
          onSuccess={handleAddSuccess} 
          onCancel={() => setIsModalOpen(false)} 
        />
      </Modal>
    </div>
  );
}
