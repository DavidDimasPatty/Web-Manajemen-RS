"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Users, 
  Bed, 
  Package, 
  Calendar, 
  Settings, 
  CircleHelp,
  Stethoscope,
  LayoutDashboard
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Patient Management", href: "/patients", icon: Users },
  { name: "Room Status", href: "/rooms", icon: Bed },
  { name: "Inventory", href: "/inventory", icon: Package },
  { name: "Doctor Schedules", href: "/doctors", icon: Calendar },
];

const secondaryNavigation = [
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "Support", href: "/support", icon: CircleHelp },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={cn(
        "fixed left-0 top-0 h-screen w-64 border-r border-slate-100 dark:border-slate-800 glass dark:bg-slate-900/90 z-50 flex flex-col font-inter transition-transform duration-300 transform",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="px-6 py-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-blue-900 dark:text-blue-100">Clinical Ethereal</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400">Precision Care</p>
            </div>
          </div>
          {/* Close button for mobile */}
          <button onClick={onClose} className="lg:hidden p-2 text-slate-400">
            <LayoutDashboard className="w-5 h-5 rotate-45" />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
                  isActive 
                    ? "text-primary dark:text-blue-400 font-semibold border-r-2 border-primary bg-primary/10" 
                    : "text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-primary/5"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-primary dark:text-blue-400" : "group-hover:text-primary")} />
                <span className="text-sm">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="px-4 py-6 border-t border-slate-100 dark:border-slate-800 space-y-1">
          {secondaryNavigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-primary/5"
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm">{item.name}</span>
            </Link>
          ))}
        </div>
      </aside>
    </>
  );
}
