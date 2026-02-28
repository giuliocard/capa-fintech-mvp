"use client"

import { useState } from "react"
import { Save, User, CreditCard, Bell } from "lucide-react"
import { useAuth } from "@/app/context/AuthContext"
import { Button, Input, Toggle } from "@/app/components/atoms"
import { Card } from "@/app/components/molecules"

export default function LandlordSettings() {
  const { user } = useAuth()

  const [profile, setProfile] = useState({
    firstName: user?.profile.firstName ?? "",
    lastName: user?.profile.lastName ?? "",
    email: user?.email ?? "",
    phone: user?.profile.phone ?? "",
    fiscalCode: user?.profile.fiscalCode ?? "",
  })

  const [bank, setBank] = useState({
    iban: "IT60 **** **** **** **** **** 1234",
    bankName: "Intesa Sanpaolo",
  })

  const [notifications, setNotifications] = useState({
    emailContracts: true,
    emailPayments: true,
    emailClaims: true,
    pushContracts: false,
    pushPayments: true,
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
        <p className="text-text-secondary mt-1">Gestisci il tuo profilo e le preferenze</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Profile */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
              <User className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-white font-display">Profilo Personale</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Nome"
              value={profile.firstName}
              onChange={(e) => setProfile((p) => ({ ...p, firstName: e.target.value }))}
            />
            <Input
              label="Cognome"
              value={profile.lastName}
              onChange={(e) => setProfile((p) => ({ ...p, lastName: e.target.value }))}
            />
            <Input
              label="Email"
              type="email"
              value={profile.email}
              onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
            />
            <Input
              label="Telefono"
              value={profile.phone}
              onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
            />
            <Input
              label="Codice Fiscale"
              value={profile.fiscalCode}
              onChange={(e) => setProfile((p) => ({ ...p, fiscalCode: e.target.value }))}
              className="sm:col-span-2"
            />
          </div>
        </Card>

        {/* Bank details */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
              <CreditCard className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-white font-display">Dati Bancari</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="IBAN"
              value={bank.iban}
              onChange={(e) => setBank((b) => ({ ...b, iban: e.target.value }))}
              disabled
            />
            <Input
              label="Banca"
              value={bank.bankName}
              onChange={(e) => setBank((b) => ({ ...b, bankName: e.target.value }))}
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
                  label="Aggiornamenti contratti"
                  checked={notifications.emailContracts}
                  onChange={(v) => setNotifications((n) => ({ ...n, emailContracts: v }))}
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
                  label="Aggiornamenti contratti"
                  checked={notifications.pushContracts}
                  onChange={(v) => setNotifications((n) => ({ ...n, pushContracts: v }))}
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
