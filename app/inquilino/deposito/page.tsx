'use client'

import { useState, useMemo } from 'react'
import { Wallet, TrendingUp, Shield, BarChart3, Zap, Rocket, Calendar } from 'lucide-react'
import { useAuth } from '@/app/hooks/useAuth'
import { Button, Badge } from '@/app/components/atoms'
import { Card, StatCard } from '@/app/components/molecules'
import { Simulator } from '@/app/components/organisms'
import { getDepositsForUser } from '@/app/lib/mock-data'
import { formatCurrency, formatDate } from '@/app/lib/utils'
import { INVESTMENT_PROFILES } from '@/app/lib/constants'
import { cn } from '@/app/lib/utils'
import type { InvestmentProfile } from '@/app/lib/types'

const profileIcons: Record<InvestmentProfile, React.ReactNode> = {
  prudente: <Shield className="h-5 w-5" />,
  conservativo: <BarChart3 className="h-5 w-5" />,
  bilanciato: <TrendingUp className="h-5 w-5" />,
  moderato: <Zap className="h-5 w-5" />,
  dinamico: <Rocket className="h-5 w-5" />,
}

const riskColors = ['text-success', 'text-accent', 'text-warning', 'text-orange-400', 'text-error']

export default function DepositsPage() {
  const { user } = useAuth()
  const userId = user?.id ?? 'usr_tenant_001'
  const deposits = useMemo(() => getDepositsForUser(userId), [userId])
  const activeDeposits = deposits.filter((d) => d.status === 'active')

  const [selectedProfile, setSelectedProfile] = useState<InvestmentProfile>(
    activeDeposits[0]?.investmentProfile ?? 'bilanciato'
  )

  const totalAmount = activeDeposits.reduce((sum, d) => sum + d.amount, 0)
  const totalBalance = activeDeposits.reduce((sum, d) => {
    const last = d.returns[d.returns.length - 1]
    return sum + (last?.balance ?? d.amount)
  }, 0)
  const totalReturns = totalBalance - totalAmount

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Depositi e Investimenti</h1>
        <p className="text-sm text-text-secondary mt-1">Gestisci i tuoi depositi cauzionali e monitora i rendimenti</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Depositi Totali"
          value={formatCurrency(totalAmount)}
          icon={<Wallet className="h-5 w-5" />}
        />
        <StatCard
          title="Saldo Attuale"
          value={formatCurrency(totalBalance)}
          icon={<TrendingUp className="h-5 w-5" />}
        />
        <StatCard
          title="Interessi Totali"
          value={formatCurrency(totalReturns)}
          icon={<TrendingUp className="h-5 w-5" />}
          trend={{ value: Number(((totalReturns / totalAmount) * 100).toFixed(1)), label: 'rendimento totale' }}
        />
      </div>

      {/* Active Deposits */}
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Depositi Attivi</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {activeDeposits.map((deposit) => {
            const profile = INVESTMENT_PROFILES[deposit.investmentProfile]
            const lastReturn = deposit.returns[deposit.returns.length - 1]
            const balance = lastReturn?.balance ?? deposit.amount
            const returns = balance - deposit.amount

            return (
              <Card key={deposit.id} hover>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-text-secondary">Contratto {deposit.contractId}</p>
                    <p className="text-xl font-bold text-text-primary mt-1">{formatCurrency(balance)}</p>
                  </div>
                  <Badge variant={deposit.status === 'active' ? 'success' : 'default'}>
                    {deposit.status === 'active' ? 'Attivo' : 'Rilasciato'}
                  </Badge>
                </div>
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div>
                    <p className="text-xs text-text-secondary">Importo</p>
                    <p className="font-medium text-text-primary">{formatCurrency(deposit.amount)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary">Profilo</p>
                    <p className="font-medium text-primary">{profile.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary">Rendimento</p>
                    <p className="font-medium text-accent">+{formatCurrency(returns)}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Profile Selector */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Profilo di Investimento</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {(Object.keys(INVESTMENT_PROFILES) as InvestmentProfile[]).map((key, index) => {
            const profile = INVESTMENT_PROFILES[key]
            return (
              <button
                key={key}
                onClick={() => setSelectedProfile(key)}
                className={cn(
                  'flex flex-col items-center gap-2 p-4 rounded-xl border transition-all cursor-pointer',
                  selectedProfile === key
                    ? 'bg-primary/10 text-primary border-primary/30'
                    : 'bg-white/5 text-text-secondary border-white/10 hover:bg-white/10'
                )}
              >
                {profileIcons[key]}
                <span className="text-sm font-medium">{profile.name}</span>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        'w-1.5 h-1.5 rounded-full',
                        i < profile.risk ? riskColors[profile.risk - 1] + ' bg-current' : 'bg-white/20'
                      )}
                    />
                  ))}
                </div>
                <span className="text-xs opacity-60">{(profile.minReturn * 100).toFixed(0)}-{(profile.maxReturn * 100).toFixed(0)}%</span>
              </button>
            )
          })}
        </div>
        <div className="mt-4 p-4 rounded-xl bg-white/5">
          <p className="text-sm text-text-primary font-medium">{INVESTMENT_PROFILES[selectedProfile].name}</p>
          <p className="text-xs text-text-secondary mt-1">{INVESTMENT_PROFILES[selectedProfile].description}</p>
          <p className="text-xs text-text-secondary mt-1">Durata consigliata: {INVESTMENT_PROFILES[selectedProfile].duration}</p>
        </div>
        <div className="mt-4">
          <Button variant="primary">Cambia Profilo</Button>
        </div>
      </Card>

      {/* Simulator */}
      <Simulator
        initialAmount={activeDeposits[0]?.amount ?? 3000}
        initialProfile={selectedProfile}
      />

      {/* Returns History */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Storico Rendimenti</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Data</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Interessi</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Saldo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {activeDeposits[0]?.returns.slice().reverse().slice(0, 12).map((r, i) => (
                <tr key={i} className="hover:bg-white/5">
                  <td className="px-4 py-3 text-sm text-text-primary flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-text-secondary" />
                    {formatDate(r.date)}
                  </td>
                  <td className="px-4 py-3 text-sm text-accent font-medium">
                    {r.amount > 0 ? '+' + formatCurrency(r.amount) : formatCurrency(0)}
                  </td>
                  <td className="px-4 py-3 text-sm text-text-primary font-medium">{formatCurrency(r.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
