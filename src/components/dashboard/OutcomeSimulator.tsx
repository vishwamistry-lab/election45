import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserPlus, UserMinus, TrendingUp, HelpCircle, Save, Settings } from 'lucide-react';
import { generateOutcomeSimulation } from '../../services/aiService';
import { clsx } from 'clsx';

export default function OutcomeSimulator() {
  const [turnout, setTurnout] = useState(65);
  const [swing, setSwing] = useState(0);
  const [loading, setLoading] = useState(false);
  const [simulation, setSimulation] = useState<any>(null);

  const runSimulation = async () => {
    setLoading(true);
    const scenario = `Turnout: ${turnout}%, Swing towards opposition: ${swing}%. Major alliance changes: none.`;
    const result = await generateOutcomeSimulation(scenario);
    setSimulation(result);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tight">Outcome Simulator</h2>
          <p className="text-slate-500 font-mono text-xs tracking-widest font-bold uppercase">Advanced Predictive Modeling v4.2</p>
        </div>
        <button 
          onClick={runSimulation}
          disabled={loading}
          className="px-8 py-4 bg-rose-500 text-white font-bold rounded-lg shadow-[0_0_20px_rgba(244,63,94,0.3)] hover:scale-101 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-2 uppercase text-xs tracking-widest"
        >
          {loading ? 'Processing Scenario...' : 'Execute Simulation'}
          {!loading && <Save className="w-4 h-4" />}
        </button>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Controls */}
        <div className="col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-xl border border-slate-800 bg-slate-900/60">
            <h3 className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Variable Controls
            </h3>
            
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Estimated Voter Turnout</label>
                  <span className="text-xl font-black text-cyan-400 font-mono">{turnout}%</span>
                </div>
                <input 
                  type="range" min="0" max="100" value={turnout}
                  onChange={(e) => setTurnout(parseInt(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Opposition Swing Intensity</label>
                  <span className="text-xl font-black text-rose-500 font-mono">{swing}%</span>
                </div>
                <input 
                  type="range" min="-20" max="20" value={swing}
                  onChange={(e) => setSwing(parseInt(e.target.value))}
                  className="w-full accent-rose-500"
                />
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-slate-950 border border-slate-800">
            <h4 className="text-[10px] font-bold text-cyan-400 mb-3 flex items-center gap-2 uppercase tracking-widest">
              <HelpCircle className="w-4 h-4" />
              Simulation Logic
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed italic">
              "Neural weights are adjusted based on historical turnout patterns. Higher turnout usually triggers anti-incumbency multipliers in urban sectors."
            </p>
          </div>
        </div>

        {/* Results */}
        <div className="col-span-8">
          <div className="glass-panel rounded-xl p-8 border border-slate-800 h-full relative overflow-hidden flex flex-col">
            {!simulation ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
                <TrendingUp className="w-16 h-16 text-slate-800 mb-4" />
                <h4 className="text-xl font-bold text-slate-700 uppercase tracking-tighter">Awaiting Parameters</h4>
                <p className="text-xs text-slate-600 max-w-xs mt-2 italic px-4">Adjust the variables and execute simulation to see predicted seat distribution.</p>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Predicted Seat Distribution</h3>
                  <div className="flex h-10 w-full rounded-lg overflow-hidden border border-slate-800 bg-slate-950 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]">
                    {simulation.results.map((r: any, idx: number) => (
                      <motion.div
                        key={r.party}
                        initial={{ width: 0 }}
                        animate={{ width: `${(r.seats / 543) * 100}%` }}
                        className={clsx(
                          "h-full relative group border-r border-slate-950 last:border-0",
                          idx === 0 ? "bg-cyan-500" : idx === 1 ? "bg-rose-500" : "bg-slate-700"
                        )}
                        whileHover={{ brightness: 1.2 }}
                      >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {simulation.results.map((r: any, idx: number) => (
                    <div key={r.party} className="p-4 rounded-lg bg-slate-950 border border-slate-800 flex justify-between items-center group hover:border-slate-700 transition-all">
                      <div className="flex items-center gap-3">
                        <div className={clsx("w-3 h-3 rounded-sm rotate-45", idx === 0 ? "bg-cyan-500" : idx === 1 ? "bg-rose-500" : "bg-slate-700")} />
                        <span className="font-bold text-[10px] text-slate-400 uppercase tracking-widest">{r.party}</span>
                      </div>
                      <span className="text-2xl font-black text-white font-mono">{r.seats} <span className="text-[10px] text-slate-600 font-bold uppercase ml-1">Seats</span></span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-slate-900/60 rounded-lg border border-slate-800 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                  <h4 className="text-[9px] font-bold text-cyan-400 uppercase tracking-[0.3em] mb-3">AI Strategic Outlook</h4>
                  <p className="text-[13px] text-slate-300 leading-relaxed font-medium italic">
                    "{simulation.outlook}"
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
