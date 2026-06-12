import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  BarChart, Bar
} from 'recharts';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';

const COLORS = { High:'#FF5252', Medium:'#FFB74D', Low:'#00E676' };

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-xl px-4 py-3 text-xs shadow-xl">
      {label && <p className="text-slate-400 mb-1 font-medium">{label}</p>}
      {payload.map((p,i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color || p.fill }} />
          <span className="text-slate-300">{p.name}: <strong style={{ color: p.color || p.fill }}>{p.value}</strong></span>
        </div>
      ))}
    </div>
  );
};

const AnalyticsDashboard = ({ history }) => {
  /* ── Doughnut data */
  const congCount = { High:0, Medium:0, Low:0 };
  history.forEach(h => { if (congCount[h.congestion] !== undefined) congCount[h.congestion]++; });
  const pieData = Object.entries(congCount).map(([name,value]) => ({ name, value }));

  /* ── Line chart: last 14 predictions */
  const lineData = [...history].reverse().slice(0,14).map((h,i) => ({
    name:   `#${i+1}`,
    count:  h.vehicleCount,
    hour:   h.time,
  }));

  /* ── Bar chart: congestion by hour bucket */
  const hourBuckets = Array.from({ length:6 }, (_,i) => {
    const from = i*4, to = from+3;
    const label = `${String(from).padStart(2,'0')}-${String(to).padStart(2,'0')}`;
    const slice = history.filter(h => h.time >= from && h.time <= to);
    return {
      label,
      High:   slice.filter(h => h.congestion==='High').length,
      Medium: slice.filter(h => h.congestion==='Medium').length,
      Low:    slice.filter(h => h.congestion==='Low').length,
    };
  });

  const cardCls = "glass rounded-2xl p-5";

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-1 h-6 rounded-full" style={{ background:'linear-gradient(#7B61FF,#00E5FF)' }} />
        <h2 className="text-lg font-bold text-white">Analytics Dashboard</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Doughnut */}
        <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:.05 }}
          className={cardCls}>
          <p className="text-sm font-bold text-white mb-1">Traffic Distribution</p>
          <p className="text-xs text-slate-500 mb-4">Congestion level breakdown</p>
          {history.length === 0 ? (
            <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No data</div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90}
                  paddingAngle={4} dataKey="value" stroke="none">
                  {pieData.map(({ name }) => (
                    <Cell key={name} fill={COLORS[name]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" iconSize={8}
                  formatter={(v) => <span style={{ color:'#94a3b8', fontSize:11 }}>{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </motion.div>

        {/* Line chart */}
        <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:.1 }}
          className={`${cardCls} lg:col-span-2`}>
          <p className="text-sm font-bold text-white mb-1">Prediction Trends</p>
          <p className="text-xs text-slate-500 mb-4">Vehicle count over recent predictions</p>
          {lineData.length === 0 ? (
            <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No data</div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={lineData} margin={{ top:5,right:10,left:-20,bottom:0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize:10, fill:'#475569' }} />
                <YAxis tick={{ fontSize:10, fill:'#475569' }} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="count" name="Vehicles" stroke="#00E5FF"
                  strokeWidth={2} dot={{ fill:'#00E5FF', r:3 }} activeDot={{ r:5 }} />
                <Line type="monotone" dataKey="hour"  name="Hour"     stroke="#7B61FF"
                  strokeWidth={2} dot={{ fill:'#7B61FF', r:3 }} activeDot={{ r:5 }} strokeDasharray="5 3" />
              </LineChart>
            </ResponsiveContainer>
          )}
        </motion.div>
      </div>

      {/* Bar chart */}
      <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:.15 }}
        className={cardCls}>
        <p className="text-sm font-bold text-white mb-1">Congestion Frequency by Hour Range</p>
        <p className="text-xs text-slate-500 mb-4">How congestion is distributed across the day</p>
        {history.length === 0 ? (
          <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No data — run some predictions first</div>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={hourBuckets} margin={{ top:5,right:10,left:-20,bottom:0 }} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" tick={{ fontSize:10, fill:'#475569' }} />
              <YAxis tick={{ fontSize:10, fill:'#475569' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="square" iconSize={8}
                formatter={(v) => <span style={{ color:'#94a3b8', fontSize:11 }}>{v}</span>} />
              <Bar dataKey="High"   name="High"   fill="#FF5252" radius={[4,4,0,0]} maxBarSize={24} />
              <Bar dataKey="Medium" name="Medium" fill="#FFB74D" radius={[4,4,0,0]} maxBarSize={24} />
              <Bar dataKey="Low"    name="Low"    fill="#00E676" radius={[4,4,0,0]} maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </motion.div>
    </div>
  );
};

export default AnalyticsDashboard;
