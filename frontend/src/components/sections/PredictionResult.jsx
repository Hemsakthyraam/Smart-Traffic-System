import { motion, AnimatePresence } from 'framer-motion';
import { MdTraffic, MdWarning, MdAltRoute, MdAutoGraph } from 'react-icons/md';
import GlassCard from '../ui/GlassCard';
import StatusBadge from '../ui/StatusBadge';

const DAYS    = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const WEATHER = ['Clear','Cloudy','Rainy'];

const pct = (level) =>
  level === 'High' ? 90 : level === 'Medium' ? 55 : level === 'Low' ? 20 : 0;

const barColor = (level) =>
  level === 'High' ? '#FF5252' : level === 'Medium' ? '#FFB74D' : '#00E676';

const ProgressBar = ({ level }) => (
  <div className="progress-track h-2 mt-2">
    <motion.div className="progress-bar" initial={{ width:0 }}
      animate={{ width: `${pct(level)}%` }}
      transition={{ duration:1.2, ease:[.4,0,.2,1], delay:.3 }}
      style={{ background: barColor(level) }} />
  </div>
);

const PredictionResult = ({ prediction }) => (
  <GlassCard className="p-6 flex flex-col" hover={false}>
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ background:'linear-gradient(135deg,#00E5FF,#7B61FF)' }}>
        <MdAutoGraph size={18} color="#fff" />
      </div>
      <div>
        <h2 className="text-base font-bold text-white">AI Prediction Result</h2>
        <p className="text-xs text-slate-500">Latest model output</p>
      </div>
    </div>

    <AnimatePresence mode="wait">
      {!prediction ? (
        <motion.div key="empty" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
          className="flex-1 flex flex-col items-center justify-center text-center py-10">
          <div className="w-16 h-16 rounded-2xl mb-4 flex items-center justify-center"
            style={{ background:'rgba(123,97,255,0.08)', border:'1px solid rgba(123,97,255,0.15)' }}>
            <MdAutoGraph size={28} color="#7B61FF" />
          </div>
          <p className="text-slate-400 font-medium text-sm">No prediction yet</p>
          <p className="text-slate-600 text-xs mt-1">Fill the form and click Predict Traffic</p>
        </motion.div>
      ) : (
        <motion.div key="result" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
          exit={{ opacity:0 }} transition={{ duration:.4 }} className="space-y-5">

          {/* Input summary */}
          <div className="glass-light rounded-xl p-3 grid grid-cols-2 gap-2">
            {[
              { label:'Hour',     value:`${prediction.time}:00` },
              { label:'Day',      value: DAYS[prediction.day] || `Day ${prediction.day}` },
              { label:'Weather',  value: WEATHER[prediction.weather] || prediction.weather },
              { label:'Vehicles', value: `${prediction.vehicleCount}` },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-[10px] text-slate-600 uppercase tracking-wide">{label}</p>
                <p className="text-xs text-slate-300 font-semibold">{value}</p>
              </div>
            ))}
          </div>

          {/* Congestion */}
          <div className="glass-light rounded-xl p-4">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <MdTraffic size={16} color={barColor(prediction.congestion)} />
                <span className="text-xs font-semibold text-slate-300">Congestion Level</span>
              </div>
              <StatusBadge level={prediction.congestion} />
            </div>
            <ProgressBar level={prediction.congestion} />
            <p className="text-[11px] text-slate-600 mt-1.5">{pct(prediction.congestion)}% traffic density</p>
          </div>

          {/* Accident Risk */}
          <div className="glass-light rounded-xl p-4">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <MdWarning size={16} color={barColor(prediction.accidentRisk)} />
                <span className="text-xs font-semibold text-slate-300">Accident Risk</span>
              </div>
              <StatusBadge level={prediction.accidentRisk} />
            </div>
            <ProgressBar level={prediction.accidentRisk} />
            <p className="text-[11px] text-slate-600 mt-1.5">{pct(prediction.accidentRisk)}% risk probability</p>
          </div>

          {/* Suggested Route */}
          {/* <div className="rounded-xl p-4"
            style={{ background:'rgba(0,229,255,0.06)', border:'1px solid rgba(0,229,255,0.18)' }}>
            <div className="flex items-center gap-2 mb-1">
              <MdAltRoute size={16} color="#00E5FF" />
              <span className="text-xs font-semibold text-slate-300">Suggested Route</span>
            </div>
            <p className="text-xl font-black text-[#00E5FF]">{prediction.suggestedRoute}</p>
            <p className="text-[11px] text-slate-500 mt-1">Optimal path based on current conditions</p>
          </div> */}
        </motion.div>
      )}
    </AnimatePresence>
  </GlassCard>
);

export default PredictionResult;
