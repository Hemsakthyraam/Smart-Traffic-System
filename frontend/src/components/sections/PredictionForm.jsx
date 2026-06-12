import { useState } from 'react';
import { motion } from 'framer-motion';
import { MdSend, MdAccessTime, MdCalendarToday, MdCloudQueue, MdDirectionsCar } from 'react-icons/md';
import { predictTraffic } from '../../api/trafficApi';
import GlassCard from '../ui/GlassCard';

const DAYS    = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const WEATHER = ['Clear','Cloudy','Rainy'];

const Field = ({ label, icon: Icon, children }) => (
  <div className="space-y-1.5">
    <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
      <Icon size={13} className="text-[#7B61FF]" /> {label}
    </label>
    {children}
  </div>
);

const PredictionForm = ({ onPredictionComplete }) => {
  const [form, setForm]     = useState({ time:'', day:'', weather:'', vehicleCount:'' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const e = {};
    if (form.time === '' || form.time < 0 || form.time > 23) e.time = 'Enter hour 0–23';
    if (form.day === '') e.day = 'Select a day';
    if (form.weather === '') e.weather = 'Select weather';
    if (!form.vehicleCount || form.vehicleCount <= 0) e.vehicleCount = 'Enter a valid count';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;
    setLoading(true);
    try {
      const result = await predictTraffic({
        time:         Number(form.time),
        day:          Number(form.day),
        weather:      Number(form.weather),
        vehicleCount: Number(form.vehicleCount),
      });
      onPredictionComplete(result);
    } catch (err) {
      setApiError(err.response?.data?.message || 'API error — ensure backend & ML service are running.');
    } finally {
      setLoading(false);
    }
  };

  const set = (key) => (e) => {
    setForm(f => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors(er => ({ ...er, [key]: undefined }));
  };

  return (
    <GlassCard className="p-6" hover={false}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background:'linear-gradient(135deg,#7B61FF,#00E5FF)' }}>
          <MdSend size={18} color="#fff" />
        </div>
        <div>
          <h2 className="text-base font-bold text-white">Traffic Prediction</h2>
          <p className="text-xs text-slate-500">Enter conditions to get AI forecast</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Time */}
        <Field label="Time (Hour 0–23)" icon={MdAccessTime}>
          <input
            type="number" min="0" max="23" placeholder="e.g. 8"
            className={`fi ${errors.time ? 'border-[#FF5252] !bg-[#FF525210]' : ''}`}
            value={form.time} onChange={set('time')}
          />
          {errors.time && <p className="text-[11px] text-[#FF5252]">{errors.time}</p>}
        </Field>

        {/* Day */}
        <Field label="Day of Week" icon={MdCalendarToday}>
          <select className={`fi ${errors.day ? 'border-[#FF5252] !bg-[#FF525210]' : ''}`}
            value={form.day} onChange={set('day')}>
            <option value="">Select day…</option>
            {DAYS.map((d,i) => <option key={d} value={i}>{d}</option>)}
          </select>
          {errors.day && <p className="text-[11px] text-[#FF5252]">{errors.day}</p>}
        </Field>

        {/* Weather */}
        <Field label="Weather Condition" icon={MdCloudQueue}>
          <select className={`fi ${errors.weather ? 'border-[#FF5252] !bg-[#FF525210]' : ''}`}
            value={form.weather} onChange={set('weather')}>
            <option value="">Select weather…</option>
            {WEATHER.map((w,i) => <option key={w} value={i}>{w}</option>)}
          </select>
          {errors.weather && <p className="text-[11px] text-[#FF5252]">{errors.weather}</p>}
        </Field>

        {/* Vehicle Count */}
        <Field label="Vehicle Count" icon={MdDirectionsCar}>
          <input
            type="number" min="1" placeholder="e.g. 250"
            className={`fi ${errors.vehicleCount ? 'border-[#FF5252] !bg-[#FF525210]' : ''}`}
            value={form.vehicleCount} onChange={set('vehicleCount')}
          />
          {errors.vehicleCount && <p className="text-[11px] text-[#FF5252]">{errors.vehicleCount}</p>}
        </Field>

        {/* API Error */}
        {apiError && (
          <motion.div initial={{ opacity:0,y:-6 }} animate={{ opacity:1,y:0 }}
            className="rounded-xl px-4 py-3 text-xs text-[#FF5252]"
            style={{ background:'rgba(255,82,82,0.08)', border:'1px solid rgba(255,82,82,0.2)' }}>
            ⚠ {apiError}
          </motion.div>
        )}

        {/* Submit */}
        <motion.button type="submit"
          whileHover={{ scale:1.02 }} whileTap={{ scale:.98 }}
          disabled={loading}
          className="w-full py-3.5 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
          style={{ background: loading ? 'rgba(123,97,255,0.4)' : 'linear-gradient(135deg,#7B61FF,#00E5FF)', boxShadow: loading ? 'none' : '0 4px 24px rgba(123,97,255,0.35)' }}>
          {loading ? (
            <>
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              Analyzing Traffic…
            </>
          ) : (
            <><MdSend size={16} /> Predict Traffic</>
          )}
        </motion.button>
      </form>
    </GlassCard>
  );
};

export default PredictionForm;
