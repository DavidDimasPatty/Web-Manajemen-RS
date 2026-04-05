"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { 
  User, 
  Settings as SettingsIcon, 
  ShieldCheck, 
  Bell, 
  Globe, 
  Database,
  Save,
  CheckCircle2,
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

export default function Settings() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("doctor_info");
    router.push("/login");
  };

  const tabs = [
    { id: "profile", label: "Account Profile", icon: User },
    { id: "security", label: "Privacy & Security", icon: ShieldCheck },
    { id: "notifications", label: "Email Alerts", icon: Bell },
    { id: "system", label: "Clinical System", icon: Database },
  ];

  return (
    <div className="min-h-screen bg-background text-on-background bg-[#f7f9fb] dark:bg-[#191c1e] transition-colors duration-300">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      <div className={cn(
        "flex flex-col min-h-screen transition-all duration-300",
        "lg:ml-64"
      )}>
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        
        <main className="flex-1 p-4 md:p-8 vignette">
          <header className="mb-10">
            <h2 className="text-3xl font-black text-blue-900 dark:text-blue-100 tracking-tight leading-none mb-2">
              System Settings
            </h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Manage your administrative profile and hospital ecosystem preferences.</p>
          </header>

          <div className="grid grid-cols-12 gap-8 items-start">
            {/* Sidebar Tabs */}
            <div className="col-span-12 lg:col-span-3 space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl font-black text-sm transition-all duration-300",
                    activeTab === tab.id 
                      ? "bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]" 
                      : "text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800"
                  )}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}

              <div className="pt-8 mt-8 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl font-black text-sm transition-all duration-300 text-error hover:bg-error/10 hover:scale-[1.02]"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out of Clinical Portal
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="col-span-12 lg:col-span-9 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-[2.5rem] border border-white dark:border-slate-800 p-10 shadow-2xl shadow-blue-900/5 min-h-[600px] flex flex-col relative overflow-hidden">
              <div className="relative z-10 flex-1">
                {activeTab === 'profile' && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-center gap-6 pb-8 border-b border-slate-100 dark:border-slate-800">
                      <div className="relative group">
                        <img 
                          src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200" 
                          alt="Profile" 
                          className="w-24 h-24 rounded-3xl object-cover ring-4 ring-primary/10 shadow-lg"
                        />
                        <button className="absolute -bottom-2 -right-2 bg-white dark:bg-slate-800 p-2 rounded-xl shadow-md border border-slate-100 dark:border-slate-700 text-primary transition-transform hover:scale-110">
                          <Globe className="w-4 h-4" />
                        </button>
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-blue-900 dark:text-white leading-none">Dr. Julian Vance</h3>
                        <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-widest">Medical Officer • Saint Ethereal</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">First Name</label>
                        <input type="text" defaultValue="Julian" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border-none rounded-2xl text-sm font-bold text-on-surface dark:text-white focus:ring-2 focus:ring-primary/20 transition-all shadow-inner" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Last Name</label>
                        <input type="text" defaultValue="Vance" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border-none rounded-2xl text-sm font-bold text-on-surface dark:text-white focus:ring-2 focus:ring-primary/20 transition-all shadow-inner" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Professional Headline</label>
                        <input type="text" defaultValue="Chief of Surgery & Lead Clinical Administrator" className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border-none rounded-2xl text-sm font-bold text-on-surface dark:text-white focus:ring-2 focus:ring-primary/20 transition-all shadow-inner" />
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'security' && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <h3 className="text-xl font-black text-blue-900 dark:text-white">Security & Access Control</h3>
                    <div className="grid grid-cols-1 gap-6">
                       <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-white dark:border-slate-800 relative group overflow-hidden">
                          <div className="relative z-10 flex items-center justify-between">
                            <div>
                               <p className="text-sm font-black text-on-surface dark:text-white">Two-Factor Authentication</p>
                               <p className="text-xs text-slate-500 font-bold mt-1">Protect your administrative clinical portal.</p>
                            </div>
                            <div className="w-12 h-6 bg-secondary rounded-full relative p-1 cursor-pointer">
                               <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                            </div>
                          </div>
                       </div>
                       <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-white dark:border-slate-800">
                          <p className="text-sm font-black text-on-surface dark:text-white mb-4">Change Administrative Password</p>
                          <div className="space-y-4">
                             <input type="password" placeholder="Current Password" className="w-full px-5 py-3.5 bg-white dark:bg-slate-800 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 transition-all shadow-sm" />
                             <input type="password" placeholder="New Strong Password" className="w-full px-5 py-3.5 bg-white dark:bg-slate-800 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 transition-all shadow-sm" />
                          </div>
                       </div>
                    </div>
                  </div>
                )}

                {activeTab === 'notifications' && (
                   <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <h3 className="text-xl font-black text-blue-900 dark:text-white">Communication Preferences</h3>
                      <div className="space-y-4">
                        {[
                          { title: "Critical Medical Alerts", sub: "Receive emergency notifications via priority SMS.", active: true },
                          { title: "Inventory Level Warnings", sub: "Triggered when SKU drops below critical 15%.", active: true },
                          { title: "Shift Swap Requests", sub: "Personnel coordination notifications.", active: false },
                          { title: "Analytical Daily Digests", sub: "Morning summary of revenue and intake.", active: true }
                        ].map((item, i) => (
                           <div key={i} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl">
                              <div>
                                <p className="text-sm font-black text-on-surface dark:text-white">{item.title}</p>
                                <p className="text-[10px] text-slate-500 font-bold">{item.sub}</p>
                              </div>
                              <input type="checkbox" defaultChecked={item.active} className="w-5 h-5 rounded-lg border-2 border-slate-200 text-primary focus:ring-0 cursor-pointer" />
                           </div>
                        ))}
                      </div>
                   </div>
                )}

                {activeTab === 'system' && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <h3 className="text-xl font-black text-blue-900 dark:text-white">Clinical Environment Config</h3>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Backend API Endpoint</label>
                        <div className="flex gap-3">
                           <input type="text" readOnly value="http://localhost:5000/api" className="flex-1 px-5 py-3.5 bg-slate-50 dark:bg-slate-800/70 border-none rounded-2xl text-xs font-mono font-bold text-primary dark:text-blue-400" />
                           <button className="px-4 bg-slate-100 dark:bg-slate-700 text-slate-500 rounded-xl hover:bg-primary hover:text-white transition-all">
                              <SettingsIcon className="w-4 h-4" />
                           </button>
                        </div>
                      </div>
                      <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10">
                         <div className="flex items-center gap-3 mb-2">
                            <ShieldCheck className="w-5 h-5 text-primary" />
                            <p className="text-sm font-black text-primary uppercase tracking-tighter">System Integrity</p>
                         </div>
                         <p className="text-[10px] font-bold text-slate-500 leading-relaxed">
                            Connectivity to MySQL Database (hospital_db) is currently stable. Latency: 14ms. Prisma ORM heartbeat active.
                         </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Footer */}
              <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between sticky bottom-0 bg-white/60 dark:bg-slate-900/60 py-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Modified: Today at 23:45 AM</p>
                <button 
                  onClick={handleSave}
                  className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all text-sm group"
                >
                  {saved ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 animate-bounce" />
                      <span>Changes Saved!</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                      <span>Sync Preferences</span>
                    </>
                  )}
                </button>
              </div>

              {/* Background Art */}
              <SettingsIcon className="absolute -right-20 -bottom-20 w-80 h-80 text-primary/5 dark:text-white/5 rotate-12 pointer-events-none" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
