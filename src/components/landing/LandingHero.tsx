import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { LandingTicker } from "./LandingTicker";

const heroImage =
  "https://res.cloudinary.com/detr9iyys/image/upload/v1792585072/hero_1_c5hzua.png";

export function LandingHero() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden bg-landing-bg">
      <img
        alt=""
        className="absolute inset-x-0 top-0 hidden aspect-[1439.9/968.99] w-full object-cover lg:block"
        src={heroImage}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(6,31,26,0.97) 0%, rgba(6,31,26,0.60) 50%, rgba(6,31,26,0.10) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,31,26,0.90) 0%, rgba(6,31,26,0) 50%, rgba(6,31,26,0.30) 100%)",
        }}
      />

      <div className="relative z-10 flex flex-1 items-center px-6 pb-16 pt-28 md:px-14 lg:pt-24">
        <div className="mx-auto w-full max-w-[90rem]">
          <div className="max-w-2xl">
            <h1 className="font-[Newsreader] text-6xl leading-[1.05] text-white md:text-5xl lg:text-[5.25rem]">
              Wealth <br />
              begins with <br />
              better <span className="italic text-landing-gold">access.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-8 text-white/60">
              Vestra gives modern professionals simple digital access to <br />
              Treasury Bills, Government Bonds, and trusted fixed-
              <br />
              income opportunities.
            </p>
            {/* <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                className="inline-flex min-h-14 items-center gap-3 rounded-lg bg-[#0A3D35] px-6 font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-white"
                to={isAuthenticated ? "/dashboard" : "/onboarding"}
              >
                Start Investing
                <ArrowRight aria-hidden="true" size={18} strokeWidth={2.2} />
              </Link>
              <Link
                className="inline-flex min-h-14 items-center rounded-lg border border-white/25 px-6 font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-white/10"
                to={isAuthenticated ? "/assets" : "/login"}
              >
                Explore Assets
              </Link>
            </div> */}
          </div>
        </div>
      </div>

      {/* <div className="relative z-10">
        <LandingTicker />
      </div> */}
    </section>
  );
}
