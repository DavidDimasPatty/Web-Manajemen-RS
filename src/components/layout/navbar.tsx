"use client";

import React, { useState, useEffect } from "react";
import { Search, Bell, Moon, Sun, Menu } from "lucide-react";
import { Toast } from "@/lib/swal";

interface NavbarProps {
  onMenuClick?: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    }
  }, []);

  if (!mounted) {
    return (
      <header className="sticky top-0 right-0 z-30 flex justify-between items-center px-8 h-16 w-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md font-inter border-b border-slate-100 dark:border-slate-800">
         <div className="flex-1"></div>
         <div className="w-10 h-10 rounded-full bg-slate-100 animate-pulse"></div>
      </header>
    );
  }

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = (e.currentTarget.querySelector('input') as HTMLInputElement).value;
    if (query) Toast.fire({ icon: 'info', title: `Searching for: "${query}"...` });
  };

  return (
    <header className="sticky top-0 right-0 z-30 flex items-center px-4 md:px-8 h-16 w-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md font-inter border-b border-slate-100 dark:border-slate-800 gap-4">
      <button 
        onClick={onMenuClick}
        className="lg:hidden p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
      >
        <Menu className="w-6 h-6" />
      </button>

      <form onSubmit={handleSearch} className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search patients, records, or staff..."
            className="w-full bg-surface-container-low dark:bg-slate-800 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400 transition-all outline-none text-on-surface dark:text-white"
          />
        </div>
      </form>

      <div className="flex items-center gap-6">
        <button 
          onClick={toggleTheme}
          className="text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 p-2 rounded-lg transition-all"
        >
          {isDark ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
        </button>
        
        <div className="relative">
          <button 
            onClick={() => Toast.fire({ icon: 'info', title: "No new critical alerts sync yet." })}
            className="text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 p-2 rounded-lg transition-all relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white dark:border-slate-900"></span>
          </button>
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-700">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-on-surface dark:text-white">Dr. Julian Vance</p>
            <p className="text-[10px] text-slate-500 font-medium">Chief of Surgery</p>
          </div>
          <button 
            onClick={() => Toast.fire({ icon: 'info', title: "Navigating to Surgeon Profile Settings..." })}
            className="w-10 h-10 rounded-full bg-primary-container-dim flex items-center justify-center overflow-hidden border-2 border-white dark:border-slate-700 shadow-sm hover:opacity-80 transition-all bg-blue-100"
          >
            <img
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200"
              alt="Dr. Julian Vance"
              className="w-full h-full object-cover"
            />
          </button>
        </div>
      </div>
    </header>
  );
}
