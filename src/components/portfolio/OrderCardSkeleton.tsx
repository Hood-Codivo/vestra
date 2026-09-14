export function OrderCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:flex-row">
      <div className="h-36 w-full shrink-0 bg-slate-100 md:h-auto md:w-40" />
      <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="h-5 w-40 rounded bg-slate-100" />
            <div className="h-3.5 w-32 rounded bg-slate-100" />
          </div>
          <div className="h-6 w-20 rounded-full bg-slate-100" />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-3 w-16 rounded bg-slate-100" />
              <div className="h-5 w-20 rounded bg-slate-100" />
            </div>
          ))}
        </div>
        <div className="h-9 w-28 rounded-lg bg-slate-100" />
      </div>
    </div>
  )
}
