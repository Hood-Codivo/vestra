import { ArrowRight, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import { LogoMark } from "./LogoMark";

const navItems = [
  { label: "Invest", href: "#assets" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Assets", href: "#assets" },
  { label: "Security", href: "#security" },
  { label: "FAQs", href: "#faq" },
];

export function LandingNavbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="fixed inset-x-0 top-6 z-30 flex justify-center px-4">
      <nav className="flex w-full max-w-4xl items-center justify-between gap-6 rounded-2xl border border-white/10 bg-landing-bg/80 py-2 pl-4 pr-2 shadow-lg shadow-black/20 backdrop-blur-xl">
        <a
          aria-label="Vestra home"
          className="flex items-center gap-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-gold focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg"
          href="#"
        >
          <LogoMark className="h-4 w-4" />
          <span className="text-lg font-semibold tracking-tight">Vestra</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              className="font-inter text-sm font-medium text-white/70 transition-colors duration-200 hover:text-white"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </a>
          ))}
        </div>
        {/* <div className="flex items-center gap-4">
          <Link
            className="hidden text-sm font-medium text-white/80 transition-colors duration-200 hover:text-white sm:inline-flex"
            to={isAuthenticated ? "/dashboard" : "/login"}
          >
            {isAuthenticated ? "Dashboard" : "Log in"}
          </Link>
          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-landing-gold px-4 text-sm font-semibold text-landing-bg transition-colors duration-200 hover:bg-landing-goldMuted"
            >
              Log out
              <LogOut aria-hidden="true" size={14} strokeWidth={2.4} />
            </button>
          ) : (
            <Link
              className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-landing-gold px-4 text-sm font-semibold text-landing-bg transition-colors duration-200 hover:bg-landing-goldMuted"
              to="/onboarding"
            >
              Get Started
              <ArrowRight aria-hidden="true" size={14} strokeWidth={2.4} />
            </Link>
          )}
        </div> */}
      </nav>
    </div>
  );
}
