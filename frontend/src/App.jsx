import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/layout/Sidebar';
import HeroSection from './components/sections/HeroSection';
import KPICards from './components/sections/KPICards';
import PredictionForm from './components/sections/PredictionForm';
import PredictionResult from './components/sections/PredictionResult';
import AnalyticsDashboard from './components/sections/AnalyticsDashboard';
import PredictionHistory from './components/sections/PredictionHistory';
import AIInsights from './components/sections/AIInsights';
import Settings from './components/sections/Settings';
import { getPredictionHistory } from './api/trafficApi';
import { MdRefresh, MdNotificationsNone } from 'react-icons/md';

const PAGE_LABELS = {
  dashboard: 'Dashboard',
  analytics:  'Analytics',
  history:    'Prediction History',
  insights:   'AI Insights',
  settings:   'Settings',
};

export default function App() {
  const [activeView,        setActiveView]        = useState('dashboard');
  const [sidebarCollapsed,  setSidebarCollapsed]  = useState(false);
  const [lastPrediction,    setLastPrediction]    = useState(null);
  const [history,           setHistory]           = useState([]);
  const [historyLoading,    setHistoryLoading]    = useState(false);

  useEffect(() => { fetchHistory(); }, []);

  const fetchHistory = async () => {
    setHistoryLoading(true);
    try {
      const data = await getPredictionHistory();
      setHistory(Array.isArray(data) ? data : []);
    } catch {
      // API may be offline — graceful degradation
    } finally {
      setHistoryLoading(false);
    }
  };

  const handlePredictionComplete = (result) => {
    setLastPrediction(result);
    fetchHistory();
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <HeroSection lastPrediction={lastPrediction} history={history} />
            <KPICards    lastPrediction={lastPrediction} history={history} />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <PredictionForm   onPredictionComplete={handlePredictionComplete} />
              <PredictionResult prediction={lastPrediction} />
            </div>
          </div>
        );
      case 'analytics': return <AnalyticsDashboard history={history} />;
      case 'routes':    return <RouteRecommendation lastPrediction={lastPrediction} />;
      case 'history':   return <PredictionHistory history={history} />;
      case 'insights':  return <AIInsights history={history} />;
      case 'settings':  return <Settings />;
      default:          return null;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ background:'#050611' }}>
      <Sidebar
        active={activeView}
        onNav={(v) => setActiveView(v)}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(c => !c)}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Top header bar */}
        <header className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-white/5"
          style={{ background:'rgba(5,6,17,0.9)', backdropFilter:'blur(12px)' }}>
          <div>
            <h1 className="text-base font-bold text-white">{PAGE_LABELS[activeView]}</h1>
            <p className="text-[11px] text-slate-600 mt-0.5">Smart Traffic Prediction System — AI Dashboard</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Refresh */}
            <motion.button
              whileHover={{ scale:1.05 }} whileTap={{ scale:.95 }}
              onClick={fetchHistory}
              disabled={historyLoading}
              title="Refresh history"
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-white/8 disabled:opacity-40"
              style={{ background:'rgba(255,255,255,0.04)' }}>
              <MdRefresh size={16} className={`text-slate-400 ${historyLoading ? 'animate-spin' : ''}`} />
            </motion.button>

            {/* Notification */}
            <button className="w-8 h-8 rounded-lg flex items-center justify-center border border-white/8 relative"
              style={{ background:'rgba(255,255,255,0.04)' }}>
              <MdNotificationsNone size={16} className="text-slate-400" />
              {lastPrediction && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#00E676]" />
              )}
            </button>

            {/* Live badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/8"
              style={{ background:'rgba(255,255,255,0.03)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
              <span className="text-[11px] font-semibold text-[#00E676]">LIVE</span>
            </div>
          </div>
        </header>

        {/* Scrollable page content */}
        <main className="main-scroll flex-1">
          <div className="p-6 max-w-[1400px] mx-auto">
            <AnimatePresence mode="wait">
              <motion.div key={activeView}
                initial={{ opacity:0, y:16 }}
                animate={{ opacity:1, y:0 }}
                exit={{ opacity:0, y:-8 }}
                transition={{ duration:.25, ease:'easeOut' }}>
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
