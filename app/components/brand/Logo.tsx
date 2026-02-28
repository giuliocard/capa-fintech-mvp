'use client'

import { cn } from '@/app/lib/utils'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  light?: boolean
  className?: string
}

const sizes = {
  sm: { circle: 'h-7 w-7 text-sm', text: 'text-lg' },
  md: { circle: 'h-9 w-9 text-lg', text: 'text-2xl' },
  lg: { circle: 'h-12 w-12 text-2xl', text: 'text-4xl' },
}

export default function Logo({ size = 'md', light = false, className }: LogoProps) {
  const s = sizes[size]

  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      {/* Circular C with neon glow */}
      <div
        className={cn(
          'flex items-center justify-center rounded-full font-bold',
          'bg-primary/20 text-primary shadow-[0_0_15px_rgba(224,64,251,0.4)]',
          s.circle,
        )}
      >
        C
      </div>
      {/* CAPA. text with accent dot */}
      <span className={cn('font-bold tracking-tight', s.text)}>
        <span className={light ? 'text-bg-darker' : 'text-white'}>CAPA</span>
        <span className="text-accent">.</span>
      </span>
    </div>
  )
}
