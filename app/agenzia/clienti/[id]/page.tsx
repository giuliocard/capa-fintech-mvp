"use client"

import { useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, User, Mail, Phone, Shield, CheckCircle, Building2 } from "lucide-react"
import { Button, Badge, Avatar } from "@/app/components/atoms"
import { Card } from "@/app/components/molecules"
import { ContractTable } from "@/app/components/organisms"
import { getUsers, getContracts, getDeposits, getProperties } from "@/app/lib/mock-data"
import { formatCurrency } from "@/app/lib/utils"

export default function ClientDetail() {
  const params = useParams()
  const router = useRouter()
  const clientId = params.id as string

  const allUsers = getUsers()
  const allContracts = getContracts()
  const allDeposits = getDeposits()
  const allProperties = getProperties()

  const client = allUsers.find((u) => u.id === clientId)

  const clientContracts = useMemo(() => {
    if (!client) return []
    if (client.role === "locatore") {
      return allContracts.filter((c) => c.landlordId === client.id)
    }
    return allContracts.filter((c) => c.tenantId === client.id)
  }, [client, allContracts])

  const clientDeposits = useMemo(() => {
    if (!client || client.role !== "inquilino") return []
    return allDeposits.filter((d) => d.tenantId === client.id)
  }, [client, allDeposits])

  const clientProperties = useMemo(() => {
    if (!client || client.role !== "locatore") return []
    const addresses = allContracts
      .filter((c) => c.landlordId === client.id)
      .map((c) => c.property.address)
    return allProperties.filter((p) => addresses.includes(p.address))
  }, [client, allContracts, allProperties])

  if (!client) {
    return (
      <div className="min-h-screen bg-bg-darker p-6 lg:p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-lg font-semibold mb-2">Cliente non trovato</p>
          <Button variant="ghost" onClick={() => router.back()}>
            Torna indietro
          </Button>
        </div>
      </div>
    )
  }

  const fullName = `${client.profile.firstName} ${client.profile.lastName}`
  const roleLabels = { inquilino: "Inquilino", locatore: "Locatore", agenzia: "Agenzia" }
  const roleBadgeVariant = { inquilino: "info" as const, locatore: "primary" as const, agenzia: "accent" as const }

  return (
    <div className="min-h-screen bg-bg-darker p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Indietro
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile card */}
        <div>
          <Card>
            <div className="flex flex-col items-center text-center mb-6">
              <Avatar name={fullName} size="lg" className="mb-4" />
              <h2 className="text-xl font-bold text-white font-display">{fullName}</h2>
              <Badge variant={roleBadgeVariant[client.role]} className="mt-2">
                {roleLabels[client.role]}
              </Badge>
              {client.profile.verified && (
                <div className="flex items-center gap-1 mt-2 text-accent text-xs">
                  <CheckCircle className="h-3 w-3" />
                  Verificato
                </div>
              )}
            </div>

            <div className="space-y-4 border-t border-white/10 pt-4">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-text-secondary shrink-0" />
                <span className="text-sm text-white truncate">{client.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-text-secondary shrink-0" />
                <span className="text-sm text-white">{client.profile.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-4 w-4 text-text-secondary shrink-0" />
                <span className="text-sm text-text-secondary">CF: {client.profile.fiscalCode}</span>
              </div>
            </div>

            {/* Contact actions */}
            <div className="mt-6 space-y-3">
              <Button fullWidth variant="primary" icon={<Mail className="h-4 w-4" />}>
                Invia Email
              </Button>
              <Button fullWidth variant="outline" icon={<Phone className="h-4 w-4" />}>
                Chiama
              </Button>
            </div>
          </Card>
        </div>

        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contracts */}
          <div>
            <h2 className="text-lg font-semibold text-white font-display mb-4">Contratti</h2>
            <ContractTable contracts={clientContracts} />
          </div>

          {/* Deposits (for tenants) */}
          {client.role === "inquilino" && clientDeposits.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-white font-display mb-4">Depositi</h2>
              <Card padding="sm">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Contratto</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Importo</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Profilo</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Stato</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {clientDeposits.map((dep) => {
                        const contract = allContracts.find((c) => c.id === dep.contractId)
                        return (
                          <tr key={dep.id}>
                            <td className="px-4 py-3 text-sm text-white">
                              {contract ? contract.property.address : dep.contractId}
                            </td>
                            <td className="px-4 py-3 text-sm text-white font-medium">{formatCurrency(dep.amount)}</td>
                            <td className="px-4 py-3"><Badge variant="primary">{dep.investmentProfile}</Badge></td>
                            <td className="px-4 py-3">
                              <Badge variant={dep.status === "active" ? "success" : "warning"}>
                                {dep.status === "active" ? "Attivo" : "In Attesa"}
                              </Badge>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}

          {/* Properties (for landlords) */}
          {client.role === "locatore" && clientProperties.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-white font-display mb-4">Immobili</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {clientProperties.map((property) => (
                  <Card key={property.id}>
                    <div className="flex items-center gap-3 mb-3">
                      <Building2 className="h-4 w-4 text-primary" />
                      <h3 className="text-white font-semibold text-sm">{property.address}</h3>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-text-secondary">{property.city}</span>
                      <Badge variant={property.status === "rented" ? "accent" : property.status === "available" ? "success" : "warning"}>
                        {property.status === "rented" ? "Affittato" : property.status === "available" ? "Disponibile" : "Manutenzione"}
                      </Badge>
                    </div>
                    <p className="text-white font-semibold mt-2">{formatCurrency(property.monthlyRent)}/mese</p>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
