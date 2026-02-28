"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Users, CheckCircle, Mail, Phone } from "lucide-react"
import { useAuth } from "@/app/context/AuthContext"
import { Badge, Avatar } from "@/app/components/atoms"
import { Card, SearchBar } from "@/app/components/molecules"
import { getContracts, getUsers } from "@/app/lib/mock-data"

type ClientFilter = "all" | "inquilino" | "locatore"

export default function AgencyClients() {
  const router = useRouter()
  const { user } = useAuth()
  const agencyId = user?.id ?? "usr_agency_001"

  const allContracts = getContracts()
  const allUsers = getUsers()

  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<ClientFilter>("all")

  // Get unique clients from agency-managed contracts
  const clientsMap = useMemo(() => {
    const map = new Map<string, { user: typeof allUsers[0]; contractCount: number }>()
    const agencyContracts = allContracts.filter((c) => c.agencyId === agencyId)

    agencyContracts.forEach((c) => {
      // Landlord
      const landlord = allUsers.find((u) => u.id === c.landlordId)
      if (landlord) {
        const existing = map.get(landlord.id)
        map.set(landlord.id, {
          user: landlord,
          contractCount: existing ? existing.contractCount + 1 : 1,
        })
      }
      // Tenant
      const tenant = allUsers.find((u) => u.id === c.tenantId)
      if (tenant) {
        const existing = map.get(tenant.id)
        map.set(tenant.id, {
          user: tenant,
          contractCount: existing ? existing.contractCount + 1 : 1,
        })
      }
    })

    return Array.from(map.values())
  }, [allContracts, allUsers, agencyId])

  const filteredClients = useMemo(() => {
    let result = clientsMap
    if (filter !== "all") {
      result = result.filter((c) => c.user.role === filter)
    }
    if (search) {
      const lower = search.toLowerCase()
      result = result.filter(
        (c) =>
          c.user.profile.firstName.toLowerCase().includes(lower) ||
          c.user.profile.lastName.toLowerCase().includes(lower) ||
          c.user.email.toLowerCase().includes(lower) ||
          c.user.profile.phone.includes(search),
      )
    }
    return result
  }, [clientsMap, filter, search])

  const filters: { key: ClientFilter; label: string }[] = [
    { key: "all", label: "Tutti" },
    { key: "inquilino", label: "Inquilini" },
    { key: "locatore", label: "Locatori" },
  ]

  const roleLabels = { inquilino: "Inquilino", locatore: "Locatore", agenzia: "Agenzia" }
  const roleBadgeVariant = { inquilino: "info" as const, locatore: "primary" as const, agenzia: "accent" as const }

  return (
    <div className="min-h-screen bg-bg-darker p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white font-display">Gestione Clienti</h1>
        <p className="text-text-secondary mt-1">{clientsMap.length} clienti nel tuo portafoglio</p>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Cerca per nome, email o telefono..."
          className="flex-1 max-w-md"
        />
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === f.key
                  ? "bg-primary text-white"
                  : "bg-white/5 text-text-secondary hover:bg-white/10 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Client list table */}
      {filteredClients.length === 0 ? (
        <div className="surface-card p-12 text-center">
          <Users className="h-12 w-12 text-text-secondary mx-auto mb-4" />
          <p className="text-white font-medium mb-1">Nessun cliente trovato</p>
          <p className="text-text-secondary text-sm">Prova a modificare i criteri di ricerca</p>
        </div>
      ) : (
        <Card padding="sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Cliente</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Ruolo</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Telefono</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Contratti</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">Verificato</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredClients.map(({ user: client, contractCount }) => (
                  <tr
                    key={client.id}
                    onClick={() => router.push(`/agenzia/clienti/${client.id}`)}
                    className="cursor-pointer hover:bg-white/5 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={`${client.profile.firstName} ${client.profile.lastName}`} size="sm" />
                        <span className="text-sm text-white font-medium">
                          {client.profile.firstName} {client.profile.lastName}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={roleBadgeVariant[client.role]}>
                        {roleLabels[client.role]}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm text-text-secondary">{client.email}</td>
                    <td className="px-4 py-3 text-sm text-text-secondary">{client.profile.phone}</td>
                    <td className="px-4 py-3 text-sm text-white font-medium">{contractCount}</td>
                    <td className="px-4 py-3">
                      {client.profile.verified ? (
                        <CheckCircle className="h-4 w-4 text-accent" />
                      ) : (
                        <span className="text-xs text-text-secondary">In attesa</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  )
}
