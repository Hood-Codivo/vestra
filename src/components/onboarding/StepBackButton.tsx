import { ChevronLeft } from "lucide-react";

export function StepBackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Go back"
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 text-landing-ink transition-colors duration-200 hover:bg-black/[0.03]"
    >
      <ChevronLeft aria-hidden="true" size={18} />
    </button>
  );
}
