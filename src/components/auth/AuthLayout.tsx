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
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-landing-bg px-10 py-10 text-white lg:flex xl:px-16 xl:py-12">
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
          <h1 className="font-[Newsreader] text-7xl leading-[1.05] text-white">
            {heading}
          </h1>
          <p className="mt-6 max-w-sm text-base leading-7 text-white/60">
            {subtitle}
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-xs text-white/50">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
          />
          SEC Regulated · NDIC Insured
        </div>
      </div>

      <div className="flex flex-col justify-between bg-landing-cream px-6 py-10">
        <div className="flex flex-1 items-center justify-center py-10">
          {children}
        </div>

        <div className="flex flex-col gap-2 text-xs text-black/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vestra Financial Technologies.</p>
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
