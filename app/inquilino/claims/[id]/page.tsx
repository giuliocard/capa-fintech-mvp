'use client'

import { useMemo } from 'react'
import { useParams, useRouter } from 'next/navigation'
import {
  ArrowLeft, AlertTriangle, Calendar, Euro, FileText,
  CheckCircle, XCircle, MinusCircle, MessageSquare, Paperclip
} from 'lucide-react'
import { useAuth } from '@/app/hooks/useAuth'
import { Button, Badge } from '@/app/components/atoms'
import { Card } from '@/app/components/molecules'
import { EmptyState } from '@/app/components/states'
import { getClaimById, getContractById } from '@/app/lib/mock-data'
import { formatCurrency, formatDate } from '@/app/lib/utils'
import { cn } from '@/app/lib/utils'
import type { Claim } from '@/app/lib/types'

const statusConfig: Record<Claim['status'], { label: string; variant: 'warning' | 'info' | 'success' | 'error' }> = {
  open: { label: 'Aperto', variant: 'warning' },
  responded: { label: 'Risposto', variant: 'info' },
  mediation: { label: 'In Mediazione', variant: 'error' },
  resolved: { label: 'Risolto', variant: 'success' },
}

const timelineSteps: { key: Claim['status']; label: string; icon: React.ReactNode }[] = [
  { key: 'open', label: 'Aperto', icon: <AlertTriangle className="h-4 w-4" /> },
  { key: 'responded', label: 'Risposta', icon: <MessageSquare className="h-4 w-4" /> },
  { key: 'mediation', label: 'Mediazione', icon: <FileText className="h-4 w-4" /> },
  { key: 'resolved', label: 'Risolto', icon: <CheckCircle className="h-4 w-4" /> },
]

const statusOrder: Claim['status'][] = ['open', 'responded', 'mediation', 'resolved']

const outcomeConfig = {
  accepted: { label: 'Accettato', icon: <CheckCircle className="h-5 w-5 text-success" />, color: 'text-success' },
  rejected: { label: 'Rifiutato', icon: <XCircle className="h-5 w-5 text-error" />, color: 'text-error' },
  partial: { label: 'Parziale', icon: <MinusCircle className="h-5 w-5 text-warning" />, color: 'text-warning' },
}

export default function ClaimDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const claimId = params.id as string

  const claim = useMemo(() => getClaimById(claimId), [claimId])
  const contract = useMemo(() => claim ? getContractById(claim.contractId) : null, [claim])

  if (!claim) {
    return (
      <EmptyState
        title="Claim non trovato"
        description="Il claim richiesto non esiste."
        action={{ label: 'Torna ai Claims', onClick: () => router.push('/inquilino/claims') }}
      />
    )
  }

  const status = statusConfig[claim.status]
  const currentStepIndex = statusOrder.indexOf(claim.status)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" icon={<ArrowLeft className="h-4 w-4" />} onClick={() => router.push('/inquilino/claims')}>
          Claims
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-warning" />
            Claim {claim.id}
          </h1>
          {contract && (
            <p className="text-sm text-text-secondary mt-1">
              Contratto: {contract.property.address}, {contract.property.city}
            </p>
          )}
        </div>
        <Badge variant={status.variant}>{status.label}</Badge>
      </div>

      {/* Status Timeline */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-6">Stato del Claim</h3>
        <div className="flex items-center justify-between relative">
          {/* Progress line */}
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-white/10" />
          <div
            className="absolute top-5 left-0 h-0.5 bg-primary transition-all duration-500"
            style={{ width: `${(currentStepIndex / (timelineSteps.length - 1)) * 100}%` }}
          />

          {timelineSteps.map((step, index) => {
            const isCompleted = index <= currentStepIndex
            const isCurrent = index === currentStepIndex
            return (
              <div key={step.key} className="relative flex flex-col items-center z-10">
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all',
                    isCompleted
                      ? 'bg-primary border-primary text-white'
                      : 'bg-bg-darker border-white/20 text-text-secondary',
                    isCurrent && 'ring-4 ring-primary/20'
                  )}
                >
                  {step.icon}
                </div>
                <p className={cn(
                  'text-xs mt-2 font-medium',
                  isCompleted ? 'text-text-primary' : 'text-text-secondary'
                )}>
                  {step.label}
                </p>
              </div>
            )
          })}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Description */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-3">Descrizione</h3>
          <p className="text-sm text-text-secondary leading-relaxed">{claim.description}</p>

          <div className="mt-4 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Importo Richiesto</span>
              <span className="text-lg font-bold text-primary">{formatCurrency(claim.requestedAmount)}</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-sm text-text-secondary">Data Apertura</span>
              <span className="text-sm text-text-primary flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(claim.createdAt)}
              </span>
            </div>
          </div>
        </Card>

        {/* Attachments */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-3 flex items-center gap-2">
            <Paperclip className="h-4 w-4 text-text-secondary" />
            Allegati ({claim.attachments.length})
          </h3>
          <div className="space-y-2">
            {claim.attachments.map((file, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              >
                <FileText className="h-4 w-4 text-primary shrink-0" />
                <span className="text-sm text-text-primary truncate">{file}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Resolution */}
      {claim.resolution && (
        <Card className="border-success/20">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Risoluzione</h3>
          <div className="flex items-start gap-4">
            {outcomeConfig[claim.resolution.outcome].icon}
            <div className="flex-1">
              <p className={cn('text-sm font-semibold', outcomeConfig[claim.resolution.outcome].color)}>
                Esito: {outcomeConfig[claim.resolution.outcome].label}
              </p>
              <div className="grid grid-cols-2 gap-4 mt-3">
                <div>
                  <p className="text-xs text-text-secondary">Importo Riconosciuto</p>
                  <p className="text-lg font-bold text-text-primary">{formatCurrency(claim.resolution.amount)}</p>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Data Risoluzione</p>
                  <p className="text-sm text-text-primary">{formatDate(claim.resolution.date)}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Actions */}
      {claim.status === 'open' && (
        <div className="flex gap-3">
          <Button variant="primary" icon={<MessageSquare className="h-4 w-4" />}>
            Rispondi
          </Button>
        </div>
      )}
    </div>
  )
}
