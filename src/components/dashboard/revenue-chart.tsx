"use client";

import React from "react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

interface RevenueChartProps {
  data: { name: string; revenue: number }[];
}

export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <div className="bg-white dark:bg-slate-900 shadow-sm rounded-3xl p-8 relative overflow-hidden border border-slate-100 dark:border-slate-800">
      <div className="flex justify-between items-start mb-12">
        <div>
          <h3 className="text-lg font-bold text-on-surface dark:text-white">Revenue Performance</h3>
          <p className="text-sm text-slate-500">Last 30 days clinical earnings</p>
        </div>
        <div className="flex gap-2 bg-surface-container-low dark:bg-slate-800 p-1 rounded-full">
          <button className="px-4 py-1.5 rounded-full text-xs font-bold bg-white dark:bg-slate-700 shadow-sm text-primary dark:text-blue-400">Daily</button>
          <button className="px-4 py-1.5 rounded-full text-xs font-bold text-slate-500 hover:text-primary transition-colors">Weekly</button>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00478d" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#00478d" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: "#94a3b8", fontSize: 10, fontWeight: 700 }}
              dy={10}
            />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ 
                borderRadius: "1rem", 
                border: "none", 
                boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                backgroundColor: "rgba(255, 255, 255, 0.8)",
                backdropFilter: "blur(8px)"
              }}
            />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              stroke="#00478d" 
              strokeWidth={4}
              fillOpacity={1} 
              fill="url(#colorRevenue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
