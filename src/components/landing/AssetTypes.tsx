import futureImage from "../../assets/image/futur.png";
import { assetTypes } from "../../data/landing";

export function AssetTypes() {
  return (
    <section className="bg-landing-bg px-6 py-24 md:px-12" id="assets">
      <div className="mx-auto max-w-[90rem]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-[Inter] uppercase tracking-[0.24em] text-landing-gold">
              What you can invest in.
            </p>
            <h2 className="mt-4 max-w-xl font-[Newsreader] text-4xl text-white md:text-5xl">
              Government-backed assets. Built for every goal.
            </h2>
          </div>
          <a
            className="text-sm font-[Inter] text-white/70 hover:text-white"
            href="#assets"
          >
            View all assets →
          </a>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {assetTypes.map((asset) => (
            <article
              className="relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-2xl border border-white/10"
              key={asset.label}
            >
              <img
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                src={asset.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
              <p className="absolute left-6 top-6 text-xs font-[Inter] uppercase tracking-[0.2em] text-landing-gold">
                {asset.label}
              </p>
              <span className="absolute right-6 top-6 rounded-full bg-white/15 px-3 py-1 text-sm font-[Inter] text-white backdrop-blur-sm">
                {asset.rate}
              </span>
              <div className="relative z-10 p-6">
                <p className="text-sm font-[Inter] text-white/60">
                  {asset.tenor}
                </p>
                <p className="mt-2 max-w-xs text-base leading-6 text-white/90">
                  {asset.body}
                </p>
                <a
                  className="mt-4 inline-flex items-center gap-2 text-sm font-[Inter] text-white hover:text-landing-gold"
                  href="#assets"
                >
                  Learn more →
                </a>
              </div>
            </article>
          ))}

          <article className="relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-black">
            <img
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              src={futureImage}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
            <p className="absolute left-6 top-6 text-xs font-[Inter] uppercase tracking-[0.2em] text-landing-gold">
              Future Assets
            </p>
            <div className="relative z-10 p-6">
              <p className="text-sm font-[Inter] text-white/60">Coming soon</p>
              <p className="mt-2 max-w-xs text-base leading-6 text-white/90">
                Access to real-world opportunities as Vestra expands its product
                suite.
              </p>
              <a
                className="mt-4 inline-flex items-center gap-2 text-sm font-[Inter] text-white hover:text-landing-gold"
                href="#assets"
              >
                Learn more →
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
