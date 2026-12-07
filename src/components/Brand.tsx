import { Link } from 'react-router-dom'

interface BrandProps {
  className?: string
  onClick?: () => void
}

export function Brand({ className = '', onClick }: BrandProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={`group inline-flex items-center gap-2.5 font-sans text-[0.82rem] font-semibold tracking-[0.24em] text-bone ${className}`}
      aria-label="FRAAME IT — home"
    >
      <span>FRAAME IT</span>
      <span aria-hidden="true" className="h-1.5 w-1.5 bg-orange transition-transform duration-300 group-hover:rotate-45" />
    </Link>
  )
}
