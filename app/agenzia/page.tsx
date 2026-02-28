"use client"

import { useMemo } from "react"
import { useRouter } from "next/navigation"
import { Users, FileText, Wallet, TrendingUp, Plus, ArrowRight } from "lucide-react"
import { useAuth } from "@/app/context/AuthContext"
import { Button, Badge } from "@/app/components/atoms"
import { StatCard, Card } from "@/app/components/molecules"
import { ContractTable } from "@/app/components/organisms"
import { getContracts, getDeposits, getUsers } from "@/app/lib/mock-data"
import { formatCurrency } from "@/app/lib/utils"

export default function AgencyDashboard() {
  const router = useRouter()
  const { user } = useAuth()

  const allContracts = getContracts()
  const allDeposits = getDeposits()
  const allUsers = getUsers()

  const agencyId = user?.id ?? "usr_agency_001"

  // Contracts managed by this agency
  const managedContracts = useMemo(
    () => allContracts.filter((c) => c.agencyId === agencyId),
    [allContracts, agencyId],
  )
  const activeContracts = managedContracts.filter((c) => c.status === "active" || c.status === "pending")

  // Unique clients (landlords + tenants in managed contracts)
  const clientIds = useMemo(() => {
    const ids = new Set<string>()
    managedContracts.forEach((c) => {
      ids.add(c.landlordId)
      ids.add(c.tenantId)
    })
    return ids
  }, [managedContracts])

  const landlordCount = useMemo(() => {
    const ids = new Set<string>()
    managedContracts.forEach((c) => ids.add(c.landlordId))
    return ids.size
  }, [managedContracts])

  const tenantCount = useMemo(() => {
    const ids = new Set<string>()
    managedContracts.forEach((c) => ids.add(c.tenantId))
    return ids.size
  }, [managedContracts])

  // Deposits for managed contracts
  const managedContractIds = managedContracts.map((c) => c.id)
  const managedDeposits = allDeposits.filter((d) => managedContractIds.includes(d.contractId))
  const totalDepositVolume = managedDeposits.reduce((sum, d) => sum + d.amount, 0)

  // Mock commission (2.5% of volume)
  const commissionRate = 0.025
  const totalCommissions = totalDepositVolume * commissionRate

  return (
    <div className="min-h-screen bg-bg-darker p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white font-display">Portfolio Overview</h1>
          <p className="text-text-secondary mt-1">Panoramica della gestione immobiliare</p>
        </div>
        <Button icon={<Plus className="h-4 w-4" />} onClick={() => router.push("/agenzia/contratti")}>
          Nuovo Contratto
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Clienti Totali"
          value={clientIds.size}
          icon={<Users className="h-5 w-5" />}
          subtitle={`${landlordCount} locatori, ${tenantCount} inquilini`}
        />
        <StatCard
          title="Contratti Gestiti"
          value={managedContracts.length}
          icon={<FileText className="h-5 w-5" />}
          subtitle={`${activeContracts.length} attivi`}
        />
        <StatCard
          title="Volume Depositi"
          value={formatCurrency(totalDepositVolume)}
          icon={<Wallet className="h-5 w-5" />}
        />
        <StatCard
          title="Commissioni Maturate"
          value={formatCurrency(totalCommissions)}
          icon={<TrendingUp className="h-5 w-5" />}
          subtitle={`${(commissionRate * 100).toFixed(1)}% del volume`}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active contracts table */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white font-display">Contratti Attivi</h2>
            <Button variant="ghost" size="sm" icon={<ArrowRight className="h-4 w-4" />}>
              Vedi tutti
            </Button>
          </div>
          <ContractTable contracts={activeContracts} />
        </div>

        {/* Client distribution */}
        <div>
          <h2 className="text-lg font-semibold text-white font-display mb-4">Distribuzione Clienti</h2>
          <Card>
            <div className="space-y-6">
              {/* Visual bars */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-text-secondary">Locatori</span>
                  <span className="text-sm font-medium text-white">{landlordCount}</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-3">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{ width: `${clientIds.size > 0 ? (landlordCount / clientIds.size) * 100 : 0}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-text-secondary">Inquilini</span>
                  <span className="text-sm font-medium text-white">{tenantCount}</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-3">
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-500"
                    style={{ width: `${clientIds.size > 0 ? (tenantCount / clientIds.size) * 100 : 0}%` }}
                  />
                </div>
              </div>

              {/* Summary */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Totale Clienti</span>
                  <span className="text-lg font-bold gradient-text">{clientIds.size}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Quick CTA */}
          <div className="mt-6">
            <Button
              fullWidth
              variant="primary"
              size="lg"
              icon={<Plus className="h-5 w-5" />}
              onClick={() => router.push("/agenzia/contratti")}
            >
              Nuovo Contratto
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
