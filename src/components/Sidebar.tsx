import { Link, NavLink, useNavigate } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import Logo from "../assets/white transparent horizontal 1.png";
import {
  LayoutGrid,
  Layers,
  PieChart,
  ArrowLeftRight,
  WalletMinimal,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { LogoutConfirmModal } from "./LogoutConfirmModal";

interface NavItemDef {
  icon: LucideIcon;
  label: string;
  path: string;
}

const navItems: NavItemDef[] = [
  { icon: LayoutGrid, label: "Overview", path: "/dashboard" },
  { icon: Layers, label: "Investment Opportunities", path: "/assets" },
  { icon: PieChart, label: "Portfolio", path: "/portfolio" },
  { icon: ArrowLeftRight, label: "Transactions", path: "/transactions" },
  { icon: WalletMinimal, label: "Wallet", path: "/wallet" },
];

const accountItems: NavItemDef[] = [];

function SidebarNavLink({ icon: Icon, label, path }: NavItemDef) {
  return (
    <NavLink
      to={path}
      title={label}
      aria-label={label}
      className={({ isActive }) =>
        `flex items-center gap-3 border-l-2 px-4 py-3 rounded-xl transition-all duration-300 ${isActive ? "border-vestra-accent bg-white/10 text-white" : "border-transparent text-vestra-cream/60 hover:bg-white/5 hover:text-white"}`
      }
    >
      {({ isActive }) => (
        <>
          <Icon className={`w-5 h-5 shrink-0 ${isActive ? "text-vestra-accent" : ""}`} />
          <span className="text-sm font-medium truncate">{label}</span>
        </>
      )}
    </NavLink>
  );
}

function getInitials(firstName?: string, lastName?: string) {
  const initials =
    `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase();
  return initials || "VE";
}

export function Sidebar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="hidden md:flex w-64 h-screen bg-vestra-sidebar flex-col fixed left-0 top-0 z-40 text-vestra-cream/70">
      <Link
        to="/"
        aria-label="Vestra home"
        className="p-8 flex items-center gap-3"
      >
        <img src={Logo} className="h-8 w-auto" alt="Vestra Logo" />
      </Link>

      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <SidebarNavLink key={item.path} {...item} />
        ))}

        {accountItems.length > 0 && (
          <>
            <p className="px-4 pt-6 pb-2 text-xs font-semibold tracking-wider text-vestra-cream/40 uppercase">
              Account
            </p>
            {accountItems.map((item) => (
              <SidebarNavLink key={item.path} {...item} />
            ))}
          </>
        )}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-1">
        <button
          onClick={() => navigate("/profile")}
          title="View profile"
          className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors duration-300 hover:bg-white/5"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-vestra-accent/20 text-sm font-semibold text-vestra-accent">
            {getInitials(user?.firstName, user?.lastName)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">
              {user ? `${user.firstName} ${user.lastName}` : "Loading…"}
            </p>
            <p className="flex items-center gap-1 text-xs text-vestra-cream/50">
              <span className="h-1.5 w-1.5 rounded-full bg-vestra-teal" />
              Verified Investor
            </p>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-vestra-cream/40" />
        </button>

        <button
          onClick={() => setIsLogoutOpen(true)}
          title="Log out"
          aria-label="Log out"
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-vestra-cream/60 hover:bg-white/5 hover:text-white transition-all duration-300"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          <span className="font-medium">Log out</span>
        </button>
      </div>

      <LogoutConfirmModal
        isOpen={isLogoutOpen}
        onConfirm={handleLogout}
        onCancel={() => setIsLogoutOpen(false)}
      />
    </div>
  );
}
