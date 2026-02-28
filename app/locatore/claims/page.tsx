"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Plus, AlertTriangle, FileText, Scale } from "lucide-react"
import { useAuth } from "@/app/context/AuthContext"
import { Button, Badge, Input, Select } from "@/app/components/atoms"
import { Card, Modal } from "@/app/components/molecules"
import { getClaims, getContracts, getUsers, getProperties } from "@/app/lib/mock-data"
import { formatCurrency, formatDate } from "@/app/lib/utils"
import type { Claim } from "@/app/lib/types"

type ClaimTab = "all" | "open" | "mediation" | "resolved"

const statusConfig: Record<Claim["status"], { label: string; variant: "warning" | "info" | "success" | "primary" }> = {
  open: { label: "Aperto", variant: "warning" },
  responded: { label: "Risposta", variant: "info" },
  mediation: { label: "In Mediazione", variant: "primary" },
  resolved: { label: "Risolto", variant: "success" },
}

export default function LandlordClaims() {
  const router = useRouter()
  const { user } = useAuth()
  const landlordId = user?.id ?? "usr_landlord_001"

  const allClaims = getClaims()
  const allContracts = getContracts()
  const allUsers = getUsers()
  const allProperties = getProperties()

  const [activeTab, setActiveTab] = useState<ClaimTab>("all")
  const [showNewClaimModal, setShowNewClaimModal] = useState(false)
  const [newClaim, setNewClaim] = useState({
    propertyId: "",
    amount: "",
    description: "",
  })

  const myClaims = useMemo(() => allClaims.filter((c) => c.landlordId === landlordId), [allClaims, landlordId])

  const filteredClaims = useMemo(() => {
    if (activeTab === "all") return myClaims
    if (activeTab === "mediation") return myClaims.filter((c) => c.status === "mediation")
    if (activeTab === "resolved") return myClaims.filter((c) => c.status === "resolved")
    return myClaims.filter((c) => c.status === "open" || c.status === "responded")
  }, [myClaims, activeTab])

  const getContractInfo = (contractId: string) => allContracts.find((c) => c.id === contractId)
  const getTenantName = (tenantId: string) => {
    const u = allUsers.find((u) => u.id === tenantId)
    return u ? `${u.profile.firstName} ${u.profile.lastName}` : "-"
  }

  const tabs: { key: ClaimTab; label: string; count: number }[] = [
    { key: "all", label: "Tutti", count: myClaims.length },
    { key: "open", label: "Aperti", count: myClaims.filter((c) => c.status === "open" || c.status === "responded").length },
    { key: "mediation", label: "In Mediazione", count: myClaims.filter((c) => c.status === "mediation").length },
    { key: "resolved", label: "Risolti", count: myClaims.filter((c) => c.status === "resolved").length },
  ]

  const myContracts = allContracts.filter((c) => c.landlordId === landlordId)

  const handleNewClaim = () => {
    setShowNewClaimModal(false)
    setNewClaim({ propertyId: "", amount: "", description: "" })
  }

  return (
    <div className="min-h-screen bg-bg-darker p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white font-display">I Miei Claims</h1>
          <p className="text-text-secondary mt-1">Gestisci le contestazioni sui depositi cauzionali</p>
        </div>
        <Button icon={<Plus className="h-4 w-4" />} onClick={() => setShowNewClaimModal(true)}>
          Nuovo Claim
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${
              activeTab === tab.key
                ? "bg-primary text-white"
                : "bg-white/5 text-text-secondary hover:bg-white/10 hover:text-white"
            }`}
          >
            {tab.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${
              activeTab === tab.key ? "bg-white/20" : "bg-white/10"
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Claims list */}
      {filteredClaims.length === 0 ? (
        <div className="surface-card p-12 text-center">
          <Scale className="h-12 w-12 text-text-secondary mx-auto mb-4" />
          <p className="text-white font-medium mb-1">Nessun claim trovato</p>
          <p className="text-text-secondary text-sm">Non ci sono contestazioni con questo filtro</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredClaims.map((claim) => {
            const contract = getContractInfo(claim.contractId)
            const status = statusConfig[claim.status]
            return (
              <Card
                key={claim.id}
                hover
                onClick={() => router.push(`/locatore/claims/${claim.id}`)}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle className="h-4 w-4 text-warning shrink-0" />
                      <h3 className="text-white font-semibold truncate">
                        {contract ? contract.property.address : "Immobile"}
                      </h3>
                      <Badge variant={status.variant}>{status.label}</Badge>
                    </div>
                    <p className="text-text-secondary text-sm mb-2">
                      Inquilino: {getTenantName(claim.tenantId)}
                    </p>
                    <p className="text-text-secondary text-sm line-clamp-2">{claim.description}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <span className="text-xs text-text-secondary">
                        <FileText className="h-3 w-3 inline mr-1" />
                        {claim.attachments.length} allegati
                      </span>
                      <span className="text-xs text-text-secondary">{formatDate(claim.createdAt)}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-text-secondary">Importo Richiesto</p>
                    <p className="text-lg font-bold text-white">{formatCurrency(claim.requestedAmount)}</p>
                    {claim.resolution && (
                      <p className="text-xs text-accent mt-1">
                        Risolto: {formatCurrency(claim.resolution.amount)}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {/* New Claim Modal */}
      <Modal
        open={showNewClaimModal}
        onClose={() => setShowNewClaimModal(false)}
        title="Nuovo Claim"
        size="lg"
      >
        <div className="space-y-4">
          <Select
            label="Immobile"
            value={newClaim.propertyId}
            onChange={(e) => setNewClaim((prev) => ({ ...prev, propertyId: e.target.value }))}
            placeholder="Seleziona immobile"
            options={myContracts.map((c) => ({
              value: c.id,
              label: `${c.property.address}, ${c.property.city}`,
            }))}
          />
          <Input
            label="Importo Richiesto (EUR)"
            type="number"
            placeholder="2500"
            value={newClaim.amount}
            onChange={(e) => setNewClaim((prev) => ({ ...prev, amount: e.target.value }))}
          />
          <div className="w-full">
            <label className="mb-1.5 block text-sm font-medium text-text-secondary">
              Descrizione
            </label>
            <textarea
              className="w-full rounded-lg border border-white/10 bg-bg-dark px-3 py-2.5 text-sm text-white placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary hover:border-white/20 min-h-[120px] resize-y"
              placeholder="Descrivi i danni o le motivazioni del claim..."
              value={newClaim.description}
              onChange={(e) => setNewClaim((prev) => ({ ...prev, description: e.target.value }))}
            />
          </div>
          <div className="w-full">
            <label className="mb-1.5 block text-sm font-medium text-text-secondary">
              Allegati
            </label>
            <div className="border-2 border-dashed border-white/10 rounded-lg p-8 text-center hover:border-primary/30 transition-colors cursor-pointer">
              <FileText className="h-8 w-8 text-text-secondary mx-auto mb-2" />
              <p className="text-sm text-text-secondary">Trascina i file qui o clicca per caricare</p>
              <p className="text-xs text-text-secondary mt-1">PDF, JPG, PNG fino a 10MB</p>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
            <Button variant="ghost" onClick={() => setShowNewClaimModal(false)}>
              Annulla
            </Button>
            <Button onClick={handleNewClaim}>
              Invia Claim
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
