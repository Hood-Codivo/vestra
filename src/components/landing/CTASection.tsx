import { ArrowRight } from "lucide-react";
import { WHATSAPP_WAITLIST_URL } from "../../data/links";

export function CTASection() {
  return (
    <section className="bg-white px-6 pb-24 md:px-12">
      <div className="mx-auto max-w-[90rem]">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-landing-bg px-8 py-12 md:flex-row md:items-center md:px-14">
          <div>
            <h2 className="font-[Newsreader] text-4xl text-white md:text-5xl">
              Your journey starts here.
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-8 text-white/60">
              Join thousands of professionals building financial security
              through government-backed instruments.
            </p>
          </div>
          <div className="flex flex-shrink-0 flex-wrap gap-4">
            <a
              className="inline-flex min-h-14 items-center rounded-lg bg-landing-cream px-6 font-[Inter] text-landing-bg transition-colors duration-200 hover:bg-white"
              href={WHATSAPP_WAITLIST_URL}
            >
              Create Free Account
              <ArrowRight aria-hidden="true" size={14} strokeWidth={2.4} />
            </a>
            <a
              className="inline-flex min-h-14 items-center rounded-lg border border-white/25 px-6 font-[Inter] text-white transition-colors duration-200 hover:bg-white/10"
              href="mailto:hello@vestra.finance"
            >
              Talk to an Advisor
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
