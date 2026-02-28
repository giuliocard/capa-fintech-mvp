'use client'

import { useEffect, useState } from 'react'
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from 'lucide-react'
import { cn } from '@/app/lib/utils'

type ToastVariant = 'success' | 'error' | 'warning' | 'info'

interface ToastProps {
  message: string
  variant?: ToastVariant
  duration?: number
  onClose: () => void
  className?: string
}

const variantConfig: Record<ToastVariant, { icon: React.ElementType; bgClass: string; iconClass: string }> = {
  success: { icon: CheckCircle2, bgClass: 'border-success/30 bg-success/10', iconClass: 'text-success' },
  error: { icon: AlertCircle, bgClass: 'border-error/30 bg-error/10', iconClass: 'text-error' },
  warning: { icon: AlertTriangle, bgClass: 'border-warning/30 bg-warning/10', iconClass: 'text-warning' },
  info: { icon: Info, bgClass: 'border-info/30 bg-info/10', iconClass: 'text-info' },
}

export default function Toast({ message, variant = 'info', duration = 5000, onClose, className }: ToastProps) {
  const [visible, setVisible] = useState(true)
  const config = variantConfig[variant]
  const Icon = config.icon

  useEffect(() => {
    if (duration <= 0) return
    const timer = setTimeout(() => {
      setVisible(false)
      setTimeout(onClose, 300)
    }, duration)
    return () => clearTimeout(timer)
  }, [duration, onClose])

  return (
    <div
      role="alert"
      className={cn(
        'fixed bottom-6 right-6 z-[100] flex items-center gap-3 rounded-xl border px-4 py-3 shadow-2xl backdrop-blur-sm transition-all duration-300',
        'bg-surface',
        config.bgClass,
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
        className,
      )}
    >
      <Icon className={cn('h-5 w-5 shrink-0', config.iconClass)} />
      <p className="text-sm text-white flex-1">{message}</p>
      <button
        onClick={() => {
          setVisible(false)
          setTimeout(onClose, 300)
        }}
        className="shrink-0 rounded-md p-1 text-text-secondary hover:text-white hover:bg-white/10 transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
