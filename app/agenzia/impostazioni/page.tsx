"use client"

import { useState } from "react"
import { Save, Building, Users, Settings, Bell, Percent } from "lucide-react"
import { useAuth } from "@/app/context/AuthContext"
import { Button, Input, Toggle, Avatar, Badge } from "@/app/components/atoms"
import { Card } from "@/app/components/molecules"

export default function AgencySettings() {
  const { user } = useAuth()

  const [agency, setAgency] = useState({
    companyName: "Immobiliare Milano S.r.l.",
    vatNumber: "IT12345678901",
    email: user?.email ?? "info@immobiliaremilano.it",
    phone: user?.profile.phone ?? "+39 02 98765432",
    address: "Via Dante 15, 20121 Milano",
  })

  // Mock team members
  const [teamMembers] = useState([
    { id: "1", name: "Marco Verdi", role: "Agente Senior", email: "marco@immobiliaremilano.it" },
    { id: "2", name: "Laura Neri", role: "Agente", email: "laura@immobiliaremilano.it" },
    { id: "3", name: "Giuseppe Russo", role: "Amministratore", email: "giuseppe@immobiliaremilano.it" },
  ])

  const [commissions, setCommissions] = useState({
    depositRate: "2.5",
    managementRate: "5.0",
    onboardingFee: "150",
  })

  const [notifications, setNotifications] = useState({
    emailNewContracts: true,
    emailPayments: true,
    emailClaims: true,
    pushNewContracts: true,
    pushPayments: false,
    pushClaims: true,
  })

  const [saving, setSaving] = useState(false)

  const handleSave = () => {
    setSaving(true)
    setTimeout(() => setSaving(false), 1500)
  }

  return (
    <div className="min-h-screen bg-bg-darker p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-white font-display">Impostazioni</h1>
        <p className="text-text-secondary mt-1">Gestisci il profilo e le impostazioni dell agenzia</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Agency profile */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
              <Building className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-white font-display">Profilo Agenzia</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Ragione Sociale"
              value={agency.companyName}
              onChange={(e) => setAgency((a) => ({ ...a, companyName: e.target.value }))}
              className="sm:col-span-2"
            />
            <Input
              label="Partita IVA"
              value={agency.vatNumber}
              onChange={(e) => setAgency((a) => ({ ...a, vatNumber: e.target.value }))}
            />
            <Input
              label="Email"
              type="email"
              value={agency.email}
              onChange={(e) => setAgency((a) => ({ ...a, email: e.target.value }))}
            />
            <Input
              label="Telefono"
              value={agency.phone}
              onChange={(e) => setAgency((a) => ({ ...a, phone: e.target.value }))}
            />
            <Input
              label="Indirizzo"
              value={agency.address}
              onChange={(e) => setAgency((a) => ({ ...a, address: e.target.value }))}
            />
          </div>
        </Card>

        {/* Team members */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                <Users className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-semibold text-white font-display">Membri del Team</h2>
            </div>
            <Button variant="ghost" size="sm">
              + Aggiungi
            </Button>
          </div>
          <div className="space-y-3">
            {teamMembers.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                <div className="flex items-center gap-3">
                  <Avatar name={member.name} size="sm" />
                  <div>
                    <p className="text-sm text-white font-medium">{member.name}</p>
                    <p className="text-xs text-text-secondary">{member.email}</p>
                  </div>
                </div>
                <Badge variant="outline">{member.role}</Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Commission settings */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
              <Percent className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-white font-display">Commissioni</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Commissione Depositi (%)"
              type="number"
              value={commissions.depositRate}
              onChange={(e) => setCommissions((c) => ({ ...c, depositRate: e.target.value }))}
            />
            <Input
              label="Gestione Annua (%)"
              type="number"
              value={commissions.managementRate}
              onChange={(e) => setCommissions((c) => ({ ...c, managementRate: e.target.value }))}
            />
            <Input
              label="Fee Onboarding (EUR)"
              type="number"
              value={commissions.onboardingFee}
              onChange={(e) => setCommissions((c) => ({ ...c, onboardingFee: e.target.value }))}
            />
          </div>
        </Card>

        {/* Notifications */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
              <Bell className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-white font-display">Notifiche</h2>
          </div>
          <div className="space-y-4">
            <div className="pb-3 border-b border-white/10">
              <p className="text-sm font-medium text-white mb-3">Email</p>
              <div className="space-y-3">
                <Toggle
                  label="Nuovi contratti"
                  checked={notifications.emailNewContracts}
                  onChange={(v) => setNotifications((n) => ({ ...n, emailNewContracts: v }))}
                />
                <Toggle
                  label="Notifiche pagamenti"
                  checked={notifications.emailPayments}
                  onChange={(v) => setNotifications((n) => ({ ...n, emailPayments: v }))}
                />
                <Toggle
                  label="Aggiornamenti claims"
                  checked={notifications.emailClaims}
                  onChange={(v) => setNotifications((n) => ({ ...n, emailClaims: v }))}
                />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-white mb-3">Push</p>
              <div className="space-y-3">
                <Toggle
                  label="Nuovi contratti"
                  checked={notifications.pushNewContracts}
                  onChange={(v) => setNotifications((n) => ({ ...n, pushNewContracts: v }))}
                />
                <Toggle
                  label="Notifiche pagamenti"
                  checked={notifications.pushPayments}
                  onChange={(v) => setNotifications((n) => ({ ...n, pushPayments: v }))}
                />
                <Toggle
                  label="Aggiornamenti claims"
                  checked={notifications.pushClaims}
                  onChange={(v) => setNotifications((n) => ({ ...n, pushClaims: v }))}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Save */}
        <div className="flex justify-end">
          <Button
            icon={<Save className="h-4 w-4" />}
            onClick={handleSave}
            loading={saving}
            size="lg"
          >
            Salva Modifiche
          </Button>
        </div>
      </div>
    </div>
  )
}
