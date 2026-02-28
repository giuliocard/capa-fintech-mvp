'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Users, ShieldCheck, FileText, Check, ArrowLeft } from 'lucide-react'
import { Button, Input, Toggle } from '@/app/components/atoms'
import type { UserRole } from '@/app/lib/types'

const roleCards: { role: UserRole; label: string; icon: React.ReactNode; bgClass: string }[] = [
  { role: 'inquilino', label: 'Inquilino', icon: <Users className="h-5 w-5" />, bgClass: 'bg-primary/20 text-primary border-primary/30' },
  { role: 'locatore', label: 'Locatore', icon: <ShieldCheck className="h-5 w-5" />, bgClass: 'bg-accent/20 text-accent border-accent/30' },
  { role: 'agenzia', label: 'Agenzia', icon: <FileText className="h-5 w-5" />, bgClass: 'bg-white/10 text-text-primary border-white/20' },
]

export default function RegisterPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    fiscalCode: '',
    password: '',
    confirmPassword: '',
  })
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.firstName.trim()) errs.firstName = 'Campo obbligatorio'
    if (!form.lastName.trim()) errs.lastName = 'Campo obbligatorio'
    if (!form.email.includes('@')) errs.email = 'Email non valida'
    if (!form.phone.trim()) errs.phone = 'Campo obbligatorio'
    if (form.fiscalCode.length < 11) errs.fiscalCode = 'Codice fiscale non valido'
    if (form.password.length < 8) errs.password = 'Minimo 8 caratteri'
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Le password non coincidono'
    if (!selectedRole) errs.role = 'Seleziona un ruolo'
    if (!acceptTerms) errs.terms = 'Devi accettare i termini'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="mx-auto w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mb-4">
          <Check className="h-8 w-8 text-success" />
        </div>
        <h2 className="text-xl font-bold text-text-primary mb-2">Registrazione completata!</h2>
        <p className="text-sm text-text-secondary mb-6">
          Il tuo account e stato creato con successo. Controlla la tua email per la verifica.
        </p>
        <Link href="/login">
          <Button variant="primary">Accedi</Button>
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-text-primary mb-2">Crea il tuo account</h1>
        <p className="text-sm text-text-secondary">Compila i dati per registrarti su CAPA</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Nome"
            placeholder="Mario"
            value={form.firstName}
            onChange={(e) => updateField('firstName', e.target.value)}
            error={errors.firstName}
          />
          <Input
            label="Cognome"
            placeholder="Rossi"
            value={form.lastName}
            onChange={(e) => updateField('lastName', e.target.value)}
            error={errors.lastName}
          />
        </div>

        <Input
          label="Email"
          type="email"
          placeholder="mario.rossi@email.com"
          value={form.email}
          onChange={(e) => updateField('email', e.target.value)}
          error={errors.email}
        />

        <Input
          label="Telefono"
          type="tel"
          placeholder="+39 333 1234567"
          value={form.phone}
          onChange={(e) => updateField('phone', e.target.value)}
          error={errors.phone}
        />

        <Input
          label="Codice Fiscale"
          placeholder="RSSMRA90A01H501Z"
          value={form.fiscalCode}
          onChange={(e) => updateField('fiscalCode', e.target.value.toUpperCase())}
          error={errors.fiscalCode}
        />

        <Input
          label="Password"
          type="password"
          placeholder="Minimo 8 caratteri"
          value={form.password}
          onChange={(e) => updateField('password', e.target.value)}
          error={errors.password}
        />

        <Input
          label="Conferma Password"
          type="password"
          placeholder="Ripeti la password"
          value={form.confirmPassword}
          onChange={(e) => updateField('confirmPassword', e.target.value)}
          error={errors.confirmPassword}
        />

        {/* Role selection */}
        <div>
          <label className="text-sm text-text-secondary font-medium mb-2 block">Ruolo</label>
          <div className="grid grid-cols-3 gap-2">
            {roleCards.map((card) => (
              <button
                key={card.role}
                type="button"
                onClick={() => {
                  setSelectedRole(card.role)
                  if (errors.role) setErrors((prev) => ({ ...prev, role: '' }))
                }}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all cursor-pointer ${
                  selectedRole === card.role
                    ? card.bgClass
                    : 'bg-white/5 text-text-secondary border-white/10 hover:bg-white/10'
                }`}
              >
                {card.icon}
                <span className="text-xs font-medium">{card.label}</span>
              </button>
            ))}
          </div>
          {errors.role && <p className="text-xs text-error mt-1">{errors.role}</p>}
        </div>

        {/* Terms */}
        <div>
          <Toggle
            checked={acceptTerms}
            onChange={(val) => {
              setAcceptTerms(val)
              if (errors.terms) setErrors((prev) => ({ ...prev, terms: '' }))
            }}
            label="Accetto i Termini e le Condizioni di utilizzo"
          />
          {errors.terms && <p className="text-xs text-error mt-1">{errors.terms}</p>}
        </div>

        <Button type="submit" variant="primary" className="w-full" size="lg">
          Registrati
        </Button>
      </form>

      <div className="mt-6 text-center space-y-3">
        <p className="text-sm text-text-secondary">
          Hai gia un account?{' '}
          <Link href="/login" className="text-primary hover:text-primary-light font-medium transition-colors">
            Accedi
          </Link>
        </p>
        <Link href="/" className="inline-flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary transition-colors">
          <ArrowLeft className="h-3 w-3" />
          Torna alla Home
        </Link>
      </div>
    </div>
  )
}
