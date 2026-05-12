import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { ElectionTrend } from '../../types';

interface PulseMeterProps {
  data: ElectionTrend[];
}

export default function PulseMeter({ data }: PulseMeterProps) {
  return (
    <div className="glass-panel rounded-xl p-6 border border-slate-800 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest mb-1">Pulse Meter</h3>
          <p className="text-xs text-white uppercase font-bold tracking-tight">Real-time Momentum Tracking</p>
        </div>
        <div className="flex gap-2">
          {data.map(d => (
            <div key={d.party} className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-950 border border-slate-800">
              <div className={`w-2 h-2 rounded-full ${d.party.includes('National') ? 'bg-cyan-500' : 'bg-rose-500'}`} />
              <span className="text-[9px] font-mono uppercase tracking-tighter opacity-60 font-bold">{d.party}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorMagenta" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
            <XAxis 
              dataKey="party" 
              hide 
            />
            <YAxis 
              stroke="rgba(255,255,255,0.1)" 
              fontSize={9} 
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#020617', borderColor: 'rgba(6, 182, 212, 0.2)', fontSize: '10px', borderRadius: '8px' }}
              itemStyle={{ color: '#06b6d4' }}
            />
            <Area 
              type="monotone" 
              dataKey="score" 
              stroke="#06b6d4" 
              fillOpacity={1} 
              fill="url(#colorBlue)" 
              strokeWidth={3}
              animationDuration={2000}
            />
            <Area 
              type="monotone" 
              dataKey="sentiment" 
              stroke="#f43f5e" 
              fillOpacity={1} 
              fill="url(#colorMagenta)" 
              strokeWidth={2}
              strokeDasharray="5 5"
              animationDuration={2500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 pt-6 border-t border-slate-800 grid grid-cols-2 gap-4">
        <div>
          <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mb-1">Dominant Sentiment</p>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-cyan-400 tracking-tight uppercase">Bullish</span>
            <span className="text-[10px] font-bold text-emerald-500">+4.2%</span>
          </div>
        </div>
        <div>
          <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mb-1">Voter Volatility</p>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-rose-500 tracking-tight uppercase">Low</span>
            <span className="text-[10px] font-bold text-slate-400">12%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
