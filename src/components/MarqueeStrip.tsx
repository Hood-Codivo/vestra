import type { MarqueeItem } from "../data";

export function MarqueeStrip({
  items,
  className = "",
  trackClassName = "motion-safe:animate-[marquee_22s_linear_infinite]",
}: {
  items: MarqueeItem[];
  className?: string;
  trackClassName?: string;
}) {
  const doubled = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className={`flex w-max items-center motion-reduce:translate-x-0 ${trackClassName}`}
      >
        {doubled.map((item, index) => (
          <span
            className="mx-5 shrink-0 text-lg font-semibold tracking-tight text-black/75"
            key={`${item.name}-${index}`}
            style={{ fontFamily: item.font }}
          >
            {item.name}
          </span>
        ))}
      </div>
    </div>
  );
}
