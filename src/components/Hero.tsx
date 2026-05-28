import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { heroVideo, partners, vaultTenors } from "../data";
import { ButtonFocus } from "./ButtonFocus";
import { LogoIcon } from "./LogoIcon";
import { MarqueeStrip } from "./MarqueeStrip";

export function Hero() {
  return (
    <section className="flex flex-1 items-stretch bg-white px-6 pb-6 pt-20">
      <div className="relative mx-auto min-h-[calc(100vh-96px)] w-full max-w-[88rem] overflow-hidden rounded-2xl border border-black/10 bg-white">
        <video
          autoPlay
          className="absolute inset-0 h-full w-full object-cover"
          loop
          muted
          playsInline
          src={heroVideo}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-white/48 to-white/18" />
        <div className="relative z-10 flex min-h-[calc(100vh-96px)] items-center p-6 pt-24 md:p-12 md:pt-28">
          <div className="mx-auto grid w-full max-w-[76rem] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_28rem] lg:gap-14 xl:max-w-[80rem]">
            <div className="flex max-w-[42rem] flex-col justify-center">
              <p className="mb-5 w-fit rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm font-semibold text-black/70 backdrop-blur-md">
                Non-custodial sovereign yield on-chain
              </p>
              <h1
                className="mb-5 text-5xl font-medium leading-[0.96] text-black md:text-6xl lg:text-7xl"
                style={{ letterSpacing: "-0.04em" }}
              >
                Sovereign Yield <br /> Redefined
              </h1>
              <p className="mb-8 max-w-lg font-inter text-base leading-7 text-black/70 md:text-lg">
                Convert Naira into institutional-grade Treasury Bills through
                time-locked digital receipts without surrendering wallet
                custody.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <ButtonFocus
                  as={Link}
                  className="inline-flex min-h-12 items-center gap-4 rounded-full bg-black py-2.5 pl-6 pr-2.5 font-semibold text-white transition-colors duration-200 hover:bg-gray-800"
                  to="/login"
                >
                  Start Investing
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black">
                    <ArrowRight
                      aria-hidden="true"
                      size={18}
                      strokeWidth={2.2}
                    />
                  </span>
                </ButtonFocus>
                <a
                  className="inline-flex min-h-12 items-center rounded-full border border-black/15 bg-white/40 px-6 font-semibold text-black backdrop-blur-md transition-colors duration-200 hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                  href="#flow"
                >
                  See flow
                </a>
              </div>
              {/* <MarqueeStrip
                items={partners}
                className="mt-12 w-full max-w-lg md:mt-16"
              /> */}
            </div>

            <div className="hidden w-full lg:block">
              <div className="w-full rounded-[1.75rem] border border-black/10 bg-white/80 p-5 shadow-lg shadow-black/10 backdrop-blur-xl">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-black/45">
                      Active Vault
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold tracking-tight text-black">
                      364 Day vTBILL
                    </h2>
                  </div>
                  <LogoIcon className="h-10 w-10 text-black" />
                </div>
                <div className="rounded-2xl border border-black/10 bg-white p-6 text-black shadow-sm">
                  <p className="text-sm text-black/55">Principal locked</p>
                  <p className="mt-2 text-5xl font-semibold tracking-tight">
                    NGN 2.4M
                  </p>
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-black/50">Maturity</p>
                      <p className="mt-1 text-lg font-semibold">
                        Timestamp gated
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-black/50">Transfer</p>
                      <p className="mt-1 text-lg font-semibold">Frozen</p>
                    </div>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {vaultTenors.map((item) => (
                    <div
                      className="min-h-[7.5rem] rounded-2xl border border-black/10 bg-white p-4"
                      key={item.tenor}
                    >
                      <p className="text-xl font-semibold tracking-tight">
                        {item.tenor}
                      </p>
                      <p className="mt-2 text-xs leading-5 text-black/55">
                        {item.lock}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
