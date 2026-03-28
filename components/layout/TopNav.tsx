"use client"

import { Search, Bell } from "lucide-react"

export function TopNav() {
  return (
    <header className="h-20 bg-transparent flex items-center justify-between px-10 relative z-20">
      <div className="flex items-center gap-4 w-[400px] relative group">
        <Search className="w-4 h-4 text-text-tertiary absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-primary transition-colors" />
        <input 
          type="text" 
          placeholder="Search suppliers, SKUs, or intel..." 
          className="bg-white/[0.03] backdrop-blur-md border border-white/[0.05] rounded-2xl pl-11 pr-4 py-2.5 text-[13px] text-text-primary focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white/[0.05] w-full transition-all shadow-inner focus:shadow-[0_0_20px_rgba(139,92,246,0.15)] placeholder:text-text-tertiary"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-text-tertiary font-mono px-1.5 py-0.5 rounded-lg border border-white/5 bg-white/[0.02]">
          ⌘K
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative cursor-pointer text-text-tertiary hover:text-white transition-colors p-2 rounded-xl hover:bg-white/[0.05]">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#F43F5E] shadow-[0_0_10px_rgba(244,63,94,0.8)] rounded-full animate-pulse-slow" />
        </div>
        
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-9 h-9 rounded-full bg-white/[0.05] overflow-hidden border border-white/10 group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all">
            <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="User" />
          </div>
        </div>
      </div>
    </header>
  )
}
