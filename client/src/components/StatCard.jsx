export default function StatCard({ label, value, tone = 'default', hint }) {
  const toneClasses = {
    default: 'border-slate-800 bg-slate-900/80',
    accent: 'border-brand-500/30 bg-brand-500/10',
    warning: 'border-amber-500/30 bg-amber-500/10',
    danger: 'border-rose-500/30 bg-rose-500/10'
  };

  return (
    <div className={`surface p-5 ${toneClasses[tone] || toneClasses.default}`}>
      <p className="muted-label">{label}</p>
      <div className="mt-3 text-3xl font-semibold text-white">{value}</div>
      {hint ? <p className="mt-2 text-sm text-slate-400">{hint}</p> : null}
    </div>
  );
}