import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface Issue {
  name: string;
  impact: number;
  trend: string;
  color: string;
}

interface IssueTrackerProps {
  issues: Issue[];
}

export default function IssueTracker({ issues }: IssueTrackerProps) {
  return (
    <div className="glass-panel rounded-xl p-6 border border-slate-800">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-[10px] text-rose-500 font-bold uppercase tracking-widest mb-1">Issue Tracker</h3>
          <p className="text-xs text-white uppercase font-bold tracking-tight">Dominant Concern Heat-Index</p>
        </div>
      </div>

      <div className="space-y-5">
        {issues.map((issue, idx) => (
          <div key={issue.name} className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
              <span className="text-slate-300">{issue.name}</span>
              <div className="flex items-center gap-3">
                <span className="text-slate-500 font-mono">{issue.impact}% IMPACT</span>
                {issue.trend === 'rising' ? (
                  <TrendingUp className="w-3 h-3 text-rose-500" />
                ) : issue.trend === 'falling' ? (
                  <TrendingDown className="w-3 h-3 text-emerald-500" />
                ) : (
                  <Minus className="w-3 h-3 text-slate-700" />
                )}
              </div>
            </div>
            <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${issue.impact}%` }}
                transition={{ duration: 1, delay: idx * 0.1 }}
                className="h-full rounded-full relative"
                style={{ backgroundColor: issue.color.replace('cyber-blue', '#06b6d4').replace('cyber-magenta', '#f43f5e') }}
              >
                <div className="absolute inset-0 bg-white/10" />
              </motion.div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-slate-950/50 rounded-lg border border-slate-800">
        <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest mb-2">Critical Insight</p>
        <p className="text-xs text-slate-400 italic leading-relaxed">
          "Unemployment concerns have spiked by 12% in urban clusters, directly correlating with a shift in youth sentiment."
        </p>
      </div>
    </div>
  );
}
