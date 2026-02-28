'use client'

import { cn } from '@/app/lib/utils'

interface CardProps {
  children: React.ReactNode
  header?: React.ReactNode
  hover?: boolean
  neonBorder?: boolean
  glowOnHover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export default function Card({
  children,
  header,
  hover = false,
  neonBorder = false,
  glowOnHover = false,
  padding = 'md',
  className,
  onClick,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-surface rounded-xl border border-white/10',
        neonBorder && 'border-primary/30',
        (hover || glowOnHover) && 'transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_20px_rgba(224,64,251,0.15)]',
        onClick && 'cursor-pointer',
        className,
      )}
    >
      {header && (
        <div className="px-6 py-4 border-b border-white/10">
          {header}
        </div>
      )}
      <div className={paddingStyles[padding]}>{children}</div>
    </div>
  )
}
