import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { MdSchedule, MdWarningAmber, MdTrendingUp, MdTipsAndUpdates, MdLightbulb } from 'react-icons/md';

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

const AIInsights = ({ history }) => {
  const insights = useMemo(() => {
    if (history.length === 0) return [];

    /* Peak hour */
    const hourCount = {};
    history.forEach(h => { hourCount[h.time] = (hourCount[h.time]||0) + 1; });
    const peakHour = Object.entries(hourCount).sort((a,b)=>b[1]-a[1])[0];

    /* High-risk period */
    const highRisk = history.filter(h => h.accidentRisk === 'High');
    const riskHour = {};
    highRisk.forEach(h => { riskHour[h.time] = (riskHour[h.time]||0) + 1; });
    const riskPeak = Object.entries(riskHour).sort((a,b)=>b[1]-a[1])[0];

    /* Safest hour */
    const safe = history.filter(h => h.congestion === 'Low');
    const safeHour = {};
    safe.forEach(h => { safeHour[h.time] = (safeHour[h.time]||0) + 1; });
    const safePeak = Object.entries(safeHour).sort((a,b)=>b[1]-a[1])[0];

    /* Busiest day */
    const dayCount = {};
    history.forEach(h => { dayCount[h.day] = (dayCount[h.day]||0) + 1; });
    const busyDay = Object.entries(dayCount).sort((a,b)=>b[1]-a[1])[0];

    /* High-congestion % */
    const highPct = Math.round((history.filter(h=>h.congestion==='High').length / history.length)*100);

    /* Avg vehicles */
    const avgVehicles = Math.round(history.reduce((s,h)=>s+h.vehicleCount,0) / history.length);

    /* Weather impact */
    const rainyHigh = history.filter(h=>h.weather===2 && h.congestion==='High').length;
    const rainyTotal= history.filter(h=>h.weather===2).length;
    const rainyPct  = rainyTotal ? Math.round((rainyHigh/rainyTotal)*100) : 0;

    return [
      {
        icon: MdSchedule, color:'#00E5FF',
        title:'Peak Traffic Hour',
        value: peakHour ? `${String(peakHour[0]).padStart(2,'0')}:00` : 'N/A',
        detail: peakHour ? `${peakHour[1]} predictions recorded at this hour` : 'Not enough data',
        tag:'Peak Time',
      },
      {
        icon: MdWarningAmber, color:'#FF5252',
        title:'High Risk Period',
        value: riskPeak ? `${String(riskPeak[0]).padStart(2,'0')}:00` : 'None',
        detail: riskPeak ? `${riskPeak[1]} high-risk incidents at this hour` : 'No high-risk periods found',
        tag:'Safety Alert',
      },
      {
        icon: MdTrendingUp, color:'#00E676',
        title:'Best Travel Window',
        value: safePeak ? `${String(safePeak[0]).padStart(2,'0')}:00` : 'N/A',
        detail: safePeak ? `Lowest congestion — ${safe.length} smooth trips recorded` : 'No low-congestion data',
        tag:'Optimal Time',
      },
      {
        icon: MdTipsAndUpdates, color:'#7B61FF',
        title:'Busiest Day',
        value: busyDay ? DAYS[Number(busyDay[0])] || `Day ${busyDay[0]}` : 'N/A',
        detail: busyDay ? `${busyDay[1]} predictions — expect heavy traffic` : 'Not enough data',
        tag:'Traffic Trend',
      },
      {
        icon: MdLightbulb, color:'#FFB74D',
        title:'High Congestion Rate',
        value: `${highPct}%`,
        detail: `${highPct}% of all predictions show high congestion levels`,
        tag:'Key Metric',
      },
      {
        icon: MdTrendingUp, color:'#00E5FF',
        title:'Average Vehicle Count',
        value: avgVehicles.toString(),
        detail: `Avg vehicles/prediction across ${history.length} total predictions`,
        tag:'Load Average',
      },
      {
        icon: MdWarningAmber, color:'#FF5252',
        title:'Rainy Day Risk',
        value: `${rainyPct}%`,
        detail: rainyTotal
          ? `${rainyPct}% of rainy-weather trips had high congestion (${rainyTotal} rainy trips)`
          : 'No rainy-weather data recorded',
        tag:'Weather Impact',
      },
    ];
  }, [history]);

  if (history.length === 0) {
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-1 h-6 rounded-full" style={{ background:'linear-gradient(#7B61FF,#00E5FF)' }} />
          <h2 className="text-lg font-bold text-white">AI Insights</h2>
        </div>
        <div className="glass rounded-2xl p-16 text-center">
          <MdLightbulb size={40} color="#7B61FF" className="mx-auto mb-4 opacity-40" />
          <p className="text-slate-500 font-medium">No insights yet</p>
          <p className="text-slate-700 text-sm mt-1">Run at least one prediction to generate AI insights</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1 h-6 rounded-full" style={{ background:'linear-gradient(#7B61FF,#00E5FF)' }} />
          <h2 className="text-lg font-bold text-white">AI Insights</h2>
        </div>
        <span className="text-xs text-slate-500">Based on {history.length} predictions</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {insights.map(({ icon: Icon, color, title, value, detail, tag }, i) => (
          <motion.div key={title}
            initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y:-4 }}
            className="glass rounded-2xl p-5 relative overflow-hidden cursor-default">
            {/* Top glow */}
            <div className="absolute top-0 left-0 right-0 h-px"
              style={{ background:`linear-gradient(90deg,transparent,${color}60,transparent)` }} />

            {/* Tag */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
                style={{ background:`${color}14`, color }}>
                {tag}
              </span>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background:`${color}12` }}>
                <Icon size={16} style={{ color }} />
              </div>
            </div>

            <p className="text-2xl font-black mb-1" style={{ color }}>{value}</p>
            <p className="text-xs font-semibold text-white mb-2">{title}</p>
            <p className="text-[11px] text-slate-600 leading-relaxed">{detail}</p>

            {/* Bottom bar */}
            <div className="mt-4 h-0.5 rounded-full opacity-20"
              style={{ background:`linear-gradient(90deg,${color},transparent)` }} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AIInsights;
