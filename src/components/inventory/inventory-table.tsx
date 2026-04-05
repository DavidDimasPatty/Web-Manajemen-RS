"use client";

import { useState, useEffect } from "react";
import { 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight, 
  AlertTriangle,
  ArrowUpRight,
  Loader2,
  Trash2,
  Search,
  Filter
} from "lucide-react";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api-client";
import { InventoryItem } from "@/types/api";
import { Toast, Dialog } from "@/lib/swal";

interface InventoryTableProps {
  refreshTrigger?: number;
}

export function InventoryTable({ refreshTrigger }: InventoryTableProps) {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchInventory = async () => {
    try {
      const data = await api.get<InventoryItem[]>('/inventory');
      setItems(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, [refreshTrigger]);

  const filteredItems = items.filter(i => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: string, name: string) => {
    const result = await Dialog.fire({
      title: `Delete ${name}?`,
      text: "This will remove the item from the inventory registry.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete',
      confirmButtonColor: '#ef4444'
    });
    if (!result.isConfirmed) return;
    
    try {
      await api.delete(`/inventory/${id}`);
      Toast.fire({ icon: 'success', title: `${name} deleted.` });
      fetchInventory();
    } catch (err: any) {
      Toast.fire({ icon: 'error', title: `Failed to delete: ${err.message}` });
    }
  };

  const handleExport = () => {
    if (filteredItems.length === 0) return;
    const headers = ["SKU", "Name", "Category", "Stock", "Max Stock", "Status", "Expiry"];
    const rows = filteredItems.map(i => [i.sku, i.name, i.category, i.stockLevel, i.maxStock, i.status, i.expiryDate || ""]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inventory-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  if (loading && items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-[2.5rem] border border-white dark:border-slate-800 shadow-xl shadow-blue-900/5 mt-6">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <p className="text-sm font-black text-slate-400 uppercase tracking-widest">Loading Inventory...</p>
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
            placeholder="Search by SKU, name or category..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-none rounded-2xl text-sm font-bold text-on-surface dark:text-white focus:ring-2 focus:ring-primary/20 transition-all shadow-inner"
          />
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => Toast.fire({ icon: 'info', title: "Category Filter module is under administrative maintenance." })}
            className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold rounded-2xl border border-slate-100 dark:border-slate-700 hover:bg-slate-50 transition-all text-xs uppercase tracking-tighter"
          >
            <Filter className="w-4 h-4 text-primary" />
            Category Filter
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-slate-800/30">
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">SKU / Item Name</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Stock Level</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Expiration</th>
              <th className="px-8 py-6 text-right font-black text-slate-400">Actions</th>
            </tr>
          </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-8 py-20 text-center text-slate-400 font-bold italic opacity-50">
                  No matching inventory items found.
                </td>
              </tr>
            ) : (
              filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-primary/5 dark:hover:bg-blue-400/5 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center p-2 ring-1 ring-slate-200 dark:ring-slate-700 shadow-sm overflow-hidden">
                        {item.image ? (
                           <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                           <span className="text-[10px] font-black text-slate-400 uppercase">{item.sku.split('-')[0]}</span>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-black text-on-surface dark:text-white leading-tight">{item.name}</p>
                        <p className="text-[10px] font-mono font-bold text-slate-400 mt-0.5 tracking-tighter uppercase">{item.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 bg-surface-container-highest dark:bg-slate-800 text-on-surface-variant dark:text-slate-400 text-[10px] font-black rounded-lg uppercase tracking-widest border border-slate-100 dark:border-slate-700">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs font-black text-on-surface-variant dark:text-slate-300">
                          {item.stockLevel} <span className="text-slate-400 font-bold">/ {item.maxStock}</span>
                        </span>
                        <span className="text-[10px] font-black text-primary dark:text-blue-400">{Math.round((item.stockLevel/item.maxStock)*100)}%</span>
                      </div>
                      <div className="w-32 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all duration-1000",
                            (item.stockLevel/item.maxStock) < 0.2 ? "bg-error" : 
                            (item.stockLevel/item.maxStock) < 0.5 ? "bg-secondary" : "bg-primary dark:bg-blue-400"
                          )}
                          style={{ width: `${(item.stockLevel/item.maxStock)*100}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "px-2.5 py-1 rounded-full flex items-center gap-1.5",
                        item.status === 'Critically Low' ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" :
                        item.status === 'Low Warning' ? "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" :
                        "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                      )}>
                        {item.status === 'Critically Low' && <AlertTriangle className="w-3 h-3" />}
                        <span className="text-[10px] font-black uppercase tracking-widest leading-none">{item.status}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-on-surface-variant dark:text-slate-300">
                        {item.expiryDate ? new Date(item.expiryDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '--'}
                      </span>
                      {item.expiryWarning && <span className="text-[9px] font-black text-error uppercase mt-0.5 tracking-tighter">{item.expiryWarning}</span>}
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button 
                      onClick={() => handleDelete(item.id, item.name)}
                      className="p-2 text-slate-400 hover:text-error transition-all rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="px-8 py-6 bg-slate-50/30 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-6">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Results: {filteredItems.length} SKU</p>
           <button 
             onClick={handleExport}
             className="flex items-center gap-2 text-primary font-black text-[10px] uppercase hover:underline"
           >
              <ArrowUpRight className="w-3 h-3" />
              <span>Export Report</span>
           </button>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => Toast.fire({ icon: 'info', title: "Top record access only." })}
            className="p-2.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-slate-400 hover:text-primary transition-all group"
          >
            <ChevronLeft className="w-4 h-4 group-active:-translate-x-1 transition-transform" />
          </button>
          <button className="w-10 h-10 bg-primary text-white rounded-xl font-black text-xs shadow-lg shadow-primary/20">1</button>
          <button 
            onClick={() => Toast.fire({ icon: 'info', title: "Next page records are being archived." })}
            className="p-2.5 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-slate-400 hover:text-primary transition-all group"
          >
            <ChevronRight className="w-4 h-4 group-active:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
