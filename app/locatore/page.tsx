'use client'

import { useState, useMemo } from 'react'
import { Building2, Shield, Wallet, AlertTriangle, Plus, FileWarning, Bell, ArrowRight } from 'lucide-react'
import { useAuth } from '@/app/context/AuthContext'
import { Button, Badge } from '@/app/components/atoms'
import { StatCard, Card } from '@/app/components/molecules'
import { ContractTable } from '@/app/components/organisms'
import { getContracts, getDeposits, getClaims, getNotifications, getProperties } from '@/app/lib/mock-data'
import { formatCurrency, formatDate } from '@/app/lib/utils'
import type { Contract } from '@/app/lib/types'

export default function LandlordDashboard() {
  const { user } = useAuth()
  const firstName = user?.profile.firstName ?? 'Locatore'

  const allContracts = getContracts()
  const allDeposits = getDeposits()
  const allClaims = getClaims()
  const allNotifications = getNotifications()
  const allProperties = getProperties()

  // Filter data for this landlord
  const landlordId = user?.id ?? 'usr_landlord_001'
  const myContracts = useMemo(() => allContracts.filter((c) => c.landlordId === landlordId), [allContracts, landlordId])
  const myActiveContracts = useMemo(() => myContracts.filter((c) => c.status === 'active' || c.status === 'pending'), [myContracts])
  const myClaims = useMemo(() => allClaims.filter((c) => c.landlordId === landlordId), [allClaims, landlordId])
  const openClaims = useMemo(() => myClaims.filter((c) => c.status === 'open' || c.status === 'mediation'), [myClaims])

  // Deposits linked to landlord's contracts
  const myContractIds = myContracts.map((c) => c.id)
  const myDeposits = useMemo(() => allDeposits.filter((d) => myContractIds.includes(d.contractId)), [allDeposits, myContractIds])
  const activeDeposits = useMemo(() => myDeposits.filter((d) => d.status === 'active'), [myDeposits])
  const totalDepositValue = useMemo(
    () => activeDeposits.reduce((sum, d) => {
      const latestBalance = d.returns.length > 0 ? d.returns[d.returns.length - 1].balance : d.amount
      return sum + latestBalance
    }, 0),
    [activeDeposits],
  )

  const recentNotifications = allNotifications.slice(0, 3)

  const notificationTypeIcon: Record<string, string> = {
    contract: 'text-info',
    payment: 'text-accent',
    claim: 'text-warning',
    system: 'text-text-secondary',
  }

  return (
    <div className="min-h-screen bg-bg-darker p-6 lg:p-8">
      {/* Welcome header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white font-display">
          Bentornato, <span className="gradient-text">{firstName}</span>
        </h1>
        <p className="text-text-secondary mt-1">Ecco un riepilogo del tuo portfolio immobiliare</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Immobili Gestiti"
          value={allProperties.length}
          icon={<Building2 className="h-5 w-5" />}
          subtitle={`${allProperties.filter((p) => p.status === 'rented').length} affittati`}
        />
        <StatCard
          title="Garanzie Attive"
          value={activeDeposits.length}
          icon={<Shield className="h-5 w-5" />}
          subtitle={`su ${myDeposits.length} totali`}
        />
        <StatCard
          title="Valore Totale Garanzie"
          value={formatCurrency(totalDepositValue)}
          icon={<Wallet className="h-5 w-5" />}
          trend={{ value: 2.3, label: 'questo mese' }}
        />
        <StatCard
          title="Claims Aperti"
          value={openClaims.length}
          icon={<AlertTriangle className="h-5 w-5" />}
          subtitle={openClaims.length > 0 ? 'Richiedono attenzione' : 'Nessun problema'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active contracts */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white font-display">Contratti Attivi</h2>
            <Button variant="ghost" size="sm" icon={<ArrowRight className="h-4 w-4" />}>
              Vedi tutti
            </Button>
          </div>
          <ContractTable contracts={myActiveContracts} />
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Recent Notifications */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white font-display">Notifiche Recenti</h2>
              <Bell className="h-4 w-4 text-text-secondary" />
            </div>
            <div className="space-y-3">
              {recentNotifications.map((notification) => (
                <Card key={notification.id} padding="sm" hover>
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${notification.read ? 'bg-white/20' : 'bg-primary'}`} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">{notification.title}</p>
                      <p className="text-xs text-text-secondary mt-0.5 line-clamp-2">{notification.message}</p>
                      <p className="text-xs text-text-secondary mt-1">{formatDate(notification.createdAt)}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h2 className="text-lg font-semibold text-white font-display mb-4">Azioni Rapide</h2>
            <div className="space-y-3">
              <Button fullWidth variant="primary" icon={<Plus className="h-4 w-4" />}>
                Aggiungi Immobile
              </Button>
              <Button fullWidth variant="outline" icon={<FileWarning className="h-4 w-4" />}>
                Apri Claim
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
