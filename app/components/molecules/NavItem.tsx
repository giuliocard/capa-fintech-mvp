'use client'

import { cn } from '@/app/lib/utils'

interface NavItemProps {
  icon: React.ReactNode
  label: string
  href: string
  active?: boolean
  onClick?: () => void
  className?: string
}

export default function NavItem({ icon, label, active = false, onClick, className }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
        active
          ? 'bg-primary/10 text-primary border-l-2 border-primary'
          : 'text-text-secondary hover:bg-white/5 hover:text-white border-l-2 border-transparent',
        className,
      )}
    >
      <span className="shrink-0">{icon}</span>
      <span className="truncate">{label}</span>
    </button>
  )
}
