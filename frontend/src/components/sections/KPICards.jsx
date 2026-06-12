import { motion } from 'framer-motion';
import { MdTraffic, MdWarning, MdAltRoute, MdBarChart } from 'react-icons/md';
import AnimatedCounter from '../ui/AnimatedCounter';

const congestionColor = (v) =>
  !v ? '#94a3b8' : v === 'High' ? '#FF5252' : v === 'Medium' ? '#FFB74D' : '#00E676';

const riskColor = (v) =>
  !v ? '#94a3b8' : v === 'High' ? '#FF5252' : v === 'Medium' ? '#FFB74D' : '#00E676';

const kpis = (pred, total) => [
  {
    label:    'Congestion Level',
    value:    pred?.congestion || '—',
    subtext:  pred ? 'Latest prediction' : 'No prediction yet',
    icon:     MdTraffic,
    color:    congestionColor(pred?.congestion),
    glow:     pred?.congestion === 'High' ? 'red' : pred?.congestion === 'Medium' ? 'amber' : 'green',
    numeric:  false,
  },
  {
    label:    'Accident Risk',
    value:    pred?.accidentRisk || '—',
    subtext:  pred ? 'Risk assessment' : 'Run a prediction',
    icon:     MdWarning,
    color:    riskColor(pred?.accidentRisk),
    glow:     pred?.accidentRisk === 'High' ? 'red' : pred?.accidentRisk === 'Medium' ? 'amber' : 'green',
    numeric:  false,
  },
  // {
  //   label:    'Suggested Route',
  //   value:    pred?.suggestedRoute || '—',
  //   subtext:  pred ? 'Optimal path' : 'Awaiting data',
  //   icon:     MdAltRoute,
  //   color:    '#00E5FF',
  //   glow:     'cyan',
  //   numeric:  false,
  // },
  {
    label:    'Total Predictions',
    value:    total,
    subtext:  'All-time records',
    icon:     MdBarChart,
    color:    '#7B61FF',
    glow:     'purple',
    numeric:  true,
  },
];

const KPICards = ({ lastPrediction, history }) => {
  const cards = kpis(lastPrediction, history.length);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map(({ label, value, subtext, icon: Icon, color, glow, numeric }, i) => (
        <motion.div key={label}
          initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }}
          transition={{ delay: i * 0.08, duration:.4 }}
          whileHover={{ y:-5, scale:1.02 }}
          className={`glass rounded-2xl p-5 cursor-default glow-${glow} border border-white/5`}
        >
          {/* Icon row */}
          <div className="flex items-start justify-between mb-4">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center"
              style={{ background:`${color}18`, border:`1px solid ${color}30` }}>
              <Icon size={22} style={{ color }} />
            </div>
            {/* Pulse indicator */}
            <span className="relative flex w-2 h-2 mt-1">
              <span className="absolute inline-flex w-full h-full rounded-full opacity-75 animate-ping"
                style={{ backgroundColor: color }} />
              <span className="relative inline-flex w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
            </span>
          </div>

          {/* Value */}
          <p className="text-2xl font-black mb-1" style={{ color }}>
            {numeric ? <AnimatedCounter target={Number(value) || 0} /> : value}
          </p>
          <p className="text-xs font-semibold text-slate-300 mb-1">{label}</p>
          <p className="text-[11px] text-slate-600">{subtext}</p>

          {/* Bottom accent bar */}
          <div className="mt-4 h-0.5 rounded-full opacity-30"
            style={{ background:`linear-gradient(90deg,${color},transparent)` }} />
        </motion.div>
      ))}
    </div>
  );
};

export default KPICards;
