"use client";

import React, { useState } from 'react';
import { Stethoscope, Lock, Mail, Eye, EyeOff, ShieldCheck, Loader2 } from 'lucide-react';
import { api } from '@/lib/api-client';
import { useRouter } from 'next/navigation';
import { Toast } from '@/lib/swal';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await api.post<{ message: string; token: string; doctor: any }>('/login', {
        email,
        password
      });

      // Save credentials (mock session)
      localStorage.setItem('auth_token', response.token);
      localStorage.setItem('doctor_info', JSON.stringify(response.doctor));

      // Quick success animation then redirect
      Toast.fire({ icon: 'success', title: 'Authentication successful. Redirecting...' });
      router.push('/patients');
    } catch (err: any) {
      setError(err.message || 'Access Denied: Invalid clinical credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb] dark:bg-[#191c1e] flex flex-col md:flex-row font-inter transition-colors duration-300">
      {/* Left Panel: Clinical Branding */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-primary to-primary-container p-20 flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-primary shadow-2xl">
              <Stethoscope className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-white tracking-tighter leading-none">Saint Ethereal</h1>
              <p className="text-[10px] text-white/60 font-black uppercase tracking-[0.3em] mt-1">Medical Operations</p>
            </div>
          </div>

          <h2 className="text-5xl font-black text-white leading-tight mb-6">
            Precision Care <br />
            Powered by Intelligence.
          </h2>
          <p className="text-white/70 text-lg font-medium leading-relaxed max-w-md">
            Login to access your clinical dashboard, manage patient intake, and coordinate surgical schedules across all hospital wings.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-8 text-white/50 text-[10px] uppercase font-black tracking-widest mt-12 pt-8 border-t border-white/10">
           <span>v2.8.4 Enterprise</span>
           <span>Prisma Data Layer</span>
           <span>MySQL Secured</span>
        </div>

        {/* Abstract Clinical Shape */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white opacity-5 rounded-full -mr-64 -mt-64"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-container opacity-20 rounded-full -ml-32 -mb-32"></div>
      </div>

      {/* Right Panel: Login Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-20 relative overflow-hidden">
        <div className="w-full max-w-sm z-10">
          <div className="mb-10">
            <h3 className="text-2xl font-black text-blue-900 dark:text-blue-100 tracking-tight leading-none mb-3">
              Medical Officer Login
            </h3>
            <p className="text-sm font-bold text-slate-400">Enter your clinical ID to access the dashboard.</p>
          </div>

          {error && (
             <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-error/10 rounded-2xl flex items-center gap-3 animate-in fade-in duration-300">
                <ShieldCheck className="w-5 h-5 text-error" />
                <p className="text-xs font-bold text-error">{error}</p>
             </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Institutional Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-all" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="j.vance@saintethereal.med" 
                  className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold shadow-sm focus:ring-4 focus:ring-primary/10 transition-all text-on-surface dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between px-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Medical Key</label>
                <button type="button" className="text-[10px] font-black text-primary uppercase tracking-tighter hover:underline">Forgot Gatekeeper Code?</button>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-all" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Minimum 8 characters..." 
                  className="w-full pl-12 pr-12 py-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold shadow-sm focus:ring-4 focus:ring-primary/10 transition-all text-on-surface dark:text-white"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-primary transition-all"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 mb-4">
               <input type="checkbox" className="w-4 h-4 rounded border-slate-200 text-primary focus:ring-primary/20" />
               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Maintain Session Identity</span>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all text-sm flex items-center justify-center gap-3 group disabled:opacity-70 disabled:hover:scale-100"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Initialize Authentication</span>
                  <ShieldCheck className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="mt-12 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest opacity-60">
            Clinical Gatekeeper v3.2 • Secure Cloud Auth
          </p>
        </div>

        {/* Ambient Decorative Shapes */}
        <div className="absolute -bottom-10 -right-10 w-20 h-20 bg-primary/5 rounded-full"></div>
      </div>
    </div>
  );
}
