'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Users, ShieldCheck, FileText, Loader2 } from 'lucide-react'
import { useAuth } from '@/app/hooks/useAuth'
import { Button } from '@/app/components/atoms'
import type { UserRole } from '@/app/lib/types'

const roleCards: { role: UserRole; label: string; description: string; icon: React.ReactNode; bgClass: string }[] = [
  {
    role: 'inquilino',
    label: 'Inquilino',
    description: 'Gestisci i tuoi depositi e investimenti',
    icon: <Users className="h-6 w-6" />,
    bgClass: 'bg-primary/20 text-primary hover:bg-primary/30',
  },
  {
    role: 'locatore',
    label: 'Locatore',
    description: 'Monitora garanzie e immobili',
    icon: <ShieldCheck className="h-6 w-6" />,
    bgClass: 'bg-accent/20 text-accent hover:bg-accent/30',
  },
  {
    role: 'agenzia',
    label: 'Agenzia',
    description: 'Gestisci clienti e contratti',
    icon: <FileText className="h-6 w-6" />,
    bgClass: 'bg-white/10 text-text-primary hover:bg-white/20',
  },
]

const roleRedirects: Record<UserRole, string> = {
  inquilino: '/inquilino',
  locatore: '/locatore',
  agenzia: '/agenzia',
}

export default function LoginPage() {
  const { user, loading, login } = useAuth()
  const router = useRouter()
  const [syncing, setSyncing] = useState(false)
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)

  // If already logged in, redirect
  useEffect(() => {
    if (!loading && user) {
      router.replace(roleRedirects[user.role])
    }
  }, [user, loading, router])

  const handleLogin = async (role: UserRole) => {
    setSelectedRole(role)
    setSyncing(true)
    await login(role)
    setSyncing(false)
    router.push(roleRedirects[role])
  }

  if (loading) return null

  return (
    <div className="relative">
      {/* Loading overlay */}
      {syncing && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-surface/90 backdrop-blur-sm rounded-xl">
          <Loader2 className="h-8 w-8 animate-spin text-primary mb-3" />
          <p className="text-sm text-text-secondary">Sincronizzazione in corso...</p>
        </div>
      )}

      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-text-primary mb-2">Benvenuto</h1>
        <p className="text-sm text-text-secondary">
          Seleziona il tuo ruolo per accedere alla piattaforma
        </p>
      </div>

      <div className="space-y-3">
        {roleCards.map((card) => (
          <button
            key={card.role}
            onClick={() => handleLogin(card.role)}
            disabled={syncing}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border border-white/10 transition-all duration-200 cursor-pointer disabled:opacity-50 ${card.bgClass}`}
          >
            <div className="p-2.5 rounded-xl bg-white/10">{card.icon}</div>
            <div className="text-left flex-1">
              <p className="font-semibold text-sm">{card.label}</p>
              <p className="text-xs opacity-70">{card.description}</p>
            </div>
            {selectedRole === card.role && syncing && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-3 text-center">
        <p className="text-sm text-text-secondary">
          Non hai un account?{' '}
          <Link href="/register" className="text-primary hover:text-primary-light font-medium transition-colors">
            Registrati
          </Link>
        </p>
        <Link
          href="/"
          className="inline-block text-xs text-text-secondary hover:text-text-primary transition-colors"
        >
          Torna alla Home
        </Link>
      </div>
    </div>
  )
}
