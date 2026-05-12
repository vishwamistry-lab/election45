import React from 'react';
import { motion } from 'motion/react';
import { Search, Hash, MessageSquare, TrendingUp } from 'lucide-react';

const keywords = [
  { text: 'Unemployment', sentiment: 'negative', score: 85, vol: 'heavy' },
  { text: 'Development', sentiment: 'positive', score: 62, vol: 'moderate' },
  { text: 'Corruption', sentiment: 'negative', score: 45, vol: 'low' },
  { text: 'Digital India', sentiment: 'positive', score: 78, vol: 'heavy' },
  { text: 'Inflation', sentiment: 'negative', score: 92, vol: 'heavy' },
  { text: 'Education', sentiment: 'neutral', score: 55, vol: 'moderate' },
  { text: 'Healthcare', sentiment: 'positive', score: 48, vol: 'low' },
  { text: 'Roads', sentiment: 'neutral', score: 35, vol: 'moderate' },
  { text: 'Social Welfare', sentiment: 'positive', score: 66, vol: 'heavy' },
  { text: 'Youth Policy', sentiment: 'neutral', score: 71, vol: 'moderate' },
];

export default function SentimentRadar() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tight">Sentiment Radar</h2>
          <p className="text-slate-500 font-mono text-xs tracking-widest font-bold uppercase">Real-time Conversation Analytics</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-8 glass-panel p-8 rounded-xl border border-slate-800 overflow-hidden relative min-h-[500px]">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[400px] h-[400px] border border-cyan-500 rounded-full animate-[ping_10s_infinite]" />
              <div className="w-[300px] h-[300px] border border-cyan-500 rounded-full animate-[ping_8s_infinite]" />
              <div className="w-[200px] h-[200px] border border-cyan-500 rounded-full animate-[ping_6s_infinite]" />
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-4 gap-4">
            {keywords.map((kw, idx) => (
              <motion.div
                key={kw.text}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className={clsx(
                  "p-4 rounded-lg border transition-all cursor-pointer group hover:scale-105 active:scale-95",
                  kw.sentiment === 'positive' ? 'bg-emerald-500/5 border-emerald-500/10 hover:border-emerald-500' : 
                  kw.sentiment === 'negative' ? 'bg-rose-500/5 border-rose-500/10 hover:border-rose-500' :
                  'bg-white/5 border-slate-800 hover:border-cyan-500/50'
                )}
              >
                <div className="flex justify-between items-start mb-2">
                  <Hash className={clsx(
                    "w-3 h-3",
                    kw.sentiment === 'positive' ? 'text-emerald-500' : kw.sentiment === 'negative' ? 'text-rose-500' : 'text-slate-500'
                  )} />
                  <span className="text-[9px] font-mono opacity-40 font-bold">{kw.score}%</span>
                </div>
                <h4 className="font-bold text-xs truncate uppercase tracking-tight">{kw.text}</h4>
                <div className="mt-2 h-1 w-full bg-slate-950 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${kw.score}%` }}
                    className={clsx(
                      "h-full rounded-full",
                      kw.sentiment === 'positive' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 
                      kw.sentiment === 'negative' ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]' : 'bg-slate-700'
                    )}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-xl border border-slate-800">
            <h3 className="text-[10px] font-bold mb-4 flex items-center gap-2 text-cyan-400 uppercase tracking-widest">
              <TrendingUp className="w-4 h-4" />
              Hot Topics
            </h3>
            <div className="space-y-4">
              {['#EconomicReform', '#VoterRights', '#StateElections2026', '#DigitalPulse'].map(tag => (
                <div key={tag} className="flex justify-between items-center group cursor-pointer p-2 rounded hover:bg-white/5 transition-all">
                  <span className="text-[11px] font-mono text-slate-400 group-hover:text-cyan-400 transition-colors uppercase font-bold">{tag}</span>
                  <div className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[8px] text-slate-500 font-bold uppercase">Trending</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6 rounded-xl border border-slate-800 bg-slate-950/40">
            <h3 className="text-[10px] font-bold text-rose-500 mb-4 flex items-center gap-2 uppercase tracking-widest">
              <MessageSquare className="w-4 h-4" />
              Recent Public Citations
            </h3>
            <div className="space-y-4 font-mono text-[10px] text-slate-500">
              <p className="border-l border-rose-500/30 pl-3 py-1 italic leading-relaxed">
                "Infrastructure in Mumbai North is at a breaking point. Need better drainage."
              </p>
              <p className="border-l border-cyan-500/30 pl-3 py-1 italic leading-relaxed">
                "Digital India initiatives have changed how I process farm payments in Rural Karnataka."
              </p>
              <p className="border-l border-rose-500/30 pl-3 py-1 italic leading-relaxed">
                "Why is inflation still the #1 topic but nobody has a real plan for it?"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { clsx } from 'clsx';
