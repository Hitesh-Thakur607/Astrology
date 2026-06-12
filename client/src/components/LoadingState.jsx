export default function LoadingState({ label = 'Loading data' }) {
  return (
    <div className="surface flex items-center justify-center p-10 text-sm text-slate-300">
      <div className="flex items-center gap-3">
        <span className="h-3 w-3 animate-pulse rounded-full bg-brand-400" />
        <span>{label}...</span>
      </div>
    </div>
  );
}