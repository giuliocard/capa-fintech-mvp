"use client"

import { useState, useMemo } from "react"
import { Shield, TrendingUp, Wallet } from "lucide-react"
import { useAuth } from "@/app/context/AuthContext"
import { Badge } from "@/app/components/atoms"
import { Card, StatCard } from "@/app/components/molecules"
import { getContracts, getDeposits, getUsers, getProperties } from "@/app/lib/mock-data"
import { formatCurrency, formatDate } from "@/app/lib/utils"
import { INVESTMENT_PROFILES } from "@/app/lib/constants"

type StatusFilter = "all" | "active" | "pending" | "released"

export default function LandlordGuarantees() {
  const { user } = useAuth()
  const landlordId = user?.id ?? "usr_landlord_001"

  const allContracts = getContracts()
  const allDeposits = getDeposits()
  const allUsers = getUsers()
  const allProperties = getProperties()

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all")

  // Get deposits linked to landlord contracts
  const myContractIds = allContracts.filter((c) => c.landlordId === landlordId).map((c) => c.id)
  const myDeposits = allDeposits.filter((d) => myContractIds.includes(d.contractId))

  const filteredDeposits = useMemo(() => {
    if (statusFilter === "all") return myDeposits
    return myDeposits.filter((d) => d.status === statusFilter)
  }, [myDeposits, statusFilter])

  const totalValue = myDeposits
    .filter((d) => d.status === "active")
    .reduce((sum, d) => {
      const balance = d.returns.length > 0 ? d.returns[d.returns.length - 1].balance : d.amount
      return sum + balance
    }, 0)

  const totalDeposited = myDeposits.reduce((sum, d) => sum + d.amount, 0)
  const totalReturns = totalValue - myDeposits.filter((d) => d.status === "active").reduce((s, d) => s + d.amount, 0)

  const getContractForDeposit = (contractId: string) => allContracts.find((c) => c.id === contractId)
  const getTenantName = (tenantId: string) => {
    const u = allUsers.find((u) => u.id === tenantId)
    return u ? `${u.profile.firstName} ${u.profile.lastName}` : "-"
  }

  const filters: { key: StatusFilter; label: string }[] = [
    { key: "all", label: "Tutte" },
    { key: "active", label: "Attive" },
    { key: "pending", label: "In Attesa" },
    { key: "released", label: "Rilasciate" },
  ]

  return (
    <div className="min-h-screen bg-bg-darker p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white font-display">Garanzie Attive</h1>
        <p className="text-text-secondary mt-1">Panoramica dei depositi cauzionali dei tuoi immobili</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard
          title="Valore Totale"
          value={formatCurrency(totalValue)}
          icon={<Wallet className="h-5 w-5" />}
        />
        <StatCard
          title="Depositi Totali"
          value={myDeposits.length}
          icon={<Shield className="h-5 w-5" />}
          subtitle={`${myDeposits.filter((d) => d.status === "active").length} attivi`}
        />
        <StatCard
          title="Rendimenti Generati"
          value={formatCurrency(totalReturns)}
          icon={<TrendingUp className="h-5 w-5" />}
          trend={{ value: 2.1, label: "questo mese" }}
        />
      </div>

      {/* Status filter */}
      <div className="flex gap-2 mb-6">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setStatusFilter(f.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              statusFilter === f.key
                ? "bg-primary text-white"
                : "bg-white/5 text-text-secondary hover:bg-white/10 hover:text-white"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Deposits list */}
      {filteredDeposits.length === 0 ? (
        <div className="surface-card p-12 text-center">
          <Shield className="h-12 w-12 text-text-secondary mx-auto mb-4" />
          <p className="text-white font-medium mb-1">Nessuna garanzia trovata</p>
          <p className="text-text-secondary text-sm">Non ci sono garanzie con questo filtro</p>
        </div>
      ) : (
        <Card padding="sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Immobile</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Inquilino</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Deposito</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Profilo</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Saldo Attuale</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Stato</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredDeposits.map((deposit) => {
                  const contract = getContractForDeposit(deposit.contractId)
                  const currentBalance = deposit.returns.length > 0
                    ? deposit.returns[deposit.returns.length - 1].balance
                    : deposit.amount
                  const profile = INVESTMENT_PROFILES[deposit.investmentProfile]
                  return (
                    <tr key={deposit.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3 text-sm text-white">
                        {contract ? (
                          <>
                            <div>{contract.property.address}</div>
                            <div className="text-xs text-text-secondary">{contract.property.city}</div>
                          </>
                        ) : "-"}
                      </td>
                      <td className="px-4 py-3 text-sm text-white">{getTenantName(deposit.tenantId)}</td>
                      <td className="px-4 py-3 text-sm text-white font-medium">{formatCurrency(deposit.amount)}</td>
                      <td className="px-4 py-3 text-sm">
                        <Badge variant="primary">{profile.name}</Badge>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span className="text-white font-medium">{formatCurrency(currentBalance)}</span>
                        {currentBalance > deposit.amount && (
                          <span className="text-accent text-xs ml-1">
                            (+{formatCurrency(currentBalance - deposit.amount)})
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <Badge variant={deposit.status === "active" ? "success" : deposit.status === "pending" ? "warning" : "info"}>
                          {deposit.status === "active" ? "Attivo" : deposit.status === "pending" ? "In Attesa" : "Rilasciato"}
                        </Badge>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Total footer */}
          <div className="border-t border-white/10 px-4 py-4 flex justify-between items-center">
            <span className="text-sm text-text-secondary font-medium">Totale Garanzie</span>
            <span className="text-lg font-bold gradient-text">{formatCurrency(totalValue)}</span>
          </div>
        </Card>
      )}
    </div>
  )
}
