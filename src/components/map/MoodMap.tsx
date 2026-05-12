import { motion } from 'motion/react';

interface MoodMapProps {
  onStateSelect?: (state: string) => void;
}

// Simplified SVG Map of India (Paths for major states)
export default function MoodMap({ onStateSelect }: MoodMapProps) {
  const states = [
    { id: 'UP', name: 'Uttar Pradesh', d: 'M 150 150 L 200 130 L 230 160 L 210 200 L 160 190 Z', mood: 'anger' },
    { id: 'MH', name: 'Maharashtra', d: 'M 120 220 L 160 210 L 180 250 L 140 270 L 100 240 Z', mood: 'trust' },
    { id: 'KA', name: 'Karnataka', d: 'M 130 280 L 160 270 L 170 310 L 140 320 Z', mood: 'uncertainty' },
    { id: 'WB', name: 'West Bengal', d: 'M 250 180 L 270 170 L 280 210 L 260 220 Z', mood: 'dissatisfaction' },
    { id: 'TN', name: 'Tamil Nadu', d: 'M 160 330 L 180 320 L 190 360 L 170 370 Z', mood: 'support' },
    { id: 'GJ', name: 'Gujarat', d: 'M 80 180 L 120 170 L 130 210 L 100 220 Z', mood: 'trust' },
    { id: 'RJ', name: 'Rajasthan', d: 'M 100 130 L 150 120 L 160 170 L 110 180 Z', mood: 'uncertainty' },
  ];

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'anger': return 'fill-rose-500/30 stroke-rose-500';
      case 'trust': return 'fill-cyan-500/30 stroke-cyan-500';
      case 'support': return 'fill-emerald-500/30 stroke-emerald-500';
      case 'dissatisfaction': return 'fill-amber-500/30 stroke-amber-500';
      case 'uncertainty': return 'fill-slate-500/30 stroke-slate-500';
      default: return 'fill-white/5 stroke-white/10';
    }
  };

  return (
    <div className="relative w-full h-[500px] flex flex-col bg-slate-900/60 rounded-xl border border-slate-800 overflow-hidden group">
      <div className="flex-1 relative flex items-center justify-center">
        <div className="absolute top-6 left-6 z-10">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            Election Mood Map
          </h3>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Territorial Sentiment Intensity</p>
        </div>

        <div className="absolute top-6 right-6 flex gap-2">
          <div className="px-3 py-1 bg-rose-500/10 border border-rose-500/50 rounded text-[10px] text-rose-500 font-bold uppercase tracking-wider">Anger High</div>
          <div className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/50 rounded text-[10px] text-cyan-500 font-bold uppercase tracking-wider">Support Stability</div>
        </div>

        <svg 
          viewBox="0 0 400 400" 
          className="w-full h-full max-w-sm drop-shadow-[0_0_30px_rgba(6,182,212,0.05)]"
        >
          {states.map((state) => (
            <motion.path
              key={state.id}
              d={state.d}
              className={`transition-all duration-500 cursor-pointer stroke-[1px] ${getMoodColor(state.mood)} hover:fill-opacity-80`}
              whileHover={{ scale: 1.05, strokeWidth: 2 }}
              onClick={() => onStateSelect?.(state.name)}
            >
              <title>{state.name}: {state.mood.toUpperCase()}</title>
            </motion.path>
          ))}
        </svg>

        {/* Decorative cyber grid overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[linear-gradient(rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Bottom Issue Ticker */}
      <div className="h-12 border-t border-slate-800 flex items-center bg-slate-950/50 backdrop-blur-md">
        <div className="bg-slate-950 px-4 h-full flex items-center font-black text-[10px] border-r border-slate-800 uppercase tracking-widest text-slate-400">Trending Issues:</div>
        <div className="flex-1 overflow-hidden flex items-center px-4 gap-8 text-[10px] text-slate-500 font-mono font-bold uppercase">
          <span className="flex items-center gap-2 flex-shrink-0 animate-pulse-slow"><span className="w-1 h-1 bg-amber-500 rounded-full"></span> INFLATION <span className="text-rose-500">+12%</span></span>
          <span className="flex items-center gap-2 flex-shrink-0"><span className="w-1 h-1 bg-cyan-500 rounded-full"></span> TECH JOBS <span className="text-emerald-500">+8%</span></span>
          <span className="flex items-center gap-2 flex-shrink-0"><span className="w-1 h-1 bg-slate-500 rounded-full"></span> INFRASTRUCTURE <span className="text-cyan-400">+24%</span></span>
          <span className="flex items-center gap-2 flex-shrink-0"><span className="w-1 h-1 bg-indigo-500 rounded-full"></span> HEALTHCARE <span className="text-indigo-400">Stable</span></span>
        </div>
      </div>
    </div>
  );
}
