import React, { useState, useEffect } from 'react';
import Shell from './components/layout/Shell.tsx';
import MoodMap from './components/map/MoodMap.tsx';
import PulseMeter from './components/charts/PulseMeter.tsx';
import IssueTracker from './components/charts/IssueTracker.tsx';
import InsightsStream from './components/dashboard/InsightsStream.tsx';
import SwingPredictor from './components/dashboard/SwingPredictor.tsx';
import OutcomeSimulator from './components/dashboard/OutcomeSimulator.tsx';
import { mockTrends, publicIssues } from './services/dataPool.ts';
import { AIInsight } from './types.ts';
import { motion } from 'motion/react';
import { Zap, Target, BarChart3, TrendingUp, ShieldAlert } from 'lucide-react';
import { clsx } from 'clsx';

import SentimentRadar from './components/dashboard/SentimentRadar.tsx';

import DebateAnalyzer from './components/dashboard/DebateAnalyzer.tsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isCitizenMode, setIsCitizenMode] = useState(false);
  const [insights, setInsights] = useState<AIInsight[]>([
    {
      title: "Anti-Incumbency Surge",
      content: "AI detected a 14% rise in critical terminology in urban social clusters over the last 48 hours.",
      category: 'prediction',
      timestamp: new Date().toISOString()
    },
    {
      title: "Rural Support Stabilization",
      content: "Recent infrastructure announcements have mitigated negative sentiment in the western corridors.",
      category: 'sentiment',
      timestamp: new Date().toISOString()
    }
  ]);

  useEffect(() => {
    // Transform insights based on citizen mode
    if (isCitizenMode) {
      setInsights([
        {
          title: "Public Mood: Concerned",
          content: "More people in cities are expressing frustration about current policies.",
          category: 'prediction',
          timestamp: new Date().toISOString()
        },
        {
          title: "Improved Confidence in Villages",
          content: "New road and power projects are making voters feel more hopeful in rural areas.",
          category: 'sentiment',
          timestamp: new Date().toISOString()
        }
      ]);
    } else {
      setInsights([
        {
          title: "Anti-Incumbency Surge",
          content: "AI detected a 14% rise in critical terminology in urban social clusters over the last 48 hours.",
          category: 'prediction',
          timestamp: new Date().toISOString()
        },
        {
          title: "Rural Support Stabilization",
          content: "Recent infrastructure announcements have mitigated negative sentiment in the western corridors.",
          category: 'sentiment',
          timestamp: new Date().toISOString()
        }
      ]);
    }
  }, [isCitizenMode]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { label: 'SENTIMENT INDEX', value: '62.4', delta: '+2.1%', icon: TrendingUp, color: 'text-cyan-500' },
    { label: 'SWING RISK', value: 'High', delta: '14 Seats', icon: ShieldAlert, color: 'text-rose-500' },
    { label: 'VOTER ENGAGEMENT', value: '78%', delta: '+5%', icon: Target, color: 'text-emerald-500' },
    { label: 'DECISIVE ISSUES', value: '4', delta: 'Economic focus', icon: BarChart3, color: 'text-slate-400' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="grid grid-cols-12 gap-8 max-w-7xl mx-auto pb-20">
            {/* Header Stats */}
            {stats.map((stat, idx) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="col-span-3 glass-panel p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/20 transition-all flex items-center justify-between group"
              >
                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                  <h2 className={clsx("text-2xl font-black", stat.color)}>{stat.value}</h2>
                  <p className="text-[10px] text-slate-600 mt-1 font-mono uppercase tracking-tighter">Impact: <span className="text-slate-400">{stat.delta}</span></p>
                </div>
                <div className={clsx("w-12 h-12 rounded-xl flex items-center justify-center bg-slate-950 border border-slate-800", stat.color)}>
                  <stat.icon className="w-6 h-6 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                </div>
              </motion.div>
            ))}

            {/* Hero Section: Map + Pulse */}
            <div className="col-span-8 space-y-8">
              <MoodMap />
              <div className="grid grid-cols-2 gap-8 h-[350px]">
                <PulseMeter data={mockTrends} />
                <IssueTracker issues={publicIssues} />
              </div>
            </div>

            {/* Sidebar Stream */}
            <div className="col-span-4 h-full">
              <div className="glass-panel p-6 rounded-2xl border border-slate-800 h-full">
                <InsightsStream insights={insights} />
              </div>
            </div>

            {/* Prediction CTA */}
            <div className="col-span-12 glass-panel p-8 rounded-2xl border border-slate-800 bg-[linear-gradient(45deg,rgba(6,182,212,0.05),transparent)] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
                <Zap className="w-48 h-48 text-cyan-500" />
              </div>
              <div className="relative z-10 max-w-2xl">
                <h3 className="text-2xl font-black mb-2 text-white uppercase tracking-tight">Swing Constituency Predictor</h3>
                <p className="text-slate-400 mb-6 leading-relaxed text-sm">
                  Neural analysis algorithms identify regions where transition probability exceeds standard volatility margins. 
                </p>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setActiveTab('predict')}
                    className="px-6 py-3 bg-cyan-500 text-slate-950 font-bold rounded-lg shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all uppercase text-xs tracking-widest"
                  >
                    Access Intelligence Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'predict':
        return <SwingPredictor />;
      case 'sentiment':
        return <SentimentRadar />;
      case 'simulation':
        return <OutcomeSimulator />;
      case 'debates':
        return <DebateAnalyzer />;
      default:
        return (
          <div className="h-[60vh] flex flex-col items-center justify-center space-y-4">
            <ShieldAlert className="w-16 h-16 text-white/10" />
            <h2 className="text-2xl font-black text-white/20">MODULE COMING SOON</h2>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className="text-cyber-blue font-mono text-sm underline underline-offset-4"
            >
              RETURN TO HUB
            </button>
          </div>
        );
    }
  };

  if (loading) {
    return (
      <div className="h-screen bg-slate-950 flex flex-col items-center justify-center text-white font-mono">
        <motion.div 
          animate={{ rotate: 45, scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-12 h-12 bg-cyan-500 rounded-sm flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.4)]"
        >
          <div className="w-6 h-6 bg-slate-900 rounded-full animate-pulse" />
        </motion.div>
        <div className="mt-8 text-center">
          <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-[0.3em] mb-1">Geometric balance</div>
          <div className="text-2xl text-white font-black uppercase tracking-tighter">Project <span className="text-cyan-500">PulseX</span></div>
        </div>
        <p className="mt-6 text-slate-500 tracking-[0.5em] animate-pulse uppercase text-[8px] font-bold">Synchronizing Intelligence Link...</p>
      </div>
    );
  }

  return (
    <Shell 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      isCitizenMode={isCitizenMode}
      onCitizenModeToggle={() => setIsCitizenMode(!isCitizenMode)}
    >
      <div className="max-w-7xl mx-auto">
        {renderContent()}
      </div>
    </Shell>
  );
}
