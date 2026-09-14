export function StepLabel({
  step,
  total = 5,
  title,
}: {
  step: number;
  total?: number;
  title: string;
}) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-landing-gold">
      Step {step} of {total}
      <span className="font-normal normal-case tracking-normal text-black/40">
        {" "}
        · {title}
      </span>
    </p>
  );
}
