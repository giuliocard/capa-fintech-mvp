'use client'

import { cn } from '@/app/lib/utils'

interface ProgressProps {
  value: number
  max?: number
  className?: string
  color?: 'primary' | 'accent' | 'success' | 'warning' | 'error'
}

const colorStyles = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
}

export default function Progress({ value, max = 100, className, color = 'primary' }: ProgressProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div className={cn('w-full bg-white/10 rounded-full h-2', className)}>
      <div
        className={cn('h-full rounded-full transition-all duration-500', colorStyles[color])}
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}
