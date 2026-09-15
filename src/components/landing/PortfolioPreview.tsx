import { CalendarClock, FileText, TrendingUp, Wallet } from "lucide-react";
import { portfolioFeatures } from "../../data/landing";
import portfolioPreviewImage from "../../assets/image/Container (4).png";

const featureIcons = [TrendingUp, CalendarClock, Wallet, FileText];

export function PortfolioPreview() {
  return (
    <section className="bg-landing-cream px-6 py-24 md:px-12">
      <div className="mx-auto grid max-w-[90rem] items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/40">
            Your portfolio, always with you.
          </p>
          <h2 className="mt-4 font-[Newsreader] text-4xl leading-tight text-landing-ink md:text-5xl">
            Track, manage, and grow in one intelligent platform.
          </h2>

          <div className="mt-9 space-y-3">
            {portfolioFeatures.map((feature, index) => {
              const Icon = featureIcons[index];
              return (
                <div
                  className={`flex items-center gap-3 rounded-xl px-5 py-4 text-base font-medium ${
                    feature.active
                      ? "bg-white text-landing-ink shadow-sm"
                      : "text-black/55"
                  }`}
                  key={feature.title}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFFFFFB2] text-landing-ink">
                    <Icon aria-hidden="true" size={16} strokeWidth={1.8} />
                  </span>
                  {feature.title}
                </div>
              );
            })}
          </div>

          <a
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-landing-gold hover:text-landing-goldMuted"
            href="#assets"
          >
            Explore the Platform →
          </a>
        </div>

        <img
          alt="Vestra portfolio overview dashboard preview"
          className="w-full h-auto"
          src={portfolioPreviewImage}
        />
      </div>
    </section>
  );
}
