"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Shift as ShiftType, ShiftCard } from "./shift-card";
import { api } from "@/lib/api-client";
import { Doctor } from "@/types/api";
import { Loader2 } from "lucide-react";

const days = [
  { name: "Mon", date: "23" },
  { name: "Tue", date: "24", isToday: true },
  { name: "Wed", date: "25" },
  { name: "Thu", date: "26" },
  { name: "Fri", date: "27" },
  { name: "Sat", date: "28", isWeekend: true },
  { name: "Sun", date: "29", isWeekend: true },
];

const timeSlots = [
  "08:00 AM", "10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM", "06:00 PM", "08:00 PM"
];

interface CalendarViewProps {
  refreshTrigger?: number;
}

export function CalendarView({ refreshTrigger }: CalendarViewProps) {
  const [shiftsByDay, setShiftsByDay] = useState<Record<string, ShiftType[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchShifts() {
      try {
        setLoading(true);
        const doctors = await api.get<Doctor[]>('/doctors');
        
        const transformedShifts: Record<string, ShiftType[]> = {};
        
        doctors.forEach(doctor => {
          doctor.shifts?.forEach(shift => {
            const shiftData: ShiftType = {
              id: shift.id,
              doctorName: doctor.name,
              role: doctor.role,
              department: doctor.department,
              startTime: shift.startTime,
              endTime: shift.endTime,
              type: shift.type.toLowerCase() as any,
              top: shift.top,
              height: shift.height
            };

            if (!transformedShifts[shift.day]) {
              transformedShifts[shift.day] = [];
            }
            transformedShifts[shift.day].push(shiftData);
          });
        });

        setShiftsByDay(transformedShifts);
      } catch (err) {
        console.error("Failed to fetch shifts:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchShifts();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="col-span-12 lg:col-span-9 bg-white dark:bg-slate-900 rounded-3xl p-20 flex flex-col items-center justify-center border border-slate-100 dark:border-slate-800 shadow-sm">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <p className="text-sm font-black text-slate-400 uppercase tracking-widest">Loading Schedule...</p>
      </div>
    );
  }

  return (
    <div className="col-span-12 lg:col-span-9 bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col">
      {/* Header Grid */}
      <div className="grid grid-cols-8 divide-x divide-slate-100 dark:divide-slate-800 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="p-4 flex items-center justify-center">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Time</span>
        </div>
        {days.map((day) => (
          <div key={day.name} className={cn(
            "p-4 text-center transition-colors",
            day.isToday && "bg-primary/5 dark:bg-blue-400/5 border-b-2 border-primary dark:border-blue-400",
            day.isWeekend && "opacity-50"
          )}>
            <p className={cn(
              "text-[10px] font-black uppercase tracking-widest mb-1.5",
              day.isToday ? "text-primary dark:text-blue-400" : "text-slate-400"
            )}>{day.name}</p>
            <p className={cn(
              "text-lg font-black tracking-tighter",
              day.isToday ? "text-primary dark:text-blue-400" : "text-on-surface dark:text-white"
            )}>{day.date}</p>
          </div>
        ))}
      </div>

      {/* Body Scroll Area */}
      <div className="relative flex-1 overflow-y-auto min-h-[600px] scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
        <div className="grid grid-cols-8 divide-x divide-slate-100/50 dark:divide-slate-800/50 h-[800px]">
          {/* Time Sidebar Marker */}
          <div className="divide-y divide-slate-100/30 dark:divide-slate-800/20 bg-slate-50/30 dark:bg-slate-900/30">
            {timeSlots.map((time) => (
              <div key={time} className="h-24 p-4 text-[10px] font-black text-slate-400/80 uppercase tracking-tighter">
                {time}
              </div>
            ))}
          </div>

          {/* Day Columns */}
          {days.map((day) => (
            <div key={day.name} className={cn(
              "relative group/col",
              day.isToday && "bg-primary/5 dark:bg-blue-400/5 backdrop-blur-sm",
              day.isWeekend && "bg-slate-50/20 dark:bg-slate-900/20"
            )}>
              {/* Vertical Guide Dots */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.07] bg-[radial-gradient(#00478d_1px,transparent_1px)] bg-[size:100%_48px]"></div>
              
              {/* Shifts for this day */}
              {shiftsByDay[day.name] && shiftsByDay[day.name].map((shift) => (
                <ShiftCard key={shift.id} shift={shift} />
              ))}

              {/* Weekend Rotation Labels */}
              {day.isWeekend && (
                <div className="absolute top-4 left-2 right-2 bg-slate-100/40 dark:bg-slate-800/40 p-4 rounded-2xl flex items-center justify-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic opacity-40">Weekend Rotation</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
