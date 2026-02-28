'use client'

import { useState } from 'react'
import { cn } from '@/app/lib/utils'
import type { UserRole } from '@/app/lib/types'
import { NavItem } from '@/app/components/molecules'
import { Logo } from '@/app/components/brand'
import {
  LayoutDashboard,
  FileText,
  TrendingUp,
  AlertTriangle,
  Building2,
  ShieldCheck,
  FolderOpen,
  Users,
  FilePlus,
  Settings,
  LogOut,
  X,
  Menu,
} from 'lucide-react'

interface SidebarProps {
  role: UserRole
  activePath?: string
  onNavigate?: (path: string) => void
  onLogout?: () => void
  className?: string
}

interface NavConfig {
  icon: React.ReactNode
  label: string
  href: string
}

const navByRole: Record<UserRole, NavConfig[]> = {
  inquilino: [
    { icon: <LayoutDashboard className="h-5 w-5" />, label: 'Dashboard', href: '/inquilino' },
    { icon: <FileText className="h-5 w-5" />, label: 'Miei Contratti', href: '/inquilino/contratti' },
    { icon: <TrendingUp className="h-5 w-5" />, label: 'Deposito e Investimento', href: '/inquilino/deposito' },
    { icon: <AlertTriangle className="h-5 w-5" />, label: 'Claims', href: '/inquilino/claims' },
  ],
  locatore: [
    { icon: <LayoutDashboard className="h-5 w-5" />, label: 'Overview', href: '/locatore' },
    { icon: <Building2 className="h-5 w-5" />, label: 'Gestione Immobili', href: '/locatore/immobili' },
    { icon: <ShieldCheck className="h-5 w-5" />, label: 'Garanzie Attive', href: '/locatore/garanzie' },
    { icon: <AlertTriangle className="h-5 w-5" />, label: 'Apertura Claim', href: '/locatore/claims' },
  ],
  agenzia: [
    { icon: <FolderOpen className="h-5 w-5" />, label: 'Portfolio', href: '/agenzia' },
    { icon: <Users className="h-5 w-5" />, label: 'Clienti', href: '/agenzia/clienti' },
    { icon: <FilePlus className="h-5 w-5" />, label: 'Nuovi Contratti', href: '/agenzia/contratti' },
  ],
}

export default function Sidebar({
  role,
  activePath = '',
  onNavigate,
  onLogout,
  className,
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navItems = navByRole[role]

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-6">
        <Logo />
      </div>

      {/* Nav items */}
      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => (
          <NavItem
            key={item.href}
            icon={item.icon}
            label={item.label}
            href={item.href}
            active={activePath === item.href}
            onClick={() => {
              onNavigate?.(item.href)
              setMobileOpen(false)
            }}
          />
        ))}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-white/10 px-3 py-4 space-y-1">
        <NavItem
          icon={<Settings className="h-5 w-5" />}
          label="Impostazioni"
          href="/impostazioni"
          active={activePath === '/impostazioni'}
          onClick={() => {
            onNavigate?.('/impostazioni')
            setMobileOpen(false)
          }}
        />
        <NavItem
          icon={<LogOut className="h-5 w-5" />}
          label="Esci"
          href="/logout"
          onClick={() => {
            onLogout?.()
            setMobileOpen(false)
          }}
        />
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 rounded-lg bg-surface p-2 text-white lg:hidden"
        aria-label="Apri menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 bg-bg-dark border-r border-white/10 transition-transform duration-300 lg:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 rounded-lg p-1.5 text-text-secondary hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Chiudi menu"
        >
          <X className="h-5 w-5" />
        </button>
        {sidebarContent}
      </aside>

      {/* Desktop sidebar */}
      <aside
        className={cn(
          'hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:flex-col bg-bg-dark border-r border-white/10',
          className,
        )}
      >
        {sidebarContent}
      </aside>
    </>
  )
}
