"use client";

import { useState, useEffect } from "react";
import { Layers, AlertTriangle, CalendarOff, Truck, TrendingUp, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api-client";
import { InventoryItem } from "@/types/api";

interface InventoryStatsProps {
  refreshTrigger?: number;
}

export function InventoryStats({ refreshTrigger }: InventoryStatsProps) {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInventory() {
      try {
        const data = await api.get<InventoryItem[]>('/inventory');
        setItems(data);
      } catch (err) {
        console.error("Failed to fetch inventory stats:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchInventory();
  }, [refreshTrigger]);

  const lowStock = items.filter(i => i.stockLevel < i.maxStock * 0.2).length;
  const expiringSoon = items.filter(i => i.expiryWarning).length;

  const stats = [
    { label: "Total SKUs", value: String(items.length), icon: Layers, trend: "+12 this month", color: "primary" },
    { label: "Low Stock", value: String(lowStock), icon: AlertTriangle, trend: lowStock > 0 ? "Requires attention" : "Everything internal", color: "error" },
    { label: "Expiring soon", value: String(expiringSoon), icon: CalendarOff, trend: "Requires review", color: "secondary" },
    { label: "In Transit", value: "09", icon: Truck, trend: "3 deliveries today", color: "tertiary" },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-center h-32">
            <Loader2 className="w-6 h-6 text-primary animate-spin" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col group hover:translate-y-[-2px] transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className={cn(
              "p-2 rounded-xl transition-transform group-hover:scale-110 shadow-sm",
              stat.color === "primary" && "bg-primary/10 text-primary",
              stat.color === "error" && "bg-error/10 text-error",
              stat.color === "secondary" && "bg-secondary/10 text-secondary",
              stat.color === "tertiary" && "bg-blue-400/10 text-blue-400"
            )}>
              <stat.icon className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">{stat.label}</span>
          </div>
          <div className="text-2xl font-black text-on-surface dark:text-white leading-none">{stat.value}</div>
          <div className={cn(
            "mt-2 flex items-center text-[10px] font-bold uppercase tracking-tighter",
            stat.color === "error" ? "text-error" : "text-slate-500"
          )}>
            {stat.color === "primary" && <TrendingUp className="w-3 h-3 mr-1" />}
            {stat.trend}
          </div>
        </div>
      ))}
    </div>
  );
}
