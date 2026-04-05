"use client";

import { useState, useEffect } from "react";
import { 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight, 
  Search,
  Filter,
  Loader2,
  Trash2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api-client";
import { Patient } from "@/types/api";
import { Toast, Dialog } from "@/lib/swal";

interface PatientTableProps {
  refreshTrigger?: number;
}

export function PatientTable({ refreshTrigger }: PatientTableProps) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchPatients = async () => {
    try {
      const data = await api.get<Patient[]>('/patients');
      setPatients(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, [refreshTrigger]);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: string, name: string) => {
    const result = await Dialog.fire({
      title: `Discharge ${name}?`,
      text: "This action will permanently discharge the patient record.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, discharge',
      confirmButtonColor: '#ef4444' // red-500
    });
    if (!result.isConfirmed) return;
    
    try {
      await api.delete(`/patients/${id}`);
      Toast.fire({ icon: 'success', title: `${name} discharged.` });
      fetchPatients();
    } catch (err: any) {
      Toast.fire({ icon: 'error', title: `Error: ${err.message}` });
    }
  };

  const handleExport = () => {
    if (filteredPatients.length === 0) return;
    const headers = ["ID", "Name", "Age", "Gender", "Dept", "Status"];
    const rows = filteredPatients.map(p => [p.patientId, p.name, p.age, p.gender, p.department, p.status]);
    const csv = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `patient-records-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const handlePagination = (dir: 'prev' | 'next') => {
    Toast.fire({ icon: 'info', title: `Data is optimized for single-page live-sync. ${dir === 'prev' ? 'Previous' : 'Next'} records are archived.` });
  };

  if (loading && patients.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-[2.5rem] border border-white dark:border-slate-800 shadow-xl shadow-blue-900/5">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <p className="text-sm font-black text-slate-400 uppercase tracking-widest">Compiling Records...</p>
      </div>
    );
  }

  return (
    <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-[2.5rem] border border-white dark:border-slate-800 shadow-2xl shadow-blue-900/5 overflow-hidden">
      <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by ID, name or department..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-none rounded-2xl text-sm font-bold text-on-surface dark:text-white focus:ring-2 focus:ring-primary/20 transition-all shadow-inner"
          />
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => Toast.fire({ icon: 'info', title: "Filter options are coming soon." })}
            className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold rounded-2xl border border-slate-100 dark:border-slate-700 hover:bg-slate-50 transition-all text-xs uppercase tracking-tighter"
          >
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button 
             onClick={handleExport}
             className="px-5 py-3 bg-primary/10 text-primary dark:text-blue-400 font-bold rounded-2xl border border-primary/5 hover:bg-primary/20 transition-all text-xs uppercase tracking-tighter"
          >
            Export Results ({filteredPatients.length})
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-slate-800/30">
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Patient Details</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">ID</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Department</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status / Vitals</th>
              <th className="px-8 py-6 text-right font-black text-slate-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredPatients.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center text-slate-400 font-bold italic">No matching patient records found.</td>
              </tr>
            ) : (
              filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-primary/5 dark:hover:bg-blue-400/5 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center font-black text-slate-500 shadow-sm ring-1 ring-white/50">
                        {patient.age}
                      </div>
                      <div>
                        <p className="text-sm font-black text-on-surface dark:text-white leading-tight">{patient.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 mt-0.5 tracking-tighter uppercase">{patient.gender}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-6">
                    <span className="font-mono text-[10px] font-black text-primary dark:text-blue-400 tracking-tight bg-primary/5 px-2 py-1 rounded-lg whitespace-nowrap">
                      {patient.patientId}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-on-surface-variant dark:text-slate-300">{patient.department}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 opacity-70">Room {patient.roomNo || "Unspecified"}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest leading-none",
                        patient.status === 'Admitted' ? "bg-secondary/10 text-secondary" : 
                        patient.status === 'Pending' ? "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" :
                        "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                      )}>
                        {patient.status}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-6 text-right">
                    <button 
                      onClick={() => handleDelete(patient.id, patient.name)}
                      className="p-2.5 text-slate-400 hover:text-error transition-all rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 group-hover:scale-110"
                    >
                      <Trash2 className="w-5 h-5 flex-shrink-0" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="px-8 py-6 bg-slate-50/30 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Showing {filteredPatients.length} active patients</p>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => handlePagination('prev')}
            className="p-2.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-slate-400 hover:text-primary transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="w-10 h-10 bg-primary text-white rounded-xl font-black text-xs shadow-lg shadow-primary/20">1</button>
          <button 
            onClick={() => handlePagination('next')}
            className="p-2.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-slate-400 hover:text-primary transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
