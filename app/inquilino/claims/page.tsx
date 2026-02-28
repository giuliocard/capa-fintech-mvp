'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { AlertTriangle, Calendar, Euro } from 'lucide-react'
import { useAuth } from '@/app/hooks/useAuth'
import { Badge } from '@/app/components/atoms'
import { Card } from '@/app/components/molecules'
import { getClaimsForUser } from '@/app/lib/mock-data'
import { formatCurrency, formatDate } from '@/app/lib/utils'
import { cn } from '@/app/lib/utils'
import { EmptyState } from '@/app/components/states'
import type { Claim } from '@/app/lib/types'

type FilterTab = 'tutti' | 'open' | 'mediation' | 'resolved'

const tabs: { key: FilterTab; label: string }[] = [
  { key: 'tutti', label: 'Tutti' },
  { key: 'open', label: 'Aperti' },
  { key: 'mediation', label: 'In Mediazione' },
  { key: 'resolved', label: 'Risolti' },
]

const statusMap: Record<Claim['status'], { label: string; variant: 'warning' | 'info' | 'success' | 'error' }> = {
  open: { label: 'Aperto', variant: 'warning' },
  responded: { label: 'Risposto', variant: 'info' },
  mediation: { label: 'In Mediazione', variant: 'error' },
  resolved: { label: 'Risolto', variant: 'success' },
}

export default function ClaimsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const userId = user?.id ?? 'usr_tenant_001'
  const [activeTab, setActiveTab] = useState<FilterTab>('tutti')

  const allClaims = useMemo(() => getClaimsForUser(userId), [userId])

  const filtered = useMemo(() => {
    if (activeTab === 'tutti') return allClaims
    return allClaims.filter((c) => c.status === activeTab)
  }, [allClaims, activeTab])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">I miei Claims</h1>
        <p className="text-sm text-text-secondary mt-1">Visualizza e gestisci le contestazioni sui tuoi depositi</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-white/10 pb-px">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'px-4 py-2 text-sm font-medium rounded-t-lg transition-colors cursor-pointer',
              activeTab === tab.key
                ? 'text-primary border-b-2 border-primary bg-primary/5'
                : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
            )}
          >
            {tab.label}
            <span className="ml-1.5 text-xs opacity-60">
              ({tab.key === 'tutti' ? allClaims.length : allClaims.filter((c) => c.status === tab.key).length})
            </span>
          </button>
        ))}
      </div>

      {/* Claims List */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<AlertTriangle className="h-10 w-10 text-text-secondary" />}
          title="Nessun claim trovato"
          description="Non ci sono contestazioni per il filtro selezionato."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((claim) => {
            const status = statusMap[claim.status]
            return (
              <Card
                key={claim.id}
                hover
                onClick={() => router.push('/inquilino/claims/' + claim.id)}
                className="cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-warning" />
                    <span className="text-xs text-text-secondary font-mono">{claim.id}</span>
                  </div>
                  <Badge variant={status.variant}>{status.label}</Badge>
                </div>
                <p className="text-sm text-text-primary mb-3 line-clamp-2">{claim.description}</p>
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <span className="flex items-center gap-1">
                    <Euro className="h-3.5 w-3.5" />
                    Richiesto: <span className="text-text-primary font-medium">{formatCurrency(claim.requestedAmount)}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(claim.createdAt)}
                  </span>
                </div>
                {claim.resolution && (
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <p className="text-xs text-success">
                      Risolto: {formatCurrency(claim.resolution.amount)} ({claim.resolution.outcome === 'partial' ? 'Parziale' : claim.resolution.outcome === 'accepted' ? 'Accettato' : 'Rifiutato'})
                    </p>
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
