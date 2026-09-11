export function StepLabel({ step, title }: { step: number; title: string }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-landing-gold">
      Step {step} of 6
      <span className="font-normal normal-case tracking-normal text-black/40">
        {" "}
        · {title}
      </span>
    </p>
  );
}
