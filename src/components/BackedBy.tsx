import { backers } from "../data";
import { MarqueeStrip } from "./MarqueeStrip";

export function BackedBy() {
  return (
    <section className="bg-[#F5F5F5] px-6 py-20" id="security">
      <div className="mx-auto grid max-w-[88rem] gap-10 border-y border-black/10 py-14 md:grid-cols-4 md:items-center">
        <p className="text-xl leading-8 text-black/70">
          Powered by the world's most secure distributed ledger and licensed
          financial gatekeepers.
        </p>
        <div className="overflow-hidden md:col-span-3">
          <MarqueeStrip
            items={backers}
            trackClassName="motion-safe:animate-[backers-marquee_30s_linear_infinite]"
          />
        </div>
      </div>
    </section>
  );
}
