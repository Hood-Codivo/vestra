interface LogoProps {
  size?: number
  className?: string
  inverted?: boolean
}
export function Logo({ size = 32, className = '', inverted = true }: LogoProps) {
  return (
    <img
      src="https://cdn.magicpatterns.com/uploads/rNKjwPzi4vgKsgLRYPUPSc/svgviewer-png-output.png"
      alt="VESTRA"
      width={size}
      height={size}
      className={`${inverted ? 'invert' : ''} ${className}`}
      style={{
        width: size,
        height: size,
      }}
    />
  )
}
