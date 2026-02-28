'use client'

import { cn } from '@/app/lib/utils'
import type { UserRole } from '@/app/lib/types'

interface AvatarProps {
  name: string
  role?: UserRole
  src?: string
  size?: 'sm' | 'md' | 'lg'
  online?: boolean
  className?: string
}

const sizeStyles = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-lg',
}

const ringColors: Record<UserRole, string> = {
  inquilino: 'ring-primary',
  locatore: 'ring-accent',
  agenzia: 'ring-white',
}

const onlineDotSizes = {
  sm: 'h-2 w-2 right-0 bottom-0',
  md: 'h-2.5 w-2.5 right-0 bottom-0',
  lg: 'h-3 w-3 right-0.5 bottom-0.5',
}

function getInitials(name: string): string {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
}

export default function Avatar({ name, role, src, size = 'md', online, className }: AvatarProps) {
  const ringClass = role ? ringColors[role] : 'ring-white/20'

  return (
    <div className={cn('relative inline-flex shrink-0', className)}>
      {src ? (
        <img
          src={src}
          alt={name}
          className={cn('rounded-full object-cover ring-2', sizeStyles[size], ringClass)}
        />
      ) : (
        <div
          className={cn(
            'inline-flex items-center justify-center rounded-full bg-primary/20 text-primary font-semibold ring-2',
            sizeStyles[size],
            ringClass,
          )}
          aria-label={name}
        >
          {getInitials(name)}
        </div>
      )}
      {online !== undefined && (
        <span
          className={cn(
            'absolute block rounded-full border-2 border-bg-dark',
            online ? 'bg-success' : 'bg-text-muted',
            onlineDotSizes[size],
          )}
        />
      )}
    </div>
  )
}
