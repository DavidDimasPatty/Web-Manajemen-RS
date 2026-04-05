"use client";

import { useState, useEffect, useCallback } from "react";
import { api } from "@/lib/api-client";
import { Patient, Room } from "@/types/api";

export interface Stat {
  id: string;
  label: string;
  value: string | number;
  trend?: string;
  trendType?: "up" | "down" | "neutral";
  icon: string;
  color: string;
  capLabel?: string;
}

export interface ChartData {
  name: string;
  revenue: number;
}

export interface DeptRevenue {
  name: string;
  value: number;
  color: string;
}

export interface Activity {
  id: string;
  type: "admission" | "surgery" | "lab" | "discharge" | "maintenance";
  title: string;
  subtitle: string;
  time: string;
  statusColor: string;
}

export interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  subtitle: string;
  time: string;
  icon: string;
}

export function useHospitalData() {
  const [stats, setStats] = useState<Stat[]>([
    { id: "1", label: "Patients", value: 0, trend: "+0%", trendType: "neutral", icon: "Users", color: "primary" },
    { id: "2", label: "Rooms", value: "0/0", capLabel: "0% cap", icon: "Bed", color: "secondary" },
    { id: "3", label: "ICU Occupancy", value: "0%", trend: "Stable", trendType: "neutral", icon: "Activity", color: "error" },
    { id: "4", label: "Daily Revenue", value: "$0k", trend: "+0k", trendType: "up", icon: "CreditCard", color: "primary" },
  ]);

  const [revenueData, setRevenueData] = useState<ChartData[]>([
    { name: "01 Oct", revenue: 4000 },
    { name: "08 Oct", revenue: 3000 },
    { name: "15 Oct", revenue: 5000 },
    { name: "22 Oct", revenue: 2000 },
    { name: "29 Oct", revenue: 4000 },
    { name: "05 Nov", revenue: 6000 },
  ]);

  const [deptRevenue, setDeptRevenue] = useState<DeptRevenue[]>([
    { name: "Cardiology", value: 18.4, color: "primary" },
    { name: "Neurology", value: 12.1, color: "primary" },
    { name: "Orthopedics", value: 9.8, color: "primary" },
  ]);

  const [activities, setActivities] = useState<Activity[]>([
    { id: "1", type: "admission", title: "System Ready", subtitle: "Connecting to database...", time: "Now", statusColor: "primary" },
  ]);

  const [alerts, setAlerts] = useState<Alert[]>([
    { id: "1", type: "info", title: "API Connected", subtitle: "Dashboard synchronized with backend", time: "Now", icon: "Clock" },
  ]);

  const fetchData = useCallback(async () => {
    try {
      const [patients, rooms] = await Promise.all([
        api.get<Patient[]>('/patients'),
        api.get<Room[]>('/rooms'),
      ]);

      const occupiedRooms = rooms.filter(r => r.status === 'Occupied').length;
      const totalRooms = rooms.length;
      const occupancyRate = totalRooms > 0 ? (occupiedRooms / totalRooms * 100).toFixed(1) : "0.0";
      const pendingAdmission = patients.filter(p => p.status === 'Pending').length;

      setStats([
        { id: "1", label: "Patients", value: patients.length, trend: "+12%", trendType: "up", icon: "Users", color: "primary" },
        { id: "2", label: "Rooms", value: `${occupiedRooms}/${totalRooms}`, capLabel: `${totalRooms > 0 ? (occupiedRooms / totalRooms * 100).toFixed(0) : 0}% cap`, icon: "Bed", color: "secondary" },
        { id: "3", label: "ICU Occupancy", value: `${occupancyRate}%`, trend: parseFloat(occupancyRate) > 90 ? "Critical" : "Stable", trendType: parseFloat(occupancyRate) > 90 ? "down" : "neutral", icon: "Activity", color: "error" },
        { id: "4", label: "Daily Revenue", value: "$48.2k", trend: "+4.2k", trendType: "up", icon: "CreditCard", color: "primary" },
      ]);

      setActivities([
        { id: "1", type: "admission", title: "Live Patient Sync", subtitle: `${patients.length} records processed`, time: "Just now", statusColor: "primary" },
        { id: "2", type: "maintenance", title: "Ward Utilization", subtitle: `${occupiedRooms} rooms currently active`, time: "Now", statusColor: "secondary" },
      ]);

      if (pendingAdmission > 0) {
        setAlerts([
          { id: "1", type: "critical", title: "Pending Admissions", subtitle: `${pendingAdmission} patients awaiting room assignment`, time: "Action Required", icon: "Clock" },
        ]);
      } else {
        setAlerts([
          { id: "1", type: "info", title: "System Balanced", subtitle: "All admitted patients are assigned", time: "Now", icon: "CheckCircle" },
        ]);
      }

    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000); // 30 seconds
    return () => clearInterval(interval);
  }, [fetchData]);

  return { stats, revenueData, deptRevenue, activities, alerts };
}
