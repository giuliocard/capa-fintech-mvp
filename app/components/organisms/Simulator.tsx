'use client'

import { useState, useMemo } from 'react'
import { cn, formatCurrency, calculateReturns } from '@/app/lib/utils'
import { INVESTMENT_PROFILES, LEGAL_RATE_2026 } from '@/app/lib/constants'
import type { InvestmentProfile } from '@/app/lib/types'
import { TrendingUp, Shield, Zap, BarChart3, Rocket } from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

interface SimulatorProps {
  initialAmount?: number
  initialProfile?: InvestmentProfile
  className?: string
}

const profileIcons: Record<InvestmentProfile, React.ReactNode> = {
  prudente: <Shield className="h-4 w-4" />,
  conservativo: <BarChart3 className="h-4 w-4" />,
  bilanciato: <TrendingUp className="h-4 w-4" />,
  moderato: <Zap className="h-4 w-4" />,
  dinamico: <Rocket className="h-4 w-4" />,
}

export default function Simulator({
  initialAmount = 3000,
  initialProfile = 'bilanciato',
  className,
}: SimulatorProps) {
  const [amount, setAmount] = useState(initialAmount)
  const [profile, setProfile] = useState<InvestmentProfile>(initialProfile)
  const [months, setMonths] = useState(48)

  const result = useMemo(
    () => calculateReturns(amount, profile, months),
    [amount, profile, months],
  )

  const profileConfig = INVESTMENT_PROFILES[profile]
  const legalReturn = amount * (LEGAL_RATE_2026 * (months / 12))

  const chartData = useMemo(() => {
    return result.monthlyData.map((d, i) => ({
      mese: i,
      saldo: d.balance,
      legale: amount + amount * LEGAL_RATE_2026 * (i / 12),
    }))
  }, [result.monthlyData, amount])

  return (
    <div className={cn('bg-surface rounded-xl border border-white/10 p-6', className)}>
      <h3 className="text-lg font-semibold text-white mb-6">Simulatore Rendimento</h3>

      <div className="space-y-5">
        {/* Amount slider */}
        <div>
          <label className="text-sm text-text-secondary mb-2 block">
            Importo Deposito
          </label>
          <input
            type="range"
            min={500}
            max={10000}
            step={100}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>{formatCurrency(500)}</span>
            <span className="text-primary font-medium text-sm">
              {formatCurrency(amount)}
            </span>
            <span>{formatCurrency(10000)}</span>
          </div>
        </div>

        {/* Duration slider */}
        <div>
          <label className="text-sm text-text-secondary mb-2 block">
            Durata (mesi)
          </label>
          <input
            type="range"
            min={12}
            max={96}
            step={6}
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>12 mesi</span>
            <span className="text-primary font-medium text-sm">
              {months} mesi
            </span>
            <span>96 mesi</span>
          </div>
        </div>

        {/* Investment profile buttons */}
        <div>
          <label className="text-sm text-text-secondary mb-2 block">
            Profilo Investimento
          </label>
          <div className="grid grid-cols-5 gap-2">
            {(Object.keys(INVESTMENT_PROFILES) as InvestmentProfile[]).map(
              (key) => (
                <button
                  key={key}
                  onClick={() => setProfile(key)}
                  className={cn(
                    'flex flex-col items-center gap-1 p-2 rounded-lg text-xs transition-all cursor-pointer',
                    profile === key
                      ? 'bg-primary/20 text-primary border border-primary/30'
                      : 'bg-white/5 text-text-secondary border border-transparent hover:bg-white/10',
                  )}
                >
                  {profileIcons[key]}
                  <span className="capitalize">
                    {INVESTMENT_PROFILES[key].name}
                  </span>
                </button>
              ),
            )}
          </div>
        </div>

        {/* Recharts area chart */}
        <div className="h-48 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorSaldo" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E040FB" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#E040FB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis
                dataKey="mese"
                stroke="#6B6B8D"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `${v}m`}
              />
              <YAxis
                stroke="#6B6B8D"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#252542',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '12px',
                }}
                formatter={(value) => [formatCurrency(Number(value)), '']}
                labelFormatter={(label) => `Mese ${label}`}
              />
              <Area
                type="monotone"
                dataKey="saldo"
                stroke="#E040FB"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorSaldo)"
                name="CAPA"
              />
              <Area
                type="monotone"
                dataKey="legale"
                stroke="#6B6B8D"
                strokeWidth={1}
                strokeDasharray="4 4"
                fillOpacity={0}
                name="Tasso Legale"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Results */}
        <div className="border-t border-white/10 pt-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">
              Rendimento CAPA
            </span>
            <span className="text-lg font-bold font-mono text-accent">
              {formatCurrency(result.totalReturn)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">
              Rendimento tasso legale ({(LEGAL_RATE_2026 * 100).toFixed(1)}%)
            </span>
            <span className="text-sm font-mono text-text-secondary">
              {formatCurrency(legalReturn)}
            </span>
          </div>
          <div className="flex justify-between items-center bg-accent/10 rounded-lg p-3">
            <span className="text-sm font-medium text-accent">
              Vantaggio CAPA
            </span>
            <span className="text-lg font-bold font-mono text-accent">
              +{formatCurrency(result.vsLegalRate)}
            </span>
          </div>
          <p className="text-xs text-text-secondary/60">
            Profilo {profileConfig.name} &mdash; {profileConfig.description}{' '}
            Rendimento stimato: {(profileConfig.minReturn * 100).toFixed(1)}%
            &ndash;{(profileConfig.maxReturn * 100).toFixed(1)}% annuo.
          </p>
        </div>
      </div>
    </div>
  )
}
