"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { InventoryHeader } from "@/components/inventory/inventory-header";
import { InventoryStats } from "@/components/inventory/inventory-stats";
import { InventoryTable } from "@/components/inventory/inventory-table";
import { InventoryInsights } from "@/components/inventory/inventory-insights";
import { Modal } from "@/components/shared/modal";
import { ItemForm } from "@/components/inventory/item-form";

import { cn } from "@/lib/utils";
import { Toast } from "@/lib/swal";

export default function InventoryPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleAddSuccess = () => {
    setIsModalOpen(false);
    setRefreshTrigger(prev => prev + 1);
  };

  const handleExport = () => {
    Toast.fire({ icon: 'info', title: 'Triggering inventory export from global dashboard state...' });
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
            {/* Header Section */}
            <InventoryHeader 
              onAdd={() => setIsModalOpen(true)} 
              onExport={handleExport}
            />

            {/* Bento Stats Grid */}
            <InventoryStats refreshTrigger={refreshTrigger} />

            {/* Main Inventory Canvas (Table & Filters) */}
            <InventoryTable refreshTrigger={refreshTrigger} />

            {/* Contextual Insights Section */}
            <InventoryInsights />
          </div>
        </main>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Inventory Acquisition"
      >
        <ItemForm 
          onSuccess={handleAddSuccess} 
          onCancel={() => setIsModalOpen(false)} 
        />
      </Modal>
    </div>
  );
}
