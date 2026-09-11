export function LogoMark({ className = "" }: { className?: string }) {
  const petals = 8;
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 32 32"
    >
      {Array.from({ length: petals }).map((_, i) => (
        <ellipse
          cx="16"
          cy="7.5"
          key={i}
          rx="1.5"
          ry="5.5"
          transform={`rotate(${(360 / petals) * i} 16 16)`}
        />
      ))}
    </svg>
  );
}
