"use client";

import React from "react";
import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";

interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  subtitle: string;
  time: string;
  icon: keyof typeof LucideIcons;
}

interface AlertPanelProps {
  alerts: Alert[];
}

export function AlertPanel({ alerts }: AlertPanelProps) {
  return (
    <div className="bg-error/5 dark:bg-error/10 rounded-3xl p-6 border border-error/10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          {React.createElement(LucideIcons.TriangleAlert || LucideIcons.AlertTriangle || LucideIcons.AlertCircle || LucideIcons.CircleHelp, { className: "w-5 h-5 text-error" })}
          <h3 className="text-sm font-black text-error uppercase tracking-widest">Active Alerts</h3>
        </div>
        <span className="bg-error text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
          {alerts.length} New
        </span>
      </div>
      <div className="space-y-3">
        {alerts.map((alert) => {
          const Icon = (LucideIcons[alert.icon] || LucideIcons.TriangleAlert || LucideIcons.AlertTriangle || LucideIcons.CircleHelp) as React.ElementType;
          return (
            <div 
              key={alert.id} 
              className="bg-white dark:bg-slate-800 p-4 rounded-3xl shadow-sm border border-slate-50 dark:border-slate-700 flex gap-4 items-start group hover:translate-x-1 transition-transform cursor-pointer"
            >
              <div className={cn(
                "w-10 h-10 shrink-0 rounded-full flex items-center justify-center",
                alert.type === "critical" && "bg-error-container text-error",
                alert.type === "warning" && "bg-amber-100 text-amber-600",
                alert.type === "info" && "bg-blue-100 text-blue-600"
              )}>
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-on-surface dark:text-white">{alert.title}</p>
                <p className="text-[10px] text-slate-500">{alert.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface Activity {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  statusColor: string;
}

interface ActivityLogProps {
  activities: Activity[];
}

export function ActivityLog({ activities }: ActivityLogProps) {
  return (
    <div className="bg-surface-container dark:bg-slate-900 shadow-sm rounded-3xl p-8 h-full border border-slate-100 dark:border-slate-800">
      <h3 className="text-sm font-black text-on-surface dark:text-white uppercase tracking-widest mb-8">Recent Activity</h3>
      <div className="space-y-8 relative">
        {/* Timeline Line */}
        <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800"></div>
        {activities.map((activity) => (
          <div key={activity.id} className="relative pl-12 group">
            <div className={cn(
              "absolute left-4 top-1 w-2 h-2 rounded-full outline outline-4 outline-white dark:outline-slate-900 group-hover:scale-125 transition-transform",
              activity.statusColor === "primary" && "bg-primary",
              activity.statusColor === "secondary" && "bg-secondary",
              activity.statusColor === "slate-400" && "bg-slate-400"
            )}></div>
            <p className="text-xs font-bold text-on-surface dark:text-white">{activity.title}</p>
            <p className="text-[10px] text-slate-500 mb-2">{activity.subtitle}</p>
            <p className="text-[10px] font-medium text-slate-400 uppercase tracking-tighter">{activity.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
