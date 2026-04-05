"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { PatientHeader } from "@/components/patients/patient-header";
import { StatusBreakdown } from "@/components/patients/status-breakdown";
import { PatientTable } from "@/components/patients/patient-table";
import { Modal } from "@/components/shared/modal";
import { PatientForm } from "@/components/patients/patient-form";

import { cn } from "@/lib/utils";
import { Toast } from "@/lib/swal";

export default function PatientsPage() {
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
            <PatientHeader 
              onAdd={() => setIsModalOpen(true)} 
              onExport={() => Toast.fire({ icon: 'info', title: 'Starting patient data export...' })}
            />

            {/* Quick Summary View */}
            <StatusBreakdown 
              refreshTrigger={refreshTrigger} 
              onAdd={() => setIsModalOpen(true)}
            />

            {/* Table Area */}
            <div className="mt-12">
              <PatientTable refreshTrigger={refreshTrigger} />
            </div>
          </div>
        </main>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Clinical Intake Admission"
      >
        <PatientForm 
          onSuccess={handleAddSuccess} 
          onCancel={() => setIsModalOpen(false)} 
        />
      </Modal>
    </div>
  );
}
