"use client"

import { useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, MapPin, Building2, Home, Store, Calendar, User, Shield, AlertTriangle } from "lucide-react"
import { Button, Badge } from "@/app/components/atoms"
import { Card, StatCard } from "@/app/components/molecules"
import { getProperties, getContracts, getDeposits, getUsers } from "@/app/lib/mock-data"
import { formatCurrency, formatDate } from "@/app/lib/utils"
import { INVESTMENT_PROFILES } from "@/app/lib/constants"

const typeLabels = { apartment: "Appartamento", house: "Casa", commercial: "Commerciale" }
const typeIcons = {
  apartment: <Building2 className="h-5 w-5" />,
  house: <Home className="h-5 w-5" />,
  commercial: <Store className="h-5 w-5" />,
}

export default function PropertyDetail() {
  const params = useParams()
  const router = useRouter()
  const propertyId = params.id as string

  const allProperties = getProperties()
  const allContracts = getContracts()
  const allDeposits = getDeposits()
  const allUsers = getUsers()

  const property = allProperties.find((p) => p.id === propertyId)

  const contract = useMemo(() => {
    if (!property) return null
    return allContracts.find(
      (c) => c.property.address === property.address && (c.status === "active" || c.status === "pending"),
    )
  }, [property, allContracts])

  const deposit = useMemo(() => {
    if (!contract) return null
    return allDeposits.find((d) => d.contractId === contract.id)
  }, [contract, allDeposits])

  const tenant = useMemo(() => {
    if (!contract) return null
    return allUsers.find((u) => u.id === contract.tenantId)
  }, [contract, allUsers])

  if (!property) {
    return (
      <div className="min-h-screen bg-bg-darker p-6 lg:p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-lg font-semibold mb-2">Immobile non trovato</p>
          <Button variant="ghost" onClick={() => router.back()}>
            Torna indietro
          </Button>
        </div>
      </div>
    )
  }

  const currentBalance = deposit?.returns.length
    ? deposit.returns[deposit.returns.length - 1].balance
    : deposit?.amount ?? 0

  const profileConfig = deposit ? INVESTMENT_PROFILES[deposit.investmentProfile] : null

  // Mock rent history
  const rentHistory = [
    { month: "Febbraio 2026", amount: property.monthlyRent, status: "Pagato" },
    { month: "Gennaio 2026", amount: property.monthlyRent, status: "Pagato" },
    { month: "Dicembre 2025", amount: property.monthlyRent, status: "Pagato" },
    { month: "Novembre 2025", amount: property.monthlyRent, status: "Pagato" },
    { month: "Ottobre 2025", amount: property.monthlyRent, status: "Pagato" },
    { month: "Settembre 2025", amount: property.monthlyRent, status: "Pagato" },
  ]

  return (
    <div className="min-h-screen bg-bg-darker p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Indietro
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-primary/10 p-4 text-primary">
            {typeIcons[property.type]}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white font-display">{property.address}</h1>
            <div className="flex items-center gap-2 text-text-secondary mt-1">
              <MapPin className="h-4 w-4" />
              <span>{property.city}</span>
              <Badge variant="outline">{typeLabels[property.type]}</Badge>
              <span>{property.sqm} mq - {property.rooms} locali - Piano {property.floor}</span>
            </div>
          </div>
        </div>
        <Button variant="outline" icon={<AlertTriangle className="h-4 w-4" />}>
          Apri Claim
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contract info */}
          {contract && tenant && (
            <Card>
              <h2 className="text-lg font-semibold text-white font-display mb-4">Informazioni Contratto</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-text-secondary">Inquilino</p>
                  <div className="flex items-center gap-2 mt-1">
                    <User className="h-4 w-4 text-primary" />
                    <p className="text-white">{tenant.profile.firstName} {tenant.profile.lastName}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Canone Mensile</p>
                  <p className="text-white font-semibold mt-1">{formatCurrency(contract.rent)}</p>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Deposito Cauzionale</p>
                  <p className="text-white font-semibold mt-1">{formatCurrency(contract.deposit)}</p>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Stato Contratto</p>
                  <Badge variant={contract.status === "active" ? "success" : "warning"} className="mt-1">
                    {contract.status === "active" ? "Attivo" : "In Attesa"}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Data Inizio</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Calendar className="h-3 w-3 text-text-secondary" />
                    <p className="text-white text-sm">{formatDate(contract.startDate)}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Data Fine</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Calendar className="h-3 w-3 text-text-secondary" />
                    <p className="text-white text-sm">{formatDate(contract.endDate)}</p>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Rent History */}
          <Card>
            <h2 className="text-lg font-semibold text-white font-display mb-4">Storico Canoni</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-4 py-2 text-left text-xs font-medium text-text-secondary uppercase">Mese</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-text-secondary uppercase">Importo</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-text-secondary uppercase">Stato</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {rentHistory.map((r, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3 text-sm text-white">{r.month}</td>
                      <td className="px-4 py-3 text-sm text-white font-medium">{formatCurrency(r.amount)}</td>
                      <td className="px-4 py-3">
                        <Badge variant="success">{r.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Right column - deposit info */}
        <div className="space-y-6">
          {deposit && profileConfig && (
            <Card>
              <h2 className="text-lg font-semibold text-white font-display mb-4">
                <Shield className="h-5 w-5 inline mr-2 text-primary" />
                Stato Deposito
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-text-secondary">Profilo Investimento</p>
                  <Badge variant="primary" className="mt-1">{profileConfig.name}</Badge>
                  <p className="text-xs text-text-secondary mt-1">{profileConfig.description}</p>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Importo Iniziale</p>
                  <p className="text-white font-semibold">{formatCurrency(deposit.amount)}</p>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Saldo Attuale</p>
                  <p className="text-2xl font-bold gradient-text">{formatCurrency(currentBalance)}</p>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Rendimento</p>
                  <p className="text-accent font-semibold">
                    +{formatCurrency(currentBalance - deposit.amount)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Stato</p>
                  <Badge variant={deposit.status === "active" ? "success" : "warning"} className="mt-1">
                    {deposit.status === "active" ? "Attivo" : deposit.status === "pending" ? "In Attesa" : deposit.status}
                  </Badge>
                </div>
              </div>
            </Card>
          )}

          {!deposit && (
            <Card>
              <div className="text-center py-4">
                <Shield className="h-8 w-8 text-text-secondary mx-auto mb-2" />
                <p className="text-text-secondary text-sm">Nessun deposito associato</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
