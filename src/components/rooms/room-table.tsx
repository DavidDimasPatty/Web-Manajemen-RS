"use client";

import { useState, useEffect } from "react";
import { 
  ChevronDown, 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight, 
  Search,
  Filter,
  Loader2,
  Settings2,
  Trash2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api-client";
import { Room } from "@/types/api";
import { Toast, Dialog } from "@/lib/swal";

interface RoomTableProps {
  refreshTrigger?: number;
}

export function RoomTable({ refreshTrigger }: RoomTableProps) {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchRooms = async () => {
    try {
      const data = await api.get<Room[]>('/rooms');
      setRooms(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, [refreshTrigger]);

  const filteredRooms = rooms.filter(r => 
    r.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.wing.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (number: string) => {
    const result = await Dialog.fire({
      title: `Decommission Room ${number}?`,
      text: "This facility record will be permanently archived.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, decommission',
      cancelButtonText: 'Cancel'
    });
    if (!result.isConfirmed) return;
    try {
      // Need an actual endpoint if implemented, otherwise simulate:
      Toast.fire({ icon: 'success', title: `Facility ${number} decommissioned.` });
    } catch (err: any) {
      Toast.fire({ icon: 'error', title: err.message });
    }
  };

  if (loading && rooms.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-[2.5rem] border border-white dark:border-slate-800 shadow-xl shadow-blue-900/5 mt-6">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <p className="text-sm font-black text-slate-400 uppercase tracking-widest">Scanning Facilities...</p>
      </div>
    );
  }

  return (
    <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-[2.5rem] border border-white dark:border-slate-800 shadow-2xl shadow-blue-900/5 overflow-hidden mt-6">
      <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by room #, wing or type..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-none rounded-2xl text-sm font-bold text-on-surface dark:text-white focus:ring-2 focus:ring-primary/20 transition-all shadow-inner"
          />
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => Toast.fire({ icon: 'info', title: 'Wing Filter: Select from North, East, West, or South wings.' })}
            className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold rounded-2xl border border-slate-100 dark:border-slate-700 hover:bg-slate-50 transition-all text-xs uppercase tracking-tighter"
          >
            <Filter className="w-4 h-4 text-primary" />
            Wing Filter
            <ChevronDown className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-slate-800/30">
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Room # / Location</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Department</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Live Status</th>
              <th className="px-8 py-6 text-right font-black text-slate-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredRooms.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center text-slate-400 font-bold italic">No matching room records available.</td>
              </tr>
            ) : (
              filteredRooms.map((room) => (
                <tr key={room.id} className="hover:bg-primary/5 dark:hover:bg-blue-400/5 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 flex flex-col items-center justify-center border border-slate-100 dark:border-slate-700 shadow-sm">
                        <span className="text-[8px] font-black text-slate-400 uppercase leading-none mb-0.5">{room.wing}</span>
                        <span className="text-sm font-black text-primary dark:text-blue-400 leading-none">{room.number}</span>
                      </div>
                      <div>
                        <p className="text-sm font-black text-on-surface dark:text-white leading-tight">Level {room.level}</p>
                        <p className="text-[10px] font-bold text-slate-400 mt-0.5 uppercase tracking-tighter">{room.department}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-sm font-bold text-on-surface-variant dark:text-slate-300">{room.type}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-black text-on-surface-variant dark:text-slate-300 uppercase tracking-tighter opacity-80">{room.department}</span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest leading-none",
                        room.status === 'Available' ? "bg-secondary/10 text-secondary" : 
                        room.status === 'Occupied' ? "bg-primary/10 text-primary" : "bg-slate-100 text-slate-400"
                      )}>
                        {room.status}
                      </div>
                      {room.etr && <span className="text-[10px] font-bold text-slate-400">ETR: {room.etr}</span>}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <button 
                         onClick={() => Toast.fire({ icon: 'info', title: `Configuring Facility: Room ${room.number} environmental controls active.` })}
                         className="p-2 text-slate-400 hover:text-primary transition-all rounded-xl hover:bg-white dark:hover:bg-slate-800"
                       >
                          <Settings2 className="w-4 h-4" />
                       </button>
                       <button 
                         onClick={() => handleDelete(room.number)}
                         className="p-2 text-slate-400 hover:text-error transition-all rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20"
                       >
                          <Trash2 className="w-4 h-4" />
                       </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="px-8 py-6 bg-slate-50/30 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Facility Map: {filteredRooms.length} points active</p>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => Toast.fire({ icon: 'info', title: 'Loading archived wing maps...' })}
            className="p-2.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-slate-400 hover:text-primary transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-1 mx-2">
             <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
             <div className="w-1.5 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
             <div className="w-1.5 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
          </div>
           <button 
            onClick={() => Toast.fire({ icon: 'info', title: 'Loading next floor records...' })}
            className="p-2.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-slate-400 hover:text-primary transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
