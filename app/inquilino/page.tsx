'use client'

import { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Wallet, TrendingUp, FileText, Percent, Plus, PiggyBank, AlertTriangle, Bell } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useAuth } from '@/app/hooks/useAuth'
import { Button } from '@/app/components/atoms'
import { StatCard, Card, NotificationItem } from '@/app/components/molecules'
import { ContractTable } from '@/app/components/organisms'
import { getContractsForUser, getDepositsForUser, getNotifications } from '@/app/lib/mock-data'
import { formatCurrency, formatDate } from '@/app/lib/utils'
import type { Contract } from '@/app/lib/types'

export default function TenantDashboard() {
  const { user } = useAuth()
  const router = useRouter()

  const userId = user?.id ?? 'usr_tenant_001'
  const firstName = user?.profile?.firstName ?? 'Utente'

  const contracts = useMemo(() => getContractsForUser(userId), [userId])
  const deposits = useMemo(() => getDepositsForUser(userId), [userId])
  const notifications = useMemo(() => getNotifications().slice(0, 3), [])

  const activeContracts = contracts.filter((c) => c.status === 'active')
  const activeDeposits = deposits.filter((d) => d.status === 'active')

  const totalDeposit = activeDeposits.reduce((sum, d) => sum + d.amount, 0)
  const totalReturns = activeDeposits.reduce((sum, d) => {
    const lastReturn = d.returns[d.returns.length - 1]
    return sum + (lastReturn ? lastReturn.balance - d.amount : 0)
  }, 0)

  const avgMonthlyReturn = activeDeposits.length > 0
    ? totalReturns / activeDeposits.reduce((sum, d) => sum + d.returns.length, 0) || 0
    : 0

  const monthlyPercentage = totalDeposit > 0 ? ((avgMonthlyReturn / totalDeposit) * 100) : 0

  const chartData = useMemo(() => {
    if (activeDeposits.length === 0) return []
    const mainDeposit = activeDeposits[0]
    return mainDeposit.returns.map((r) => ({
      date: formatDate(r.date),
      saldo: r.balance,
    }))
  }, [activeDeposits])

  const handleContractClick = (contract: Contract) => {
    router.push('/inquilino/contratti/' + contract.id)
  }

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">
          Ciao, {firstName} <span role="img" aria-label="wave">&#x1F44B;</span>
        </h1>
        <p className="text-sm text-text-secondary mt-1">Ecco lo stato delle tue locazioni.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Patrimonio Gestito"
          value={formatCurrency(totalDeposit)}
          icon={<Wallet className="h-5 w-5" />}
        />
        <StatCard
          title="Interessi Maturati"
          value={formatCurrency(totalReturns)}
          icon={<TrendingUp className="h-5 w-5" />}
          trend={{ value: 12.3, label: 'vs mese scorso' }}
        />
        <StatCard
          title="Contratti Attivi"
          value={String(activeContracts.length)}
          icon={<FileText className="h-5 w-5" />}
        />
        <StatCard
          title="Rendimento Mensile"
          value={monthlyPercentage.toFixed(2) + '%'}
          icon={<Percent className="h-5 w-5" />}
        />
      </div>

      {/* Portfolio Chart + Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Andamento Depositi</h3>
          {chartData.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorSaldo" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E040FB" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#E040FB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="#B0B0C0" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#B0B0C0" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v: number) => formatCurrency(v)} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#252542', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '13px' }}
                    formatter={(value: number | undefined) => [value != null ? formatCurrency(value) : '-', 'Saldo']}
                  />
                  <Area type="monotone" dataKey="saldo" stroke="#E040FB" strokeWidth={2} fill="url(#colorSaldo)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-sm text-text-secondary py-8 text-center">Nessun dato disponibile</p>
          )}
        </Card>

        {/* Notifications */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Notifiche</h3>
            <Bell className="h-4 w-4 text-text-secondary" />
          </div>
          <div className="space-y-1">
            {notifications.map((n) => (
              <NotificationItem key={n.id} notification={n} />
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Contracts */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Contratti Recenti</h3>
          <Button variant="ghost" size="sm" onClick={() => router.push('/inquilino/contratti')}>
            Vedi tutti
          </Button>
        </div>
        <ContractTable contracts={contracts.slice(0, 5)} onRowClick={handleContractClick} />
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Azioni Rapide</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Button variant="outline" size="lg" icon={<Plus className="h-4 w-4" />} className="justify-start" onClick={() => router.push('/inquilino/contratti')}>
            Nuovo Contratto
          </Button>
          <Button variant="outline" size="lg" icon={<PiggyBank className="h-4 w-4" />} className="justify-start" onClick={() => router.push('/inquilino/deposito')}>
            Gestisci Investimento
          </Button>
          <Button variant="outline" size="lg" icon={<AlertTriangle className="h-4 w-4" />} className="justify-start" onClick={() => router.push('/inquilino/claims')}>
            Apri Claim
          </Button>
        </div>
      </div>
    </div>
  )
}
