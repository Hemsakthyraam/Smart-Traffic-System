import { motion, AnimatePresence } from 'framer-motion';
import {
  MdDashboard, MdShowChart, MdAltRoute, MdHistory,
  MdInsights, MdSettings, MdChevronLeft, MdChevronRight,
  MdTraffic
} from 'react-icons/md';

const navItems = [
  { id: 'dashboard',  label: 'Dashboard',        icon: MdDashboard },
  { id: 'analytics',  label: 'Analytics',         icon: MdShowChart },
  { id: 'insights',   label: 'AI Insights',       icon: MdInsights },
  { id: 'history',    label: 'History',           icon: MdHistory },
  // { id: 'settings',   label: 'Settings',          icon: MdSettings },
];

const Sidebar = ({ active, onNav, collapsed, onToggle }) => (
  <motion.aside
    animate={{ width: collapsed ? 64 : 230 }}
    transition={{ duration: 0.3, ease: 'easeInOut' }}
    className="relative flex flex-col shrink-0 h-screen glass border-r border-white/5 overflow-hidden z-30"
    style={{ minWidth: collapsed ? 64 : 230 }}
  >
    {/* Logo */}
    <div className="flex items-center gap-3 px-4 py-5 border-b border-white/5">
      <div className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg,#7B61FF,#00E5FF)' }}>
        <MdTraffic size={20} color="#fff" />
      </div>
      <AnimatePresence>
        {!collapsed && (
          <motion.div initial={{ opacity:0,x:-10 }} animate={{ opacity:1,x:0 }} exit={{ opacity:0,x:-10 }} transition={{ duration:0.2 }}>
            <p className="text-sm font-bold text-white leading-tight">SmartTraffic</p>
            <p className="text-[10px] text-slate-500 leading-tight">AI Dashboard</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>

    {/* Nav */}
    <nav className="flex-1 p-3 space-y-1 overflow-hidden">
      {navItems.map(({ id, label, icon: Icon }) => (
        <button key={id} onClick={() => onNav(id)}
          className={`sidebar-item w-full text-left ${active === id ? 'active' : ''}`}
          title={collapsed ? label : undefined}
        >
          <Icon size={20} className="shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} transition={{ duration:0.15 }}>
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      ))}
    </nav>

    {/* Version */}
    {/* <AnimatePresence>
      {!collapsed && (
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
          className="px-4 pb-4">
          <div className="glass-light rounded-xl p-3">
            <p className="text-[10px] text-slate-500 font-medium">VERSION</p>
            <p className="text-xs text-slate-400 mt-0.5">v1.0.0 — Production</p>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
              <span className="text-[10px] text-[#00E676]">All systems operational</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence> */}

    {/* Toggle button */}
    <button onClick={onToggle}
      className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center z-40 border border-white/10"
      style={{ background:'#0d0f1e' }}>
      {collapsed ? <MdChevronRight size={14} color="#7B61FF" /> : <MdChevronLeft size={14} color="#7B61FF" />}
    </button>
  </motion.aside>
);

export default Sidebar;
