import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Activity, 
  TrendingUp, 
  Users, 
  MessageSquare, 
  BrainCircuit, 
  Settings,
  Bell,
  Search,
  Zap
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ShellProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCitizenMode?: boolean;
  onCitizenModeToggle?: () => void;
}

const menuItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Analytics Hub' },
  { id: 'map', icon: MapIcon, label: 'Election Mood Map' },
  { id: 'sentiment', icon: Activity, label: 'Sentiment Radar' },
  { id: 'predict', icon: BrainCircuit, label: 'Swing Predictor' },
  { id: 'simulation', icon: Zap, label: 'Outcome Simulator' },
  { id: 'debates', icon: MessageSquare, label: 'Debate Analyzer' },
];

export default function Shell({ children, activeTab, setActiveTab, isCitizenMode, onCitizenModeToggle }: ShellProps) {
  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden border-4 border-slate-800">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900/80 border-r border-slate-800 flex flex-col z-50 backdrop-blur-xl">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="w-8 h-8 bg-cyan-500 rounded-sm rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            <div className="w-4 h-4 bg-slate-900 rounded-full" />
          </div>
          <div>
            <div className="text-[9px] text-cyan-400 font-bold uppercase tracking-[0.3em] mb-1 leading-none">Geometric balance</div>
            <div className="text-xl text-white font-black uppercase tracking-tighter leading-tight">Project <span className="text-cyan-500">PulseX</span></div>
          </div>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative",
                  isActive 
                    ? "text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)]" 
                    : "text-slate-400 hover:text-white hover:bg-white/5 active:scale-95"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "text-cyan-400" : "group-hover:text-cyan-400 transition-colors")} />
                <span className="font-bold text-xs uppercase tracking-wider">{item.label}</span>
                {isActive && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute left-0 w-1 h-6 bg-cyan-500 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-4">
          <button 
            onClick={onCitizenModeToggle}
            className={cn(
              "w-full flex items-center justify-center gap-2 py-2 text-[10px] font-bold rounded-lg transition-all overflow-hidden relative group border uppercase tracking-widest",
              isCitizenMode 
                ? "bg-rose-500 text-white border-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.3)]" 
                : "text-cyan-400 border-cyan-500/20 hover:bg-cyan-500/10"
            )}
          >
            <span className="relative z-10">{isCitizenMode ? 'CITIZEN MODE ACTIVE' : 'CITIZEN INSIGHT MODE'}</span>
          </button>
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden">
              <Users className="w-4 h-4 text-slate-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold tracking-wider text-slate-300 uppercase truncate">Operator L-4</p>
              <p className="text-[9px] text-slate-500 uppercase tracking-tighter truncate">Encryption Active</p>
            </div>
            <Settings className="w-4 h-4 text-slate-500 hover:text-cyan-400 cursor-pointer transition-colors" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.05)_0%,transparent_50%)]">
        {/* Top Navbar */}
        <header className="h-16 border-b border-cyan-500/30 bg-slate-900/80 flex items-center justify-between px-8 backdrop-blur-xl z-40">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative flex-1 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
              <input 
                type="text" 
                placeholder="Query constituency or sentiment trends..."
                className="w-full bg-slate-950/50 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-xs font-mono focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-700"
              />
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">Live Feed Active</span>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest hidden lg:block">
              12 MAY 2026 | 15:30:44 IST
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
                <Bell className="w-5 h-5 text-slate-400 hover:text-cyan-400 transition-colors" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-950" />
              </button>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Status Bar */}
        <footer className="h-8 bg-slate-950 border-t border-slate-800 flex items-center justify-between px-8 z-40">
          <div className="flex items-center gap-4 text-[9px] tracking-[0.2em] font-mono font-bold">
            <span className="text-slate-600 uppercase">System Context: <span className="text-emerald-500 uppercase">Operational</span></span>
            <div className="w-px h-3 bg-slate-800" />
            <span className="text-slate-600 uppercase">Node: <span className="text-cyan-500">X-ALPHA-01</span></span>
          </div>
          <div className="flex items-center gap-6 text-[9px] font-mono text-slate-600 font-bold uppercase tracking-widest">
            <span className="hidden sm:inline">Encryption: AES-256</span>
            <span className="hidden sm:inline">Telemetry: Nominal</span>
            <span>Latency: 14ms</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
