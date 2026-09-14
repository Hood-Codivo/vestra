import type { ReactNode } from "react";
import { Bell, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

interface DashboardTopbarProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
}

function getInitials(firstName?: string, lastName?: string) {
  const initials =
    `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase();
  return initials || "VE";
}

export function DashboardTopbar({
  title,
  subtitle,
  actions,
}: DashboardTopbarProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="flex flex-row items-start justify-between gap-3 sm:items-end">
      <div className="min-w-0">
        {title && (
          <h1 className="font-newsreader text-lg leading-tight text-vestra-textDark sm:text-2xl sm:leading-normal md:text-3xl">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="mt-1 truncate text-xs text-vestra-textDarkMuted sm:text-sm">{subtitle}</p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        {actions ?? (
          <>
            <div className="relative hidden sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-vestra-textDarkMuted" />
              <input
                type="search"
                placeholder="Search investments..."
                className="w-56 rounded-xl border border-[#0F2D2608] bg-[#0F2D2608] py-2.5 pl-9 pr-3 text-sm text-vestra-textDark placeholder:text-vestra-textDarkMuted focus:border-vestra-accent focus:outline-none focus:ring-1 focus:ring-vestra-accent lg:w-72"
              />
            </div>

            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#0F2D2608] bg-[#0F2D2608] text-vestra-textDark transition-colors hover:bg-slate-50"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-vestra-accent" />
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => navigate("/profile")}
          title={user ? `${user.firstName} ${user.lastName}` : "View profile"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C8A96A44] text-sm font-semibold text-[#0F2D26] transition-opacity hover:opacity-90"
        >
          {getInitials(user?.firstName, user?.lastName)}
        </button>
      </div>
    </div>
  );
}
