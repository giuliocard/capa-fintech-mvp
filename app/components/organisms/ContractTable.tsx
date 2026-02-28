'use client'

import { cn } from '@/app/lib/utils'
import { formatCurrency, formatDate } from '@/app/lib/utils'
import { Contract } from '@/app/lib/types'
import { Badge } from '@/app/components/atoms'
import { MapPin, Calendar } from 'lucide-react'

interface ContractTableProps {
  contracts: Contract[]
  onRowClick?: (contract: Contract) => void
  className?: string
}

const statusMap: Record<Contract['status'], { label: string; variant: 'success' | 'warning' | 'error' | 'info' | 'default' }> = {
  active: { label: 'Attivo', variant: 'success' },
  pending: { label: 'In Attesa', variant: 'warning' },
  draft: { label: 'Bozza', variant: 'default' },
  completed: { label: 'Completato', variant: 'info' },
  disputed: { label: 'In Disputa', variant: 'error' },
}

export default function ContractTable({ contracts, onRowClick, className }: ContractTableProps) {
  if (contracts.length === 0) {
    return (
      <div className={cn('bg-surface rounded-xl border border-white/10 p-8 text-center', className)}>
        <p className="text-text-secondary">Nessun contratto trovato</p>
      </div>
    )
  }

  return (
    <div className={cn('bg-surface rounded-xl border border-white/10 overflow-hidden', className)}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Immobile</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Canone</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Deposito</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Periodo</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Stato</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {contracts.map((contract) => {
              const status = statusMap[contract.status]
              return (
                <tr
                  key={contract.id}
                  onClick={() => onRowClick?.(contract)}
                  className={cn(
                    'transition-colors',
                    onRowClick && 'hover:bg-white/5 cursor-pointer'
                  )}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary shrink-0" />
                      <div>
                        <p className="text-sm text-text-primary font-medium">{contract.property.address}</p>
                        <p className="text-xs text-text-secondary">{contract.property.city}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-text-primary">{formatCurrency(contract.rent)}/mese</td>
                  <td className="px-4 py-3 text-sm text-text-primary font-medium">{formatCurrency(contract.deposit)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-xs text-text-secondary">
                      <Calendar className="h-3 w-3" />
                      {formatDate(contract.startDate)} &mdash; {formatDate(contract.endDate)}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
