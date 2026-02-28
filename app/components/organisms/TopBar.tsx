'use client'

import { useState } from 'react'
import { Bell, Search } from 'lucide-react'
import { cn } from '@/app/lib/utils'
import { Avatar } from '@/app/components/atoms'
import type { UserRole } from '@/app/lib/types'

interface TopBarProps {
  title?: string
  userName?: string
  userRole?: UserRole
  unreadCount?: number
  onNotificationsClick?: () => void
  onAvatarClick?: () => void
  onSearch?: (query: string) => void
  className?: string
}

export default function TopBar({
  title = '',
  userName = 'Utente',
  userRole,
  unreadCount = 0,
  onNotificationsClick,
  onAvatarClick,
  onSearch,
  className,
}: TopBarProps) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header
      className={cn(
        'sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-white/10 bg-bg-dark/80 backdrop-blur-md px-6',
        className,
      )}
    >
      {/* Left: page title */}
      <h1 className="text-lg font-semibold text-white truncate pl-12 lg:pl-0">
        {title}
      </h1>

      {/* Right: search + notifications + avatar */}
      <div className="flex items-center gap-3">
        {/* Search toggle */}
        {onSearch && (
          <div className="relative">
            {searchOpen ? (
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  onSearch(e.target.value)
                }}
                onBlur={() => {
                  if (!searchQuery) setSearchOpen(false)
                }}
                placeholder="Cerca..."
                autoFocus
                className="w-48 rounded-lg border border-white/10 bg-bg-dark px-3 py-1.5 pl-9 text-sm text-white placeholder:text-text-secondary focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20"
              />
            ) : null}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className={cn(
                'rounded-lg p-2 text-text-secondary hover:text-white hover:bg-white/5 transition-colors',
                searchOpen && 'absolute left-1 top-1/2 -translate-y-1/2',
              )}
              aria-label="Cerca"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Notifications */}
        <button
          onClick={onNotificationsClick}
          className="relative rounded-lg p-2 text-text-secondary hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Notifiche"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </button>

        {/* Avatar */}
        <button
          onClick={onAvatarClick}
          className="rounded-full hover:ring-2 hover:ring-primary/30 transition-all"
        >
          <Avatar name={userName} role={userRole} size="sm" />
        </button>
      </div>
    </header>
  )
}
