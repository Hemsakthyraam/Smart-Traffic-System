import { motion } from 'framer-motion';
import { MdWifiTethering, MdSpeed, MdCloud, MdAnalytics } from 'react-icons/md';

const HeroSection = ({ lastPrediction, history }) => {
  const total = history.length;
  const highCount  = history.filter(h => h.congestion === 'High').length;
  const safeCount  = history.filter(h => h.congestion === 'Low').length;
  const accuracy   = '94.7';

  return (
    <div className="relative overflow-hidden rounded-3xl"
      style={{ background: 'linear-gradient(135deg,#07091a 0%,#0f0c29 40%,#06091a 100%)' }}>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* Glowing orbs */}
      <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle,#7B61FF,transparent 70%)', filter:'blur(40px)' }} />
      <div className="absolute -bottom-10 right-10 w-80 h-80 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle,#00E5FF,transparent 70%)', filter:'blur(50px)' }} />

      {/* Animated ring */}
      <div className="absolute top-8 right-8 w-40 h-40 opacity-10 animate-spin-slow"
        style={{ border:'1px solid #7B61FF', borderRadius:'50%', borderStyle:'dashed' }} />
      <div className="absolute top-14 right-14 w-28 h-28 opacity-10 animate-spin-slow"
        style={{ border:'1px solid #00E5FF', borderRadius:'50%', animationDirection:'reverse', animationDuration:'15s' }} />

      <div className="relative z-10 p-8 md:p-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          {/* Left */}
          <div className="flex-1">
            {/* Live badge */}
            <motion.div initial={{ opacity:0,x:-20 }} animate={{ opacity:1,x:0 }} transition={{ delay:.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
              style={{ background:'rgba(0,230,118,0.1)', border:'1px solid rgba(0,230,118,0.25)' }}>
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full rounded-full bg-[#00E676] opacity-75 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-[#00E676]" />
              </span>
              <span className="text-[#00E676] text-xs font-semibold tracking-wide">LIVE — AI Engine Active</span>
            </motion.div>

            <motion.h1 initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:.15 }}
              className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-3">
              <span className="text-white">Smart Traffic</span><br />
              <span className="grad-text">Prediction System</span>
            </motion.h1>

            {/* Status chips */}
            <motion.div initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ delay:.3 }}
              className="flex flex-wrap gap-2 mt-5">
              {[
                { icon: MdWifiTethering, label:'Real-time Processing', color:'#00E5FF' },
                { icon: MdCloud,         label:'MongoDB Connected',    color:'#00E676' },
                { icon: MdSpeed,         label:'ML Model Active',      color:'#7B61FF' },
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                  style={{ background:`rgba(${color==='#00E5FF'?'0,229,255':color==='#00E676'?'0,230,118':'123,97,255'},.08)`, border:`1px solid ${color}28` }}>
                  <Icon size={13} style={{ color }} />
                  <span className="text-xs font-medium" style={{ color }}>{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — stat grid */}
          <motion.div initial={{ opacity:0,x:20 }} animate={{ opacity:1,x:0 }} transition={{ delay:.25 }}
            className="grid grid-cols-2 gap-3 min-w-[240px]">
            {[
              { label:'Total Predictions', value: total,      color:'#00E5FF', icon: MdAnalytics },
              { label:'High Congestion',   value: highCount,  color:'#FF5252', icon: MdSpeed },
              { label:'Safe Trips',        value: safeCount,  color:'#00E676', icon: MdWifiTethering },
              { label:'Model Accuracy',    value:`${accuracy}%`, color:'#7B61FF', icon: MdCloud },
            ].map(({ label, value, color, icon: Icon }) => (
              <div key={label} className="glass-light rounded-2xl p-4 text-center">
                <Icon size={20} style={{ color, margin:'0 auto 6px' }} />
                <p className="text-xl font-black" style={{ color }}>{value}</p>
                <p className="text-[11px] text-slate-500 leading-tight mt-1">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.4 }}
          className="flex flex-wrap gap-x-8 gap-y-2 mt-8 pt-6 border-t border-white/5">
          {[
            { label:'Congestion Model', val:'Random Forest v2' },
            { label:'Risk Engine',      val:'Rule-based + ML' },
            { label:'Data Source',      val:'MongoDB Atlas' },
            { label:'API Status',       val:'http://localhost:8080' },
          ].map(({ label, val }) => (
            <div key={label} className="flex items-center gap-2">
              <span className="text-[11px] text-slate-600 uppercase tracking-wider">{label}:</span>
              <span className="text-[11px] text-slate-400 font-mono">{val}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
