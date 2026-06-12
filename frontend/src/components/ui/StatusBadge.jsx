const levelMap = {
  high:   { cls: 'badge-high',   dot: '#FF5252' },
  medium: { cls: 'badge-medium', dot: '#FFB74D' },
  low:    { cls: 'badge-low',    dot: '#00E676' },
};

const StatusBadge = ({ level = 'low', className = '' }) => {
  const key = level?.toLowerCase();
  const { cls } = levelMap[key] || levelMap.low;
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${cls} ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {level}
    </span>
  );
};

export default StatusBadge;
