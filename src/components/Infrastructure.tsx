import { infrastructure } from "../data";

export function Infrastructure() {
  return (
    <section className="bg-[#F5F5F5] px-6 py-24" id="docs">
      <div className="mx-auto max-w-[88rem] rounded-[2rem] bg-black p-6 text-white md:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-white/42">
              Technical infrastructure
            </p>
            <h2 className="text-5xl font-medium leading-tight tracking-tight md:text-6xl">
              Rails that map finance to code.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {infrastructure.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  className="rounded-2xl border border-white/10 bg-white/[0.07] p-6"
                  key={item.title}
                >
                  <div className="mb-8 flex items-center justify-between">
                    <Icon
                      aria-hidden="true"
                      className="h-8 w-8 text-white/78"
                      strokeWidth={1.7}
                    />
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/62">
                      {item.meta}
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-white/62">
                    {item.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
