import React from 'react';
import { motion } from 'motion/react';
import { BrainCircuit, Sparkles } from 'lucide-react';
import { AIInsight } from '../../types';
import { clsx } from 'clsx';

interface InsightsStreamProps {
  insights: AIInsight[];
}

export default function InsightsStream({ insights }: InsightsStreamProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
          <BrainCircuit className="w-3 h-3" />
          Why It's Trending AI
        </h3>
        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-tighter">Live Link established</span>
      </div>
      
      <div className="space-y-3">
        {insights.map((insight, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative p-3 rounded-lg bg-slate-950/50 border-l-2 border-slate-800 hover:border-cyan-500/50 transition-all cursor-pointer overflow-hidden"
            style={{ borderLeftColor: insight.category === 'prediction' ? '#f43f5e' : '#06b6d4' }}
          >
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-1">
                <span className={clsx(
                  "text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded border mb-2 inline-block",
                  insight.category === 'prediction' ? "text-rose-500 border-rose-500/30 bg-rose-500/5" : "text-cyan-400 border-cyan-500/30 bg-cyan-500/5"
                )}>
                  {insight.category}
                </span>
                <span className="text-[8px] text-slate-600 font-mono">SYS-L4</span>
              </div>
              <h4 className="font-bold text-xs mb-1 text-slate-200 group-hover:text-cyan-400 transition-colors uppercase tracking-tight">{insight.title}</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed italic">"{insight.content}"</p>
            </div>
          </motion.div>
        ))}
      </div>
      
      <button className="w-full py-2 rounded-lg border border-slate-800 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 hover:text-cyan-400 hover:border-cyan-500/30 transition-all mt-4">
        Refresh Analytics
      </button>
    </div>
  );
}
