import { tickerItems } from "../../data/landing";

export function LandingTicker() {
  const doubled = [...tickerItems, ...tickerItems];

  return (
    <div className="overflow-hidden border-t border-white/10 bg-black/20 py-4">
      <div className="flex w-max items-center motion-safe:animate-[ticker-marquee_28s_linear_infinite] motion-reduce:translate-x-0">
        {doubled.map((item, index) => (
          <div
            className="flex shrink-0 items-center gap-3 border-r border-white/10 px-6 text-sm"
            key={`${item.name}-${index}`}
          >
            <span className="text-white/55">{item.name}</span>
            <span className="font-semibold text-white">{item.rate}</span>
            <span className={item.up ? "text-emerald-400" : "text-rose-400"}>
              {item.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
