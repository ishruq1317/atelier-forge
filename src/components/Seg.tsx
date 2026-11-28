// Soft neu-depth segmented control (aria-pressed buttons).
export default function Seg<T extends string>({ label, value, set, opts, className = '' }: { label: string; value: T; set: (v: T) => void; opts: [T, string][]; className?: string }) {
  return (
    <div className={`seg ${className}`} role="group" aria-label={label}>
      {opts.map(([v, l]) => <button key={v} type="button" aria-pressed={value === v} onClick={() => set(v)}>{l}</button>)}
    </div>
  )
}
