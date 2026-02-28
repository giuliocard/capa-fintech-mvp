"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Plus, Building2, MapPin, Home, Store } from "lucide-react"
import { useAuth } from "@/app/context/AuthContext"
import { Button, Badge, Input, Select } from "@/app/components/atoms"
import { Card, SearchBar, Modal } from "@/app/components/molecules"
import { getProperties, getContracts, getDeposits, getUsers } from "@/app/lib/mock-data"
import { formatCurrency } from "@/app/lib/utils"
import type { Property } from "@/app/lib/mock-data"

const propertyTypeLabels: Record<Property["type"], string> = {
  apartment: "Appartamento",
  house: "Casa",
  commercial: "Commerciale",
}

const propertyTypeBadgeVariant: Record<Property["type"], "primary" | "info" | "warning"> = {
  apartment: "primary",
  house: "info",
  commercial: "warning",
}

const statusLabels: Record<Property["status"], string> = {
  available: "Disponibile",
  rented: "Affittato",
  maintenance: "Manutenzione",
}

const statusBadgeVariant: Record<Property["status"], "success" | "accent" | "warning"> = {
  available: "success",
  rented: "accent",
  maintenance: "warning",
}

export default function LandlordProperties() {
  const router = useRouter()
  const { user } = useAuth()
  const landlordId = user?.id ?? "usr_landlord_001"

  const allProperties = getProperties()
  const allContracts = getContracts()
  const allDeposits = getDeposits()
  const allUsers = getUsers()

  const [search, setSearch] = useState("")
  const [showAddModal, setShowAddModal] = useState(false)
  const [newProperty, setNewProperty] = useState({
    address: "",
    city: "",
    type: "apartment" as Property["type"],
    rent: "",
  })

  const filteredProperties = useMemo(() => {
    if (!search) return allProperties
    const lower = search.toLowerCase()
    return allProperties.filter(
      (p) =>
        p.address.toLowerCase().includes(lower) ||
        p.city.toLowerCase().includes(lower) ||
        propertyTypeLabels[p.type].toLowerCase().includes(lower),
    )
  }, [allProperties, search])

  const getPropertyDetails = (property: Property) => {
    const contract = allContracts.find(
      (c) =>
        c.property.address === property.address &&
        c.landlordId === landlordId &&
        (c.status === "active" || c.status === "pending"),
    )
    const tenant = contract ? allUsers.find((u) => u.id === contract.tenantId) : null
    const deposit = contract ? allDeposits.find((d) => d.contractId === contract.id) : null
    return { contract, tenant, deposit }
  }

  const handleAddProperty = () => {
    setShowAddModal(false)
    setNewProperty({ address: "", city: "", type: "apartment", rent: "" })
  }

  return (
    <div className="min-h-screen bg-bg-darker p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white font-display">Gestione Immobili</h1>
          <p className="text-text-secondary mt-1">{allProperties.length} immobili nel tuo portfolio</p>
        </div>
        <Button icon={<Plus className="h-4 w-4" />} onClick={() => setShowAddModal(true)}>
          Aggiungi Immobile
        </Button>
      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Cerca per indirizzo, citta o tipo..."
        className="mb-6 max-w-md"
      />

      {filteredProperties.length === 0 ? (
        <div className="surface-card p-12 text-center">
          <Building2 className="h-12 w-12 text-text-secondary mx-auto mb-4" />
          <p className="text-white font-medium mb-1">Nessun immobile trovato</p>
          <p className="text-text-secondary text-sm">Prova a modificare i criteri di ricerca</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProperties.map((property) => {
            const { contract, tenant, deposit } = getPropertyDetails(property)
            return (
              <Card
                key={property.id}
                hover
                onClick={() => router.push(`/locatore/immobili/${property.id}`)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                      {property.type === "apartment" ? <Building2 className="h-4 w-4" /> : property.type === "house" ? <Home className="h-4 w-4" /> : <Store className="h-4 w-4" />}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{property.address}</h3>
                      <div className="flex items-center gap-1 text-text-secondary text-sm">
                        <MapPin className="h-3 w-3" />
                        {property.city}
                      </div>
                    </div>
                  </div>
                  <Badge variant={statusBadgeVariant[property.status]}>
                    {statusLabels[property.status]}
                  </Badge>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <Badge variant={propertyTypeBadgeVariant[property.type]}>
                    {propertyTypeLabels[property.type]}
                  </Badge>
                  <span className="text-xs text-text-secondary">{property.sqm} mq - {property.rooms} locali</span>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/10">
                  <div>
                    <p className="text-xs text-text-secondary">Canone Mensile</p>
                    <p className="text-white font-semibold">{formatCurrency(property.monthlyRent)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary">Deposito</p>
                    <p className="text-white font-semibold">
                      {deposit ? formatCurrency(deposit.amount) : "-"}
                    </p>
                  </div>
                </div>

                {tenant && (
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <p className="text-xs text-text-secondary">Inquilino</p>
                    <p className="text-white text-sm">
                      {tenant.profile.firstName} {tenant.profile.lastName}
                    </p>
                  </div>
                )}

                {contract && (
                  <div className="mt-2">
                    <Badge variant={contract.status === "active" ? "success" : "warning"}>
                      Contratto: {contract.status === "active" ? "Attivo" : "In Attesa"}
                    </Badge>
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      )}

      <Modal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Aggiungi Immobile"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Indirizzo"
            placeholder="Via Roma 10, Int. 5"
            value={newProperty.address}
            onChange={(e) => setNewProperty((prev) => ({ ...prev, address: e.target.value }))}
          />
          <Input
            label="Citta"
            placeholder="Milano"
            value={newProperty.city}
            onChange={(e) => setNewProperty((prev) => ({ ...prev, city: e.target.value }))}
          />
          <Select
            label="Tipologia"
            value={newProperty.type}
            onChange={(e) => setNewProperty((prev) => ({ ...prev, type: e.target.value as Property["type"] }))}
            options={[
              { value: "apartment", label: "Appartamento" },
              { value: "house", label: "Casa" },
              { value: "commercial", label: "Commerciale" },
            ]}
          />
          <Input
            label="Canone Mensile (EUR)"
            type="number"
            placeholder="1200"
            value={newProperty.rent}
            onChange={(e) => setNewProperty((prev) => ({ ...prev, rent: e.target.value }))}
          />
          <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
            <Button variant="ghost" onClick={() => setShowAddModal(false)}>
              Annulla
            </Button>
            <Button onClick={handleAddProperty}>
              Aggiungi
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
