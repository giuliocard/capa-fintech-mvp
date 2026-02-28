"use client"

import { useParams, useRouter } from "next/navigation"
import { useMemo } from "react"
import { ArrowLeft, AlertTriangle, FileText, Scale, CheckCircle, Clock, MessageSquare, Edit } from "lucide-react"
import { Button, Badge } from "@/app/components/atoms"
import { Card } from "@/app/components/molecules"
import { getClaims, getContracts, getUsers } from "@/app/lib/mock-data"
import { formatCurrency, formatDate } from "@/app/lib/utils"
import type { Claim } from "@/app/lib/types"

const statusConfig: Record<Claim["status"], { label: string; variant: "warning" | "info" | "success" | "primary"; icon: React.ReactNode }> = {
  open: { label: "Aperto", variant: "warning", icon: <AlertTriangle className="h-5 w-5" /> },
  responded: { label: "Risposta Ricevuta", variant: "info", icon: <MessageSquare className="h-5 w-5" /> },
  mediation: { label: "In Mediazione", variant: "primary", icon: <Scale className="h-5 w-5" /> },
  resolved: { label: "Risolto", variant: "success", icon: <CheckCircle className="h-5 w-5" /> },
}

const timelineSteps = [
  { key: "open", label: "Apertura Claim" },
  { key: "responded", label: "Risposta Inquilino" },
  { key: "mediation", label: "Mediazione" },
  { key: "resolved", label: "Risoluzione" },
]

export default function ClaimDetail() {
  const params = useParams()
  const router = useRouter()
  const claimId = params.id as string

  const allClaims = getClaims()
  const allContracts = getContracts()
  const allUsers = getUsers()

  const claim = allClaims.find((c) => c.id === claimId)
  const contract = claim ? allContracts.find((c) => c.id === claim.contractId) : null
  const tenant = claim ? allUsers.find((u) => u.id === claim.tenantId) : null
  const landlord = claim ? allUsers.find((u) => u.id === claim.landlordId) : null

  if (!claim) {
    return (
      <div className="min-h-screen bg-bg-darker p-6 lg:p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-lg font-semibold mb-2">Claim non trovato</p>
          <Button variant="ghost" onClick={() => router.back()}>
            Torna indietro
          </Button>
        </div>
      </div>
    )
  }

  const status = statusConfig[claim.status]
  const statusIndex = timelineSteps.findIndex((s) => s.key === claim.status)

  return (
    <div className="min-h-screen bg-bg-darker p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Indietro
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-white font-display">Claim #{claim.id.replace("clm_", "")}</h1>
            <Badge variant={status.variant}>{status.label}</Badge>
          </div>
          <p className="text-text-secondary">
            {contract ? `${contract.property.address}, ${contract.property.city}` : ""}
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={<Edit className="h-4 w-4" />}>
            Modifica Richiesta
          </Button>
          <Button variant="primary" icon={<Scale className="h-4 w-4" />}>
            Proponi Mediazione
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Status Timeline */}
          <Card>
            <h2 className="text-lg font-semibold text-white font-display mb-6">Stato della Procedura</h2>
            <div className="flex items-center justify-between relative">
              <div className="absolute top-4 left-0 right-0 h-0.5 bg-white/10" />
              {timelineSteps.map((step, i) => {
                const isCompleted = i <= statusIndex
                const isCurrent = i === statusIndex
                return (
                  <div key={step.key} className="relative flex flex-col items-center z-10">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        isCurrent
                          ? "bg-primary text-white neon-glow"
                          : isCompleted
                          ? "bg-primary/20 text-primary"
                          : "bg-white/10 text-text-secondary"
                      }`}
                    >
                      {isCompleted ? (i + 1) : (i + 1)}
                    </div>
                    <span className={`text-xs mt-2 text-center max-w-[80px] ${
                      isCurrent ? "text-primary font-medium" : isCompleted ? "text-white" : "text-text-secondary"
                    }`}>
                      {step.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </Card>

          {/* Description */}
          <Card>
            <h2 className="text-lg font-semibold text-white font-display mb-4">Descrizione</h2>
            <p className="text-text-secondary leading-relaxed">{claim.description}</p>
          </Card>

          {/* Attachments */}
          <Card>
            <h2 className="text-lg font-semibold text-white font-display mb-4">Allegati</h2>
            <div className="space-y-2">
              {claim.attachments.map((file, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                  <FileText className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-sm text-white truncate">{file}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Resolution */}
          {claim.resolution && (
            <Card>
              <h2 className="text-lg font-semibold text-white font-display mb-4">Risoluzione</h2>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-text-secondary">Esito</p>
                  <Badge variant={claim.resolution.outcome === "accepted" ? "success" : claim.resolution.outcome === "rejected" ? "error" : "warning"} className="mt-1">
                    {claim.resolution.outcome === "accepted" ? "Accettato" : claim.resolution.outcome === "rejected" ? "Rifiutato" : "Parziale"}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Importo</p>
                  <p className="text-white font-semibold mt-1">{formatCurrency(claim.resolution.amount)}</p>
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Data</p>
                  <p className="text-white text-sm mt-1">{formatDate(claim.resolution.date)}</p>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-white font-display mb-4">Dettagli</h2>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-text-secondary">Importo Richiesto</p>
                <p className="text-xl font-bold text-white">{formatCurrency(claim.requestedAmount)}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary">Data Apertura</p>
                <div className="flex items-center gap-1 mt-1">
                  <Clock className="h-3 w-3 text-text-secondary" />
                  <p className="text-white text-sm">{formatDate(claim.createdAt)}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-text-secondary">Inquilino</p>
                <p className="text-white text-sm mt-1">
                  {tenant ? `${tenant.profile.firstName} ${tenant.profile.lastName}` : "-"}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-secondary">Immobile</p>
                <p className="text-white text-sm mt-1">
                  {contract ? contract.property.address : "-"}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
