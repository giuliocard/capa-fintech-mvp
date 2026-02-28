'use client'

import { cn } from '@/app/lib/utils'
import { formatDate } from '@/app/lib/utils'
import { Notification } from '@/app/lib/types'
import { Bell, FileText, CreditCard, AlertTriangle, Settings } from 'lucide-react'

interface NotificationItemProps {
  notification: Notification
  onClick?: () => void
  className?: string
}

const iconMap = {
  contract: FileText,
  payment: CreditCard,
  claim: AlertTriangle,
  system: Settings,
}

const colorMap = {
  contract: 'text-info bg-info/10',
  payment: 'text-accent bg-accent/10',
  claim: 'text-warning bg-warning/10',
  system: 'text-text-secondary bg-white/10',
}

export default function NotificationItem({ notification, onClick, className }: NotificationItemProps) {
  const Icon = iconMap[notification.type] || Bell

  return (
    <div
      onClick={onClick}
      className={cn(
        'flex items-start gap-3 p-3 rounded-xl transition-colors',
        !notification.read && 'bg-white/5',
        onClick && 'hover:bg-white/5 cursor-pointer',
        className
      )}
    >
      <div className={cn('p-2 rounded-lg shrink-0', colorMap[notification.type])}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className={cn('text-sm', notification.read ? 'text-text-secondary' : 'text-text-primary font-medium')}>
          {notification.title}
        </p>
        <p className="text-xs text-text-secondary mt-0.5 truncate">{notification.message}</p>
        <p className="text-xs text-text-secondary/60 mt-1">{formatDate(notification.createdAt)}</p>
      </div>
      {!notification.read && <div className="h-2 w-2 rounded-full bg-primary shrink-0 mt-2" />}
    </div>
  )
}
