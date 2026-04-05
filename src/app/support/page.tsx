"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { 
  HelpCircle, 
  Search, 
  MessageCircle, 
  Mail, 
  Phone, 
  BookOpen, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Activity,
  HeartPulse
} from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How do I discharge a patient?",
    a: "Navigate to the Patient Management module, locate the patient in the directory, and click the discharge (trash) icon. Ensure all billing and follow-up clinical documentation is completed before final data removal."
  },
  {
    q: "How can I update inventory stock manually?",
    a: "Go to the Inventory page and use the 'New Purchase Order' button to register a stock increase. For error corrections, contact the Clinical Logistics administrator."
  },
  {
    q: "Where is the daily revenue report?",
    a: "The dashboard automatically visualizes real-time revenue and departmental spend. For a full PDF export, use the 'Export Report' button at the top of the Home Dashboard."
  },
  {
    q: "Can I schedule surgery rooms through the portal?",
    a: "Currently, room availability is integrated with admission logic. Dedicated surgical block scheduling is slated for the Phase 2 clinical update."
  }
];

export default function Support() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleFaq = (i: number) => {
    setOpenFaq(openFaq === i ? null : i);
  };

  return (
    <div className="min-h-screen bg-background text-on-background bg-[#f7f9fb] dark:bg-[#191c1e] transition-colors duration-300">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      <div className={cn(
        "flex flex-col min-h-screen transition-all duration-300",
        "lg:ml-64"
      )}>
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        
        <main className="flex-1 p-4 md:p-8 vignette">
          {/* Header & Search */}
          <header className="mb-12 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mx-auto mb-6 shadow-sm ring-1 ring-primary/5">
               <HelpCircle className="w-8 h-8" />
            </div>
            <h2 className="text-4xl font-black text-blue-900 dark:text-blue-100 tracking-tighter leading-none mb-4">
              How can we assist you?
            </h2>
            <p className="text-slate-500 dark:text-slate-400 font-bold mb-8">Access the clinical knowledge base or connect with our technical engineers.</p>
            
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search troubleshooting guides, FAQs, or system manuals..." 
                className="w-full pl-16 pr-6 py-4 bg-white dark:bg-slate-900 border-none rounded-[2rem] text-sm font-bold shadow-xl shadow-blue-900/5 dark:shadow-none focus:ring-4 focus:ring-primary/10 transition-all text-on-surface dark:text-white"
              />
            </div>
          </header>

          <div className="grid grid-cols-12 gap-8">
            {/* Action Tiles */}
            <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
              <div className="p-8 bg-white dark:bg-slate-900 rounded-[2rem] border border-white dark:border-slate-800 shadow-sm flex flex-col items-center text-center group hover:scale-[1.02] transition-all cursor-pointer">
                 <div className="p-4 bg-primary/10 text-primary rounded-2xl mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                    <MessageCircle className="w-6 h-6" />
                 </div>
                 <h3 className="text-sm font-black text-on-surface dark:text-white uppercase tracking-widest mb-2">Live Chat</h3>
                 <p className="text-[10px] text-slate-500 font-bold max-w-[120px]">Real-time technical assistance.</p>
              </div>
              <div className="p-8 bg-white dark:bg-slate-900 rounded-[2rem] border border-white dark:border-slate-800 shadow-sm flex flex-col items-center text-center group hover:scale-[1.02] transition-all cursor-pointer">
                 <div className="p-4 bg-secondary/10 text-secondary rounded-2xl mb-6 group-hover:bg-secondary group-hover:text-white transition-all">
                    <Mail className="w-6 h-6" />
                 </div>
                 <h3 className="text-sm font-black text-on-surface dark:text-white uppercase tracking-widest mb-2">Email Ticket</h3>
                 <p className="text-[10px] text-slate-500 font-bold max-w-[120px]">Response within 2 clinical hours.</p>
              </div>
              <div className="p-8 bg-white dark:bg-slate-900 rounded-[2rem] border border-white dark:border-slate-800 shadow-sm flex flex-col items-center text-center group hover:scale-[1.02] transition-all cursor-pointer">
                 <div className="p-4 bg-error/10 text-error rounded-2xl mb-6 group-hover:bg-error group-hover:text-white transition-all">
                    <Phone className="w-6 h-6" />
                 </div>
                 <h3 className="text-sm font-black text-on-surface dark:text-white uppercase tracking-widest mb-2">Priority Line</h3>
                 <p className="text-[10px] text-slate-500 font-bold max-w-[120px]">Emergency system bypass support.</p>
              </div>
            </div>

            {/* Knowledge Base & FAQs */}
            <div className="col-span-12 lg:col-span-8 space-y-6">
              <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-[2.5rem] border border-white dark:border-slate-800 p-10 shadow-sm">
                 <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                       <BookOpen className="w-5 h-5 text-primary" />
                       <h3 className="text-sm font-black text-on-surface dark:text-white uppercase tracking-widest">Common Clinical Procedures</h3>
                    </div>
                    <button className="text-[10px] font-black text-primary uppercase hover:underline flex items-center gap-1.5">
                       View All Guides <ExternalLink className="w-3 h-3" />
                    </button>
                 </div>

                 {/* FAQ List */}
                 <div className="space-y-4">
                    {faqs.map((faq, i) => (
                       <div key={i} className="border-b border-slate-100 dark:border-slate-800 last:border-none pb-4 last:pb-0 pt-4 first:pt-0">
                          <button 
                            onClick={() => toggleFaq(i)}
                            className="w-full flex items-center justify-between group"
                          >
                             <span className="text-sm font-bold text-on-surface dark:text-slate-300 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors text-left">{faq.q}</span>
                             {openFaq === i ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                          </button>
                          {openFaq === i && (
                             <div className="mt-4 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl animate-in slide-in-from-top-2 duration-300">
                                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{faq.a}</p>
                             </div>
                          )}
                       </div>
                    ))}
                 </div>
              </div>
            </div>

            {/* System Pulse Sidebar */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
               <div className="bg-gradient-to-br from-primary to-primary-container p-8 rounded-[2.5rem] text-white shadow-xl shadow-primary/20 relative overflow-hidden group transition-all duration-700">
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                       <Activity className="w-5 h-5" />
                       <h3 className="text-sm font-black uppercase tracking-widest">System Pulse</h3>
                    </div>
                    <div className="flex items-end gap-3 mb-4">
                       <p className="text-4xl font-black">99.8%</p>
                       <p className="text-[10px] font-bold opacity-80 mb-1">UPTIME RECORD</p>
                    </div>
                    <p className="text-[10px] font-bold opacity-70 leading-relaxed mb-8">All clinical nodes and cloud MySQL synchronization active. No disruptions reported in the last 72 hours.</p>
                    <button className="w-full py-4 bg-white/20 backdrop-blur-md rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/30 transition-all border border-white/10">
                       Full Diagnostic Report
                    </button>
                  </div>
                  <HeartPulse className="absolute -right-12 -bottom-12 w-48 h-48 opacity-10 rotate-12 transition-transform group-hover:scale-110 duration-1000" />
               </div>

               <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-[2.5rem] border border-white dark:border-slate-800 p-8 shadow-sm">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Latest Updates</h3>
                  <div className="space-y-6">
                    {[
                      { v: "v2.4.1", date: "April 02", desc: "Prisma data locking patch for concurrent admissions." },
                      { v: "v2.3.9", date: "March 28", desc: "Bento statistics layer performance optimization." }
                    ].map((item, i) => (
                       <div key={i}>
                          <div className="flex items-center justify-between mb-1">
                             <p className="text-xs font-black text-on-surface dark:text-white uppercase">{item.v}</p>
                             <p className="text-[10px] text-slate-400">{item.date}</p>
                          </div>
                          <p className="text-[10px] text-slate-500 font-bold">{item.desc}</p>
                       </div>
                    ))}
                  </div>
               </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
