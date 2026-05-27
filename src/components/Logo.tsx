interface LogoProps {
  size?: number
  className?: string
}
export function Logo({ size = 32, className = '' }: LogoProps) {
  return (
    <img
      src="https://cdn.magicpatterns.com/uploads/rNKjwPzi4vgKsgLRYPUPSc/svgviewer-png-output.png"
      alt="VESTRA"
      width={size}
      height={size}
      className={`invert ${className}`}
      style={{
        width: size,
        height: size,
      }}
    />
  )
}
