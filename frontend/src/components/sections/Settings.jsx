import { motion } from 'framer-motion';
import { MdApi, MdStorage, MdNotifications, MdInfo, MdCode } from 'react-icons/md';

const Row = ({ label, value, mono }) => (
  <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
    <span className="text-sm text-slate-400">{label}</span>
    <span className={`text-sm font-semibold text-slate-200 ${mono ? 'font-mono text-xs text-[#00E5FF]' : ''}`}>{value}</span>
  </div>
);

const Section = ({ icon: Icon, color, title, children }) => (
  <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
    className="glass rounded-2xl p-6">
    <div className="flex items-center gap-3 mb-5">
      <div className="w-9 h-9 rounded-xl flex items-center justify-center"
        style={{ background:`${color}14`, border:`1px solid ${color}25` }}>
        <Icon size={18} style={{ color }} />
      </div>
      <h3 className="text-sm font-bold text-white">{title}</h3>
    </div>
    {children}
  </motion.div>
);

const Settings = () => (
  <div className="space-y-5 max-w-3xl">
    <div className="flex items-center gap-3">
      <div className="w-1 h-6 rounded-full" style={{ background:'linear-gradient(#7B61FF,#00E5FF)' }} />
      <h2 className="text-lg font-bold text-white">Settings</h2>
    </div>

    {/* <Section icon={MdApi} color="#00E5FF" title="API Configuration">
      <Row label="Base URL"             value="http://localhost:8080/api/traffic" mono />
      <Row label="Predict Endpoint"     value="POST /predict" mono />
      <Row label="History Endpoint"     value="GET /" mono />
      <Row label="ML Service URL"       value="http://localhost:8000/predict" mono />
      <Row label="Request Timeout"      value="15 000 ms" />
      <Row label="CORS"                 value="Enabled (all origins)" />
    </Section>

    <Section icon={MdStorage} color="#7B61FF" title="Database">
      <Row label="Type"         value="MongoDB Atlas" />
      <Row label="Collection"   value="predictions" />
      <Row label="Timestamps"   value="Enabled (createdAt / updatedAt)" />
      <Row label="Sort Order"   value="Newest first" />
    </Section>

    <Section icon={MdCode} color="#00E676" title="ML Model">
      <Row label="Algorithm"      value="Random Forest Classifier" />
      <Row label="Estimators"     value="100" />
      <Row label="Features"       value="time, day, weather, vehicleCount" />
      <Row label="Target"         value="congestion (Low / Medium / High)" />
      <Row label="Risk Engine"    value="Rule-based (weather × vehicleCount)" />
      <Row label="Route Logic"    value="Congestion-level mapping" />
    </Section> */}

    <Section icon={MdInfo} color="#FFB74D" title="About">
      <Row label="Project"    value="Smart Traffic Prediction System" />
      <Row label="Version"    value="v1.0.0" />
      <Row label="Stack"      value="React 19 + Vite 8 + Tailwind CSS v4" />
      <Row label="Charts"     value="Recharts 2.x" />
      <Row label="Animation"  value="Framer Motion 12.x" />
      <Row label="Icons"      value="React Icons 5.x" />
    </Section>
  </div>
);

export default Settings;
