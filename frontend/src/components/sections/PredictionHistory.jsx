import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { MdSearch, MdFilterList, MdArrowUpward, MdArrowDownward } from 'react-icons/md';
import StatusBadge from '../ui/StatusBadge';

const DAYS    = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const WEATHER = ['Clear','Cloudy','Rainy'];

const routeFor = (c) => c === 'High' ? 'Route B' : c === 'Medium' ? 'Route C' : 'Route A';

const fmt = (iso) => {
  if (!iso) return '—';
  const d = new Date(iso);
  return `${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' })}`;
};

const COLS = [
  { key:'createdAt',    label:'Timestamp' },
  { key:'time',         label:'Hour' },
  { key:'day',          label:'Day' },
  { key:'weather',      label:'Weather' },
  { key:'vehicleCount', label:'Vehicles' },
  { key:'congestion',   label:'Congestion' },
  { key:'accidentRisk', label:'Risk' },
  { key:'route',        label:'Route' },
];

const PAGE_SIZE = 8;

const PredictionHistory = ({ history }) => {
  const [search,  setSearch]  = useState('');
  const [filter,  setFilter]  = useState('All');
  const [sortKey, setSortKey] = useState('createdAt');
  const [sortAsc, setSortAsc] = useState(false);
  const [page,    setPage]    = useState(1);

  const enriched = useMemo(() =>
    history.map(h => ({
      ...h,
      dayLabel:     DAYS[h.day]    || `D${h.day}`,
      weatherLabel: WEATHER[h.weather] || `W${h.weather}`,
      route:        h.suggestedRoute || routeFor(h.congestion),
    })), [history]);

  const filtered = useMemo(() => {
    let list = enriched;
    if (filter !== 'All') list = list.filter(h => h.congestion === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(h =>
        h.congestion?.toLowerCase().includes(q)  ||
        h.accidentRisk?.toLowerCase().includes(q)||
        h.dayLabel?.toLowerCase().includes(q)    ||
        h.weatherLabel?.toLowerCase().includes(q)||
        String(h.vehicleCount).includes(q)       ||
        h.route?.toLowerCase().includes(q)
      );
    }
    return [...list].sort((a,b) => {
      const va = a[sortKey], vb = b[sortKey];
      if (va == null) return 1; if (vb == null) return -1;
      return sortAsc
        ? (va < vb ? -1 : va > vb ? 1 : 0)
        : (va > vb ? -1 : va < vb ? 1 : 0);
    });
  }, [enriched, filter, search, sortKey, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData   = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const handleSort = (key) => {
    if (sortKey === key) setSortAsc(a => !a);
    else { setSortKey(key); setSortAsc(true); }
    setPage(1);
  };

  const SortIcon = ({ col }) =>
    sortKey === col
      ? (sortAsc ? <MdArrowUpward size={11} /> : <MdArrowDownward size={11} />)
      : <MdArrowDownward size={11} className="opacity-20" />;

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-1 h-6 rounded-full" style={{ background:'linear-gradient(#7B61FF,#FF5252)' }} />
        <h2 className="text-lg font-bold text-white">Prediction History</h2>
        <span className="text-xs px-2 py-0.5 rounded-full text-[#7B61FF]"
          style={{ background:'rgba(123,97,255,0.12)' }}>{history.length} records</span>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={17} />
          <input className="fi pl-9 text-sm h-10"
            placeholder="Search congestion, risk, route, day…"
            value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
        </div>
        <div className="flex items-center gap-2">
          <MdFilterList size={16} className="text-slate-500" />
          {['All','High','Medium','Low'].map(f => (
            <button key={f} onClick={() => { setFilter(f); setPage(1); }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
              style={filter===f
                ? { background:'rgba(123,97,255,0.2)', color:'#a78bfa', border:'1px solid rgba(123,97,255,0.35)' }
                : { background:'rgba(255,255,255,0.04)', color:'#64748b', border:'1px solid rgba(255,255,255,0.07)' }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                {COLS.map(({ key, label }) => (
                  <th key={key} onClick={() => handleSort(key)}>
                    <div className="flex items-center gap-1">{label}<SortIcon col={key} /></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageData.length === 0 ? (
                <tr><td colSpan={COLS.length} className="text-center text-slate-600 py-12 text-sm">
                  {history.length === 0 ? 'No predictions yet — run your first prediction!' : 'No results match your search'}
                </td></tr>
              ) : pageData.map((row, i) => (
                <motion.tr key={row._id || i}
                  initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }}
                  transition={{ delay: i * 0.03 }}>
                  <td className="font-mono text-[11px] text-slate-500">{fmt(row.createdAt)}</td>
                  <td>{String(row.time).padStart(2,'0')}:00</td>
                  <td>{row.dayLabel}</td>
                  <td>{row.weatherLabel}</td>
                  <td className="font-semibold text-slate-200">{row.vehicleCount}</td>
                  <td><StatusBadge level={row.congestion} /></td>
                  <td><StatusBadge level={row.accidentRisk} /></td>
                  <td className="text-[#00E5FF] font-semibold text-xs">{row.route}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-white/5">
            <p className="text-xs text-slate-600">
              Showing {(page-1)*PAGE_SIZE+1}–{Math.min(page*PAGE_SIZE,filtered.length)} of {filtered.length}
            </p>
            <div className="flex gap-1">
              <button onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1}
                className="px-3 py-1 text-xs rounded-lg disabled:opacity-30"
                style={{ background:'rgba(255,255,255,0.05)', color:'#94a3b8' }}>← Prev</button>
              {Array.from({ length: totalPages }, (_,i) => i+1).map(n => (
                <button key={n} onClick={() => setPage(n)}
                  className="w-7 h-7 text-xs rounded-lg font-semibold"
                  style={n===page
                    ? { background:'rgba(123,97,255,0.3)', color:'#a78bfa' }
                    : { background:'rgba(255,255,255,0.04)', color:'#475569' }}>
                  {n}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages,p+1))} disabled={page===totalPages}
                className="px-3 py-1 text-xs rounded-lg disabled:opacity-30"
                style={{ background:'rgba(255,255,255,0.05)', color:'#94a3b8' }}>Next →</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PredictionHistory;
