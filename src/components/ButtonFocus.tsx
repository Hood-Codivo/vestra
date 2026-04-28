import type { ReactNode } from "react";

export function ButtonFocus({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      className={`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F5] ${className}`}
    >
      {children}
    </button>
  );
}
