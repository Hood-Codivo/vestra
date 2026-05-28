import { flow } from "../data";

export function FlowSection() {
  return (
    <section className="bg-white px-6 py-24" id="flow">
      <div className="mx-auto max-w-[88rem]">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-black/45">
              End-to-end rail
            </p>
            <h2 className="max-w-2xl text-5xl font-medium leading-tight tracking-tight text-black md:text-6xl">
              From NGN deposit to unlocked yield.
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-black/62">
            Every step has a corresponding technical response, so user intent,
            broker execution, token state, and final payout remain traceable.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {flow.map((item) => {
            const Icon = item.icon;
            return (
              <article
                className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm"
                key={item.phase}
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-sm font-semibold text-black/45">
                    {item.phase}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                    <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
                  </span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-black">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-black/42">
                  User action
                </p>
                <p className="mt-2 min-h-12 text-base leading-7 text-black/68">
                  {item.action}
                </p>
                <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-black/42">
                  System response
                </p>
                <p className="mt-2 text-base leading-7 text-black/68">
                  {item.response}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
