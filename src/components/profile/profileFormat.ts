export function getInitials(firstName?: string, lastName?: string) {
  const initials = `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase();
  return initials || "VE";
}

export function humanize(value?: string) {
  if (!value) return "—";
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export type VerificationState = "approved" | "pending" | "rejected" | "unknown";

export function normalizeVerification(value: string | boolean): VerificationState {
  if (typeof value === "boolean") return value ? "approved" : "pending";
  const normalized = value.toLowerCase();
  if (normalized.includes("approv")) return "approved";
  if (normalized.includes("reject") || normalized.includes("declin")) return "rejected";
  return "pending";
}

export const verificationStyles: Record<VerificationState, string> = {
  approved: "bg-vestra-teal/10 text-vestra-teal",
  pending: "bg-orange-50 text-orange-600",
  rejected: "bg-red-50 text-red-500",
  unknown: "bg-slate-100 text-vestra-textDarkMuted",
};

export const verificationLabels: Record<VerificationState, string> = {
  approved: "Approved",
  pending: "Pending",
  rejected: "Rejected",
  unknown: "Unknown",
};
