'use client'

import { useMemo } from 'react'
import { useParams, useRouter } from 'next/navigation'
import {
  MapPin, Calendar, Home, Users as UsersIcon, TrendingUp, ArrowLeft,
  Edit, FileOutput, Building2
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useAuth } from '@/app/hooks/useAuth'
import { Button, Badge, Avatar } from '@/app/components/atoms'
import { Card } from '@/app/components/molecules'
import { getContractById, getDepositsForUser, getUserById } from '@/app/lib/mock-data'
import { formatCurrency, formatDate } from '@/app/lib/utils'
import { INVESTMENT_PROFILES } from '@/app/lib/constants'
import { EmptyState } from '@/app/components/states'

const statusMap: Record<string, { label: string; variant: 'success' | 'warning' | 'error' | 'info' | 'default' }> = {
  active: { label: 'Attivo', variant: 'success' },
  pending: { label: 'In Attesa', variant: 'warning' },
  draft: { label: 'Bozza', variant: 'default' },
  completed: { label: 'Completato', variant: 'info' },
  disputed: { label: 'In Disputa', variant: 'error' },
}

const propertyTypeMap: Record<string, string> = {
  apartment: 'Appartamento',
  house: 'Casa',
  commercial: 'Commerciale',
}

export default function ContractDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const contractId = params.id as string

  const contract = useMemo(() => getContractById(contractId), [contractId])
  const deposits = useMemo(() => getDepositsForUser(user?.id ?? 'usr_tenant_001'), [user])
  const deposit = useMemo(() => deposits.find((d) => d.contractId === contractId), [deposits, contractId])

  if (!contract) {
    return (
      <EmptyState
        title="Contratto non trovato"
        description="Il contratto richiesto non esiste o non hai i permessi per visualizzarlo."
        action={{ label: 'Torna ai Contratti', onClick: () => router.push('/inquilino/contratti') }}
      />
    )
  }

  const status = statusMap[contract.status] ?? statusMap.draft
  const landlord = getUserById(contract.landlordId)
  const tenant = getUserById(contract.tenantId)
  const agency = contract.agencyId ? getUserById(contract.agencyId) : null
  const profileConfig = deposit ? INVESTMENT_PROFILES[deposit.investmentProfile] : null

  const chartData = deposit
    ? deposit.returns.map((r) => ({ date: formatDate(r.date), saldo: r.balance }))
    : []

  const currentBalance = deposit && deposit.returns.length > 0
    ? deposit.returns[deposit.returns.length - 1].balance
    : contract.deposit

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" icon={<ArrowLeft className="h-4 w-4" />} onClick={() => router.push('/inquilino/contratti')}>
          Contratti
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">{contract.property.address}</h1>
          <p className="text-sm text-text-secondary flex items-center gap-1 mt-1">
            <MapPin className="h-3.5 w-3.5" />
            {contract.property.city}
          </p>
        </div>
        <Badge variant={status.variant}>{status.label}</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Property Info */}
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            Dettagli Immobile
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-text-secondary">Tipo</p>
              <p className="text-sm font-medium text-text-primary">{propertyTypeMap[contract.property.type]}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary">Canone Mensile</p>
              <p className="text-sm font-medium text-text-primary">{formatCurrency(contract.rent)}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary">Deposito</p>
              <p className="text-sm font-medium text-primary">{formatCurrency(contract.deposit)}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary">Saldo Attuale</p>
              <p className="text-sm font-medium text-accent">{formatCurrency(currentBalance)}</p>
            </div>
          </div>
        </Card>

        {/* Timeline */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Date
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-text-secondary">Inizio</span>
              <span className="text-sm text-text-primary">{formatDate(contract.startDate)}</span>
            </div>
            {contract.signedAt && (
              <div className="flex justify-between items-center">
                <span className="text-xs text-text-secondary">Firmato</span>
                <span className="text-sm text-text-primary">{formatDate(contract.signedAt)}</span>
              </div>
            )}
            <div className="flex justify-between items-center">
              <span className="text-xs text-text-secondary">Scadenza</span>
              <span className="text-sm text-text-primary">{formatDate(contract.endDate)}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Parties */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
          <UsersIcon className="h-5 w-5 text-primary" />
          Parti Coinvolte
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {tenant && (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
              <Avatar name={tenant.profile.firstName + ' ' + tenant.profile.lastName} size="md" />
              <div>
                <p className="text-sm font-medium text-text-primary">{tenant.profile.firstName} {tenant.profile.lastName}</p>
                <p className="text-xs text-text-secondary">Inquilino</p>
              </div>
            </div>
          )}
          {landlord && (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
              <Avatar name={landlord.profile.firstName + ' ' + landlord.profile.lastName} size="md" />
              <div>
                <p className="text-sm font-medium text-text-primary">{landlord.profile.firstName} {landlord.profile.lastName}</p>
                <p className="text-xs text-text-secondary">Locatore</p>
              </div>
            </div>
          )}
          {agency && (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
              <Avatar name={agency.profile.firstName + ' ' + agency.profile.lastName} size="md" />
              <div>
                <p className="text-sm font-medium text-text-primary">{agency.profile.firstName} {agency.profile.lastName}</p>
                <p className="text-xs text-text-secondary">Agenzia</p>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Deposit Info + Chart */}
      {deposit && profileConfig && (
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-accent" />
            Deposito e Rendimento
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div>
              <p className="text-xs text-text-secondary">Importo Iniziale</p>
              <p className="text-sm font-medium text-text-primary">{formatCurrency(deposit.amount)}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary">Profilo</p>
              <p className="text-sm font-medium text-primary">{profileConfig.name}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary">Stato</p>
              <Badge variant={deposit.status === 'active' ? 'success' : 'default'}>{deposit.status === 'active' ? 'Attivo' : 'Rilasciato'}</Badge>
            </div>
            <div>
              <p className="text-xs text-text-secondary">Saldo Attuale</p>
              <p className="text-sm font-bold text-accent">{formatCurrency(currentBalance)}</p>
            </div>
          </div>

          {chartData.length > 0 && (
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorDeposit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#76FF03" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#76FF03" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="#B0B0C0" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#B0B0C0" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v: number) => formatCurrency(v)} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#252542', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '13px' }}
                    formatter={(value: number | undefined) => [value != null ? formatCurrency(value) : '-', 'Saldo']}
                  />
                  <Area type="monotone" dataKey="saldo" stroke="#76FF03" strokeWidth={2} fill="url(#colorDeposit)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="outline" icon={<Edit className="h-4 w-4" />}>
          Modifica
        </Button>
        <Button variant="primary" icon={<FileOutput className="h-4 w-4" />}>
          Richiedi Rilascio
        </Button>
      </div>
    </div>
  )
}
