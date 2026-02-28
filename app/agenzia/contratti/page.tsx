"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, Check, User, Building2, FileText, CheckCircle } from "lucide-react"
import { Button, Input, Select, Badge } from "@/app/components/atoms"
import { Card, SearchBar } from "@/app/components/molecules"
import { getUsers } from "@/app/lib/mock-data"
import { formatCurrency } from "@/app/lib/utils"
import { INVESTMENT_PROFILES } from "@/app/lib/constants"
import type { InvestmentProfile } from "@/app/lib/types"

type Step = 1 | 2 | 3 | 4

const stepLabels = [
  { step: 1, label: "Parti", icon: <User className="h-4 w-4" /> },
  { step: 2, label: "Immobile", icon: <Building2 className="h-4 w-4" /> },
  { step: 3, label: "Contratto", icon: <FileText className="h-4 w-4" /> },
]

export default function AgencyOnboarding() {
  const router = useRouter()
  const allUsers = getUsers()

  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [completed, setCompleted] = useState(false)

  // Step 1: Parties
  const [landlordSearch, setLandlordSearch] = useState("")
  const [tenantSearch, setTenantSearch] = useState("")
  const [selectedLandlord, setSelectedLandlord] = useState<string | null>(null)
  const [selectedTenant, setSelectedTenant] = useState<string | null>(null)
  const [newLandlord, setNewLandlord] = useState({ firstName: "", lastName: "", email: "", phone: "" })
  const [newTenant, setNewTenant] = useState({ firstName: "", lastName: "", email: "", phone: "" })
  const [showNewLandlordForm, setShowNewLandlordForm] = useState(false)
  const [showNewTenantForm, setShowNewTenantForm] = useState(false)

  // Step 2: Property
  const [property, setProperty] = useState({
    address: "",
    city: "",
    type: "apartment",
    rent: "",
    depositAmount: "",
  })

  // Step 3: Contract
  const [contract, setContract] = useState({
    startDate: "",
    endDate: "",
    investmentProfile: "bilanciato" as InvestmentProfile,
    notes: "",
  })

  const landlords = allUsers.filter((u) => u.role === "locatore")
  const tenants = allUsers.filter((u) => u.role === "inquilino")

  const filteredLandlords = landlordSearch
    ? landlords.filter(
        (u) =>
          `${u.profile.firstName} ${u.profile.lastName}`.toLowerCase().includes(landlordSearch.toLowerCase()) ||
          u.email.toLowerCase().includes(landlordSearch.toLowerCase()),
      )
    : landlords

  const filteredTenants = tenantSearch
    ? tenants.filter(
        (u) =>
          `${u.profile.firstName} ${u.profile.lastName}`.toLowerCase().includes(tenantSearch.toLowerCase()) ||
          u.email.toLowerCase().includes(tenantSearch.toLowerCase()),
      )
    : tenants

  const selectedLandlordUser = landlords.find((u) => u.id === selectedLandlord)
  const selectedTenantUser = tenants.find((u) => u.id === selectedTenant)

  const canProceedStep1 = selectedLandlord || (newLandlord.firstName && newLandlord.email)
  const canProceedStep2 = property.address && property.city && property.rent && property.depositAmount
  const canProceedStep3 = contract.startDate && contract.endDate

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep((currentStep + 1) as Step)
    } else {
      setCompleted(true)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as Step)
    }
  }

  if (completed) {
    return (
      <div className="min-h-screen bg-bg-darker p-6 lg:p-8 flex items-center justify-center">
        <Card className="max-w-lg w-full text-center">
          <div className="py-8">
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-8 w-8 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-white font-display mb-2">Contratto Creato!</h2>
            <p className="text-text-secondary mb-8">Il nuovo contratto e stato creato con successo</p>

            {/* Summary */}
            <div className="surface-card p-4 rounded-lg text-left mb-8 space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-text-secondary">Locatore</span>
                <span className="text-sm text-white">
                  {selectedLandlordUser
                    ? `${selectedLandlordUser.profile.firstName} ${selectedLandlordUser.profile.lastName}`
                    : `${newLandlord.firstName} ${newLandlord.lastName}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-text-secondary">Inquilino</span>
                <span className="text-sm text-white">
                  {selectedTenantUser
                    ? `${selectedTenantUser.profile.firstName} ${selectedTenantUser.profile.lastName}`
                    : `${newTenant.firstName} ${newTenant.lastName}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-text-secondary">Immobile</span>
                <span className="text-sm text-white">{property.address}, {property.city}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-text-secondary">Canone</span>
                <span className="text-sm text-white">{property.rent ? formatCurrency(Number(property.rent)) : "-"}/mese</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-text-secondary">Deposito</span>
                <span className="text-sm text-white font-semibold">{property.depositAmount ? formatCurrency(Number(property.depositAmount)) : "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-text-secondary">Profilo</span>
                <Badge variant="primary">{INVESTMENT_PROFILES[contract.investmentProfile].name}</Badge>
              </div>
            </div>

            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => router.push("/agenzia")}>
                Vai alla Dashboard
              </Button>
              <Button onClick={() => { setCompleted(false); setCurrentStep(1) }}>
                Nuovo Contratto
              </Button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg-darker p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white font-display">Nuovo Contratto</h1>
        <p className="text-text-secondary mt-1">Crea un nuovo contratto di locazione</p>
      </div>

      {/* Stepper */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-white/10" />
          {stepLabels.map((s, i) => {
            const isActive = currentStep === s.step
            const isCompleted = currentStep > s.step
            return (
              <div key={s.step} className="relative flex flex-col items-center z-10">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    isActive
                      ? "bg-primary text-white neon-glow"
                      : isCompleted
                      ? "bg-accent text-bg-darker"
                      : "bg-white/10 text-text-secondary"
                  }`}
                >
                  {isCompleted ? <Check className="h-5 w-5" /> : s.icon}
                </div>
                <span className={`text-xs mt-2 font-medium ${
                  isActive ? "text-primary" : isCompleted ? "text-accent" : "text-text-secondary"
                }`}>
                  {s.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Step content */}
      <div className="max-w-2xl mx-auto">
        {/* Step 1: Parties */}
        {currentStep === 1 && (
          <Card>
            <h2 className="text-lg font-semibold text-white font-display mb-6">Seleziona le Parti</h2>

            {/* Landlord */}
            <div className="mb-8">
              <h3 className="text-sm font-medium text-text-secondary mb-3">Locatore</h3>
              {!showNewLandlordForm ? (
                <>
                  <SearchBar
                    value={landlordSearch}
                    onChange={setLandlordSearch}
                    placeholder="Cerca locatore esistente..."
                    className="mb-3"
                  />
                  <div className="space-y-2 mb-3">
                    {filteredLandlords.map((u) => (
                      <div
                        key={u.id}
                        onClick={() => setSelectedLandlord(u.id)}
                        className={`p-3 rounded-lg cursor-pointer transition-colors flex items-center justify-between ${
                          selectedLandlord === u.id
                            ? "bg-primary/10 border border-primary/30"
                            : "bg-white/5 hover:bg-white/10 border border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <User className="h-4 w-4 text-text-secondary" />
                          <div>
                            <p className="text-sm text-white">{u.profile.firstName} {u.profile.lastName}</p>
                            <p className="text-xs text-text-secondary">{u.email}</p>
                          </div>
                        </div>
                        {selectedLandlord === u.id && <Check className="h-4 w-4 text-primary" />}
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setShowNewLandlordForm(true)}>
                    + Crea nuovo locatore
                  </Button>
                </>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Nome" value={newLandlord.firstName} onChange={(e) => setNewLandlord((p) => ({ ...p, firstName: e.target.value }))} />
                    <Input label="Cognome" value={newLandlord.lastName} onChange={(e) => setNewLandlord((p) => ({ ...p, lastName: e.target.value }))} />
                  </div>
                  <Input label="Email" type="email" value={newLandlord.email} onChange={(e) => setNewLandlord((p) => ({ ...p, email: e.target.value }))} />
                  <Input label="Telefono" value={newLandlord.phone} onChange={(e) => setNewLandlord((p) => ({ ...p, phone: e.target.value }))} />
                  <Button variant="ghost" size="sm" onClick={() => setShowNewLandlordForm(false)}>
                    Cerca esistente
                  </Button>
                </div>
              )}
            </div>

            {/* Tenant */}
            <div>
              <h3 className="text-sm font-medium text-text-secondary mb-3">Inquilino</h3>
              {!showNewTenantForm ? (
                <>
                  <SearchBar
                    value={tenantSearch}
                    onChange={setTenantSearch}
                    placeholder="Cerca inquilino esistente..."
                    className="mb-3"
                  />
                  <div className="space-y-2 mb-3">
                    {filteredTenants.map((u) => (
                      <div
                        key={u.id}
                        onClick={() => setSelectedTenant(u.id)}
                        className={`p-3 rounded-lg cursor-pointer transition-colors flex items-center justify-between ${
                          selectedTenant === u.id
                            ? "bg-primary/10 border border-primary/30"
                            : "bg-white/5 hover:bg-white/10 border border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <User className="h-4 w-4 text-text-secondary" />
                          <div>
                            <p className="text-sm text-white">{u.profile.firstName} {u.profile.lastName}</p>
                            <p className="text-xs text-text-secondary">{u.email}</p>
                          </div>
                        </div>
                        {selectedTenant === u.id && <Check className="h-4 w-4 text-primary" />}
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setShowNewTenantForm(true)}>
                    + Crea nuovo inquilino
                  </Button>
                </>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Nome" value={newTenant.firstName} onChange={(e) => setNewTenant((p) => ({ ...p, firstName: e.target.value }))} />
                    <Input label="Cognome" value={newTenant.lastName} onChange={(e) => setNewTenant((p) => ({ ...p, lastName: e.target.value }))} />
                  </div>
                  <Input label="Email" type="email" value={newTenant.email} onChange={(e) => setNewTenant((p) => ({ ...p, email: e.target.value }))} />
                  <Input label="Telefono" value={newTenant.phone} onChange={(e) => setNewTenant((p) => ({ ...p, phone: e.target.value }))} />
                  <Button variant="ghost" size="sm" onClick={() => setShowNewTenantForm(false)}>
                    Cerca esistente
                  </Button>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Step 2: Property */}
        {currentStep === 2 && (
          <Card>
            <h2 className="text-lg font-semibold text-white font-display mb-6">Dettagli Immobile</h2>
            <div className="space-y-4">
              <Input
                label="Indirizzo"
                placeholder="Via Roma 10, Int. 5"
                value={property.address}
                onChange={(e) => setProperty((p) => ({ ...p, address: e.target.value }))}
              />
              <Input
                label="Citta"
                placeholder="Milano"
                value={property.city}
                onChange={(e) => setProperty((p) => ({ ...p, city: e.target.value }))}
              />
              <Select
                label="Tipologia"
                value={property.type}
                onChange={(e) => setProperty((p) => ({ ...p, type: e.target.value }))}
                options={[
                  { value: "apartment", label: "Appartamento" },
                  { value: "house", label: "Casa" },
                  { value: "commercial", label: "Commerciale" },
                ]}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Canone Mensile (EUR)"
                  type="number"
                  placeholder="1200"
                  value={property.rent}
                  onChange={(e) => setProperty((p) => ({ ...p, rent: e.target.value }))}
                />
                <Input
                  label="Importo Deposito (EUR)"
                  type="number"
                  placeholder="3600"
                  value={property.depositAmount}
                  onChange={(e) => setProperty((p) => ({ ...p, depositAmount: e.target.value }))}
                />
              </div>
            </div>
          </Card>
        )}

        {/* Step 3: Contract Terms */}
        {currentStep === 3 && (
          <Card>
            <h2 className="text-lg font-semibold text-white font-display mb-6">Termini del Contratto</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Data Inizio"
                  type="date"
                  value={contract.startDate}
                  onChange={(e) => setContract((c) => ({ ...c, startDate: e.target.value }))}
                />
                <Input
                  label="Data Fine"
                  type="date"
                  value={contract.endDate}
                  onChange={(e) => setContract((c) => ({ ...c, endDate: e.target.value }))}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-text-secondary">
                  Profilo Investimento Consigliato
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  {(Object.entries(INVESTMENT_PROFILES) as [InvestmentProfile, typeof INVESTMENT_PROFILES[InvestmentProfile]][]).map(
                    ([key, profile]) => (
                      <div
                        key={key}
                        onClick={() => setContract((c) => ({ ...c, investmentProfile: key }))}
                        className={`p-4 rounded-lg cursor-pointer transition-all border ${
                          contract.investmentProfile === key
                            ? "bg-primary/10 border-primary/30"
                            : "bg-white/5 border-transparent hover:bg-white/10"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-white">{profile.name}</span>
                          {contract.investmentProfile === key && <Check className="h-4 w-4 text-primary" />}
                        </div>
                        <p className="text-xs text-text-secondary">{profile.description}</p>
                        <p className="text-xs text-accent mt-1">
                          {(profile.minReturn * 100).toFixed(0)}-{(profile.maxReturn * 100).toFixed(0)}% rendimento
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div className="w-full">
                <label className="mb-1.5 block text-sm font-medium text-text-secondary">
                  Note aggiuntive
                </label>
                <textarea
                  className="w-full rounded-lg border border-white/10 bg-bg-dark px-3 py-2.5 text-sm text-white placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary hover:border-white/20 min-h-[100px] resize-y"
                  placeholder="Note aggiuntive sul contratto..."
                  value={contract.notes}
                  onChange={(e) => setContract((c) => ({ ...c, notes: e.target.value }))}
                />
              </div>
            </div>
          </Card>
        )}

        {/* Navigation buttons */}
        <div className="flex justify-between mt-6">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentStep === 1}
            icon={<ArrowLeft className="h-4 w-4" />}
          >
            Indietro
          </Button>
          <Button
            onClick={handleNext}
            disabled={
              (currentStep === 1 && !canProceedStep1) ||
              (currentStep === 2 && !canProceedStep2) ||
              (currentStep === 3 && !canProceedStep3)
            }
            icon={currentStep === 3 ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
          >
            {currentStep === 3 ? "Conferma" : "Continua"}
          </Button>
        </div>
      </div>
    </div>
  )
}
