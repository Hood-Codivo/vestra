import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import brandIllustration from "../../assets/image/BrandIllustration.png";
import { LogoMark } from "../landing/LogoMark";

interface AuthLayoutProps {
  heading: ReactNode;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ heading, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen lg:h-screen lg:grid-cols-2 lg:overflow-hidden">
      <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-landing-bg px-6 py-8 text-white sm:px-10 sm:py-10 lg:min-h-0 xl:px-16 xl:py-12">
        <img
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          src={brandIllustration}
        />

        <div className="relative z-10 flex items-center justify-between">
          <Link
            aria-label="Vestra home"
            className="flex items-center gap-2 font-[Inter] text-xl font-semibold"
            to="/"
          >
            <LogoMark className="h-5 w-5" />
            Vestra
          </Link>
          <Link
            className="flex items-center gap-1.5 text-sm text-white/60 transition-colors duration-200 hover:text-white"
            to="/"
          >
            <ArrowLeft aria-hidden="true" size={14} />
            Home
          </Link>
        </div>

        <div className="relative z-10">
          <h1 className="font-[Newsreader] text-6xl leading-[1.05] text-white sm:text-7xl">
            {heading}
          </h1>
          <p className="mt-6 max-w-sm text-base leading-7 text-white/60">
            {subtitle}
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
          <span className="h-1 w-1 shrink-0 rounded-full bg-white/50" />
          SEC Regulated · NDIC Insured
        </div>
      </div>

      <div className="flex flex-col justify-between bg-landing-cream px-6 py-10 lg:overflow-y-auto">
        <div className="flex flex-1 items-center justify-center py-10">
          {children}
        </div>

        <div className="flex flex-col gap-2 text-xs text-black/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vestra</p>
          <div className="flex gap-5">
            <a className="hover:text-landing-ink" href="#">
              Privacy
            </a>
            <a className="hover:text-landing-ink" href="#">
              Terms
            </a>
            <a className="hover:text-landing-ink" href="#">
              Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
