import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { InvestmentProfile, DepositReturn } from './types'
import { INVESTMENT_PROFILES, LEGAL_RATE_2026 } from './constants'

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(amount)

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(date))

export const formatDateLong = (date: string) =>
  new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(date))

export const calculateReturns = (principal: number, profileKey: InvestmentProfile, months: number) => {
  const profile = INVESTMENT_PROFILES[profileKey]
  const avgReturn = (profile.minReturn + profile.maxReturn) / 2
  const monthlyRate = avgReturn / 12
  let balance = principal
  const monthlyData: DepositReturn[] = [{ date: new Date().toISOString(), amount: 0, balance: principal }]
  for (let m = 1; m <= months; m++) {
    const interest = balance * monthlyRate
    balance += interest
    const date = new Date()
    date.setMonth(date.getMonth() + m)
    monthlyData.push({ date: date.toISOString(), amount: Number(interest.toFixed(2)), balance: Number(balance.toFixed(2)) })
  }
  const totalReturn = balance - principal
  const legalReturn = principal * (LEGAL_RATE_2026 * (months / 12))
  return { totalReturn, vsLegalRate: totalReturn - legalReturn, monthlyData }
}
