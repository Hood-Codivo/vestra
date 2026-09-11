import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { faqs } from "../../data/landing";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-white px-6 py-24 md:px-12" id="faq">
      <div className="mx-auto max-w-[90rem]">
        <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs font-[Inter] uppercase tracking-[0.24em] text-black/40">
              Questions? We&apos;ve got answers.
            </p>
            <h2 className="mt-4 font-[Newsreader] text-4xl leading-tight text-landing-ink md:text-5xl">
              Simple answers to help you invest with confidence.
            </h2>
            <a
              className="mt-6 inline-flex items-center gap-2 text-sm font-[Inter] text-landing-ink hover:text-landing-gold"
              href="#faq"
            >
              View all FAQs →
            </a>
          </div>

          <div className="divide-y divide-black/10 border-t border-black/10">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.q}>
                  <button
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    type="button"
                  >
                    <span className="text-lg font-medium text-landing-ink">
                      {faq.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                        isOpen
                          ? "border-landing-gold bg-landing-gold text-white"
                          : "border-black/20 text-black/50"
                      }`}
                    >
                      {isOpen ? (
                        <Check aria-hidden="true" size={16} strokeWidth={2.5} />
                      ) : (
                        <Plus aria-hidden="true" size={16} strokeWidth={2.2} />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="max-w-2xl pb-6 text-base leading-7 text-black/55">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
