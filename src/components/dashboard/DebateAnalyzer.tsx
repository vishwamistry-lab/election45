import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Mic2, BarChart, ShieldCheck } from 'lucide-react';

const mockDebates = [
  { 
    speaker: 'Representative A', 
    quote: "Our economic policy is built on the pillars of sustainability and robust infrastructure growth for every sector.",
    metrics: { confidence: 88, impact: 72, emotionalTone: 'Determined' }
  },
  { 
    speaker: 'Opposition Leader B', 
    quote: "The current trajectory fails to address the root causes of systemic inflation in regional supply chains.",
    metrics: { confidence: 94, impact: 85, emotionalTone: 'Critical' }
  },
];

export default function DebateAnalyzer() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tight">AI Debate Analyzer</h2>
          <p className="text-slate-500 font-mono text-xs tracking-widest font-bold uppercase">Real-time Rhetorical Linguistics</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 glass-panel p-8 rounded-xl border border-slate-800 flex items-center gap-8 relative overflow-hidden bg-slate-900/40">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent pointer-events-none" />
          <div className="w-24 h-24 rounded-full border-2 border-cyan-500 flex items-center justify-center bg-cyan-500/10 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
            <Mic2 className="w-10 h-10 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-black mb-2 text-white uppercase tracking-tight">Live Stream Monitoring</h3>
            <p className="text-slate-400 text-sm max-w-xl italic leading-relaxed">
              Connected to AI broadcast infrastructure. System is currently analyzing rhetorical variance and linguistic markers in active political discourse.
            </p>
          </div>
        </div>

        <div className="col-span-8 space-y-6">
          {mockDebates.map((debate, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-6 rounded-xl border border-slate-800 hover:border-cyan-500/20 transition-all flex gap-6 group"
            >
              <div className="w-1 h-auto bg-cyan-500 rounded-full opacity-30 group-hover:opacity-100 transition-opacity" />
              <div className="flex-1 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-[0.2em]">{debate.speaker}</span>
                  <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">Sentiment: {debate.metrics.emotionalTone}</span>
                </div>
                <p className="text-lg font-medium italic text-slate-200">"{debate.quote}"</p>
                <div className="grid grid-cols-3 gap-6 pt-4 border-t border-slate-800">
                  <div>
                    <p className="text-[9px] text-slate-500 font-bold uppercase mb-2 tracking-widest">Confidence</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1 bg-slate-800 rounded-full">
                        <div className="h-full bg-cyan-500" style={{ width: `${debate.metrics.confidence}%` }} />
                      </div>
                      <span className="text-xs text-cyan-400 font-black font-mono">{debate.metrics.confidence}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 font-bold uppercase mb-2 tracking-widest">Public Impact</p>
                    <div className="flex items-center gap-3">
                       <div className="flex-1 h-1 bg-slate-800 rounded-full">
                        <div className="h-full bg-rose-500" style={{ width: `${debate.metrics.impact}%` }} />
                      </div>
                      <span className="text-xs text-rose-500 font-black font-mono">{debate.metrics.impact}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 font-bold uppercase mb-2 tracking-widest">Keyword Synergy</p>
                    <span className="text-xs text-slate-300 font-mono font-bold uppercase tracking-widest bg-slate-950 px-2 py-0.5 rounded border border-slate-800">High-Match</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-xl border border-slate-800 flex flex-col h-full bg-slate-900/60">
            <h3 className="text-[10px] font-bold mb-6 flex items-center gap-2 text-cyan-400 uppercase tracking-widest">
              <BarChart className="w-4 h-4" />
              Keyword Impact Analysis
            </h3>
            <div className="space-y-4 flex-1">
              {[
                { word: 'Infrastructure', impact: '+12%', type: 'positive' },
                { word: 'Supply Chain', impact: '-5%', type: 'negative' },
                { word: 'Policy Reform', impact: '+8%', type: 'positive' },
                { word: 'Voter Education', impact: '+15%', type: 'positive' },
              ].map(w => (
                <div key={w.word} className="flex justify-between items-center p-3 rounded-lg bg-slate-950 border border-slate-800 group hover:border-cyan-500/20 transition-all">
                  <span className="text-[11px] font-bold text-slate-300 uppercase tracking-tight">{w.word}</span>
                  <span className={clsx(
                    "text-[10px] font-black font-mono",
                    w.type === 'positive' ? 'text-emerald-500' : 'text-rose-500'
                  )}>{w.impact}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-3 bg-slate-950 rounded-lg border border-slate-800">
               <div className="flex items-center gap-2 mb-2 text-cyan-400">
                 <ShieldCheck className="w-4 h-4" />
                 <span className="text-[9px] font-bold uppercase tracking-widest">AI Verification</span>
               </div>
               <p className="text-[11px] text-slate-500 leading-relaxed italic">
                 "Speakers from the West are currently over-representing supply metrics by 12% relative to verified logistics data."
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { clsx } from 'clsx';
