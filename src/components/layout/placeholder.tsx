"use client";

import React from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="min-h-screen bg-background text-on-background bg-[#f7f9fb] dark:bg-[#191c1e] transition-colors duration-300">
      <Sidebar />
      <div className="ml-64 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 p-8 vignette flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-black text-blue-900 dark:text-blue-100 mb-4">{title}</h2>
            <p className="text-slate-500 font-medium">This module is part of the premium precision care suite.</p>
          </div>
        </main>
      </div>
    </div>
  );
}
