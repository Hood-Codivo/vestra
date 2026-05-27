import type { ElementType, ReactNode } from "react";

export function ButtonFocus({
  as,
  children,
  className = "",
  ...props
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  [key: string]: unknown;
}) {
  const Component = as ?? "button";

  return (
    <Component
      className={`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F5] ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
