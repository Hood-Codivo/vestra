import type { ReactNode } from "react";
import { Bell, LogOut } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { LogoutConfirmModal } from "../LogoutConfirmModal";

interface DashboardTopbarProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  search?: ReactNode;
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
  search,
}: DashboardTopbarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  return (
    <div className="flex flex-row flex-wrap items-start justify-between gap-3 sm:items-end">
      <div className="min-w-0">
        {title && (
          <h1 className="font-newsreader text-lg leading-tight text-vestra-textDark sm:text-2xl sm:leading-normal md:text-3xl">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="mt-1 truncate text-xs text-vestra-textDarkMuted sm:text-sm">
            {subtitle}
          </p>
        )}
      </div>

      {search && (
        <div className="order-3 w-full lg:order-none lg:ml-auto lg:w-64 lg:shrink-0">
          {search}
        </div>
      )}

      <div className="flex shrink-0 items-center gap-3">
        {/* {actions ?? (
          <>
            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#0F2D2608] bg-[#0F2D2608] text-vestra-textDark transition-colors hover:bg-slate-50"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-vestra-accent" />
            </button>
          </>
        )} */}

        <button
          type="button"
          onClick={() => setIsLogoutOpen(true)}
          aria-label="Log out"
          title="Log out"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0F2D2608] bg-[#0F2D2608] text-vestra-textDark transition-colors hover:bg-slate-50 md:hidden"
        >
          <LogOut className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => navigate("/profile")}
          title={user ? `${user.firstName} ${user.lastName}` : "View profile"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C8A96A44] text-sm font-semibold text-[#0F2D26] transition-opacity hover:opacity-90"
        >
          {getInitials(user?.firstName, user?.lastName)}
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
