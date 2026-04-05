"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface Shift {
  id: string;
  doctorName: string;
  department: string;
  role: string;
  startTime: string; // "08:00"
  endTime: string;   // "16:00"
  type: "surgery" | "ward" | "opd" | "emergency" | "research" | "meeting";
  top: number;       // Pixel position from 08:00 AM
  height: number;    // Pixel height
}

interface ShiftCardProps {
  shift: Shift;
}

export function ShiftCard({ shift }: ShiftCardProps) {
  const isSurgery = shift.type === "surgery";
  const isEmergency = shift.type === "emergency";
  const isWard = shift.type === "ward";
  const isMeeting = shift.type === "meeting";
  const isResearch = shift.type === "research";

  return (
    <div 
      className={cn(
        "absolute left-2 right-2 p-3 rounded-2xl shadow-sm border-l-4 transition-all hover:scale-[1.02] hover:shadow-md cursor-pointer group z-10",
        isSurgery && "doctor-card-gradient text-white border-primary border-l-white/20 shadow-primary/20",
        isEmergency && "bg-error-container/80 dark:bg-error/20 border-error text-error shadow-error/10",
        isWard && "bg-secondary-container/80 dark:bg-secondary/20 border-secondary text-secondary shadow-secondary/10",
        (isResearch || isMeeting) && "bg-tertiary-container/80 dark:bg-slate-800 border-tertiary text-tertiary dark:text-slate-300 shadow-slate-200/50"
      )}
      style={{ top: `${shift.top}px`, height: `${shift.height}px` }}
    >
      <p className={cn(
        "text-[10px] font-black uppercase tracking-widest truncate mb-0.5",
        isSurgery ? "text-white/90" : "opacity-80"
      )}>
        {shift.doctorName} {shift.role && `(${shift.role})`}
      </p>
      <p className={cn(
        "text-[9px] font-bold uppercase tracking-tighter truncate",
        isSurgery ? "text-white/70" : "opacity-60"
      )}>
        {shift.department} • {shift.startTime} - {shift.endTime}
      </p>
      
      {/* Micro-interaction dot */}
      <div className={cn(
        "absolute top-3 right-3 w-1.5 h-1.5 rounded-full",
        isSurgery ? "bg-white/40" : "bg-current opacity-20"
      )}></div>
    </div>
  );
}
