"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Loader2 } from "lucide-react";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    // Check local storage for the auth token
    const token = localStorage.getItem("auth_token");
    
    if (!token && pathname !== "/login") {
      router.push("/login");
    } else if (token && pathname === "/login") {
      router.push("/patients"); // redirect authenticated users away from login
    } else {
      setIsAuthenticated(true);
    }
  }, [pathname, router]);

  // Don't render content until we determined auth status, except for the login page itself
  if (isAuthenticated === null && pathname !== "/login") {
    return (
      <div className="fixed inset-0 bg-[#f7f9fb] dark:bg-[#191c1e] flex items-center justify-center z-[100]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
          <p className="text-sm font-black text-slate-400 uppercase tracking-widest leading-none">Verifying Clinical Identity...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
