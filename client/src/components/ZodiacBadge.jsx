const zodiacToneMap = {
  Aries: 'border-rose-500/30 bg-rose-500/10 text-rose-200',
  Taurus: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200',
  Gemini: 'border-amber-500/30 bg-amber-500/10 text-amber-200',
  Cancer: 'border-sky-500/30 bg-sky-500/10 text-sky-200',
  Leo: 'border-orange-500/30 bg-orange-500/10 text-orange-200',
  Virgo: 'border-lime-500/30 bg-lime-500/10 text-lime-200',
  Libra: 'border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-200',
  Scorpio: 'border-red-500/30 bg-red-500/10 text-red-200',
  Sagittarius: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-200',
  Capricorn: 'border-slate-500/30 bg-slate-500/10 text-slate-200',
  Aquarius: 'border-blue-500/30 bg-blue-500/10 text-blue-200',
  Pisces: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-200'
};

export default function ZodiacBadge({ sign = '' }) {
  const tone = zodiacToneMap[sign] || 'border-slate-700 bg-slate-800 text-slate-300';

  return <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${tone}`}>{sign || 'Unknown'}</span>;
}