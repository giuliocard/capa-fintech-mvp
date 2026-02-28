'use client'

import { useState } from 'react'
import { User, Mail, Phone, CreditCard, Bell, Lock, Trash2, Save } from 'lucide-react'
import { useAuth } from '@/app/hooks/useAuth'
import { Button, Input, Toggle } from '@/app/components/atoms'
import { Card } from '@/app/components/molecules'

export default function SettingsPage() {
  const { user } = useAuth()
  const profile = user?.profile

  const [notifications, setNotifications] = useState({
    contratti: true,
    pagamenti: true,
    claims: false,
    sistema: true,
  })

  const [passwordForm, setPasswordForm] = useState({
    current: '',
    new: '',
    confirm: '',
  })

  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Impostazioni</h1>
        <p className="text-sm text-text-secondary mt-1">Gestisci il tuo profilo e le preferenze</p>
      </div>

      {/* Profile Section */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
          <User className="h-5 w-5 text-primary" />
          Profilo
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-text-secondary font-medium block mb-1.5">Nome</label>
            <div className="bg-bg-darker border border-white/10 rounded-xl px-4 py-2.5 text-sm text-text-primary">
              {profile?.firstName ?? '-'}
            </div>
          </div>
          <div>
            <label className="text-sm text-text-secondary font-medium block mb-1.5">Cognome</label>
            <div className="bg-bg-darker border border-white/10 rounded-xl px-4 py-2.5 text-sm text-text-primary">
              {profile?.lastName ?? '-'}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-text-secondary shrink-0" />
            <div className="flex-1">
              <label className="text-xs text-text-secondary">Email</label>
              <p className="text-sm text-text-primary">{user?.email ?? '-'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-text-secondary shrink-0" />
            <div className="flex-1">
              <label className="text-xs text-text-secondary">Telefono</label>
              <p className="text-sm text-text-primary">{profile?.phone ?? '-'}</p>
            </div>
          </div>
          <div className="sm:col-span-2 flex items-center gap-3">
            <CreditCard className="h-4 w-4 text-text-secondary shrink-0" />
            <div className="flex-1">
              <label className="text-xs text-text-secondary">Codice Fiscale</label>
              <p className="text-sm text-text-primary font-mono">{profile?.fiscalCode ?? '-'}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
          <Bell className="h-5 w-5 text-primary" />
          Preferenze Notifiche
        </h3>
        <div className="space-y-4">
          <Toggle
            checked={notifications.contratti}
            onChange={(val) => setNotifications((prev) => ({ ...prev, contratti: val }))}
            label="Notifiche contratti (nuovi, aggiornamenti, scadenze)"
          />
          <Toggle
            checked={notifications.pagamenti}
            onChange={(val) => setNotifications((prev) => ({ ...prev, pagamenti: val }))}
            label="Notifiche pagamenti (interessi, rendimenti, report)"
          />
          <Toggle
            checked={notifications.claims}
            onChange={(val) => setNotifications((prev) => ({ ...prev, claims: val }))}
            label="Notifiche claims (aperture, aggiornamenti, risoluzioni)"
          />
          <Toggle
            checked={notifications.sistema}
            onChange={(val) => setNotifications((prev) => ({ ...prev, sistema: val }))}
            label="Notifiche di sistema (manutenzione, aggiornamenti)"
          />
        </div>
      </Card>

      {/* Security */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
          <Lock className="h-5 w-5 text-primary" />
          Sicurezza
        </h3>
        <div className="space-y-4 max-w-md">
          <Input
            label="Password attuale"
            type="password"
            placeholder="Inserisci la password attuale"
            value={passwordForm.current}
            onChange={(e) => setPasswordForm((prev) => ({ ...prev, current: e.target.value }))}
          />
          <Input
            label="Nuova password"
            type="password"
            placeholder="Minimo 8 caratteri"
            value={passwordForm.new}
            onChange={(e) => setPasswordForm((prev) => ({ ...prev, new: e.target.value }))}
          />
          <Input
            label="Conferma nuova password"
            type="password"
            placeholder="Ripeti la nuova password"
            value={passwordForm.confirm}
            onChange={(e) => setPasswordForm((prev) => ({ ...prev, confirm: e.target.value }))}
          />
          <Button variant="outline" size="sm">Aggiorna Password</Button>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="border-error/20">
        <h3 className="text-lg font-semibold text-error mb-2 flex items-center gap-2">
          <Trash2 className="h-5 w-5" />
          Zona Pericolosa
        </h3>
        <p className="text-sm text-text-secondary mb-4">
          Eliminando il tuo account, tutti i dati verranno rimossi in modo permanente. Questa azione non puo essere annullata.
        </p>
        <Button variant="danger">Elimina Account</Button>
      </Card>

      {/* Save */}
      <div className="flex items-center gap-4">
        <Button
          variant="primary"
          size="lg"
          icon={<Save className="h-4 w-4" />}
          onClick={handleSave}
        >
          Salva Modifiche
        </Button>
        {saved && (
          <p className="text-sm text-success font-medium">Modifiche salvate con successo!</p>
        )}
      </div>
    </div>
  )
}
