import barrier from "../../assets/image/barrier.jpg";

export function WhyVestra() {
  return (
    <section className="grid bg-[#F6F3EC] lg:grid-cols-2" id="about">
      <div className="relative min-h-[26rem] overflow-hidden lg:min-h-[34rem]">
        <img alt="" className="h-full w-full object-cover" src={barrier} />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/10 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#082019] from-0% to-transparent to-50%"
        />
        <blockquote className="absolute bottom-10 left-8 right-8 font-serif text-3xl leading-tight text-white md:text-4xl">
          &quot;The barriers were <br />
          <span className="italic text-landing-gold">built to be broken.</span>
          &quot;
        </blockquote>
      </div>

      <div className="flex flex-col justify-center px-8 py-16 md:px-16 lg:px-20">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-landing-gold">
          Why Vestra Exists
        </p>
        <h2 className="mt-4 max-w-md font-newsreader text-4xl leading-tight text-landing-ink md:text-5xl">
          Complexity should never stand between you and your goals.
        </h2>
        <p className="mt-6 max-w-lg font-inter text-lg leading-8 text-black/55">
          Paperwork. High minimums. Slow processes. Vestra replaces all of it
          with <span className="italic text-landing-gold">clarity</span>.
        </p>

        <div className="mt-10 grid max-w-sm grid-cols-2 gap-8 border-t border-black/10 pt-8">
          <div>
            <p className="font-newsreader text-3xl text-landing-ink">
              &lt; 10 min
            </p>
            <p className="mt-1 text-sm text-black/50">Avg. onboarding</p>
          </div>
          <div>
            <p className="font-newsreader text-3xl text-landing-ink">₦50K</p>
            <p className="mt-1 text-sm text-black/50">Min. investment</p>
          </div>
        </div>
      </div>
    </section>
  );
}
