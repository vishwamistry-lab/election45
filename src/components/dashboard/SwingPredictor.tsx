import React from 'react';
import { motion } from 'motion/react';
import { mockConstituencies } from '../../services/dataPool';
import { ShieldAlert, TrendingUp, MapPin, Users } from 'lucide-react';

export default function SwingPredictor() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tight">Swing Predictor</h2>
          <p className="text-slate-500 font-mono text-xs tracking-widest font-bold uppercase">High-Volatility Region Analysis</p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 rounded-lg bg-rose-500/5 border border-rose-500/20 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-500" />
            <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">12 Critical Zones</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {mockConstituencies.map((con, idx) => (
          <motion.div
            key={con.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel p-6 rounded-xl border border-slate-800 hover:border-cyan-500/30 transition-all group grid grid-cols-12 gap-6 items-center"
          >
            <div className="col-span-3">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 group-hover:border-cyan-500/30 transition-all">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-slate-100 uppercase tracking-tight">{con.name}</h4>
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">{con.state}</p>
                </div>
              </div>
            </div>

            <div className="col-span-2">
              <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mb-2">Incumbent</p>
              <div className="inline-block px-3 py-1 bg-slate-950 rounded border border-slate-800 text-[10px] font-black text-slate-400 uppercase">
                {con.currentParty}
              </div>
            </div>

            <div className="col-span-3">
              <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mb-3">Swing Probability</p>
              <div className="flex items-center gap-4">
                <div className="flex-1 h-1 bg-slate-950 rounded-full overflow-hidden shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${con.swingProbability}%` }}
                    className={clsx(
                      "h-full rounded-full transition-all duration-1000",
                      con.swingProbability > 50 ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.3)]' : 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                    )}
                  />
                </div>
                <span className={clsx(
                  "text-xs font-black font-mono",
                  con.swingProbability > 50 ? 'text-rose-500' : 'text-cyan-400'
                )}>{con.swingProbability}%</span>
              </div>
            </div>

            <div className="col-span-2">
              <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mb-2">Dominant Issue</p>
              <span className="text-[10px] font-bold text-slate-300 uppercase flex items-center gap-1.5">
                <TrendingUp className="w-3 h-3 text-cyan-400" />
                {con.topIssue}
              </span>
            </div>

            <div className="col-span-2 flex justify-end">
              <button className="px-4 py-2 bg-slate-950 hover:bg-cyan-500/10 border border-slate-800 hover:border-cyan-500/30 rounded text-[9px] font-black tracking-[0.2em] uppercase transition-all shadow-sm">
                Deep Analytics
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

import { clsx } from 'clsx';
