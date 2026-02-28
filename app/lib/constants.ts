import { InvestmentProfile, InvestmentProfileConfig } from './types'

export const LEGAL_RATE_2026 = 0.016

export const INVESTMENT_PROFILES: Record<InvestmentProfile, InvestmentProfileConfig> = {
  prudente: { name: 'Prudente', minReturn: 0.02, maxReturn: 0.03, risk: 1, description: 'Basso rischio, rendimento stabile poco sopra il tasso legale.', duration: '1 anno' },
  conservativo: { name: 'Conservativo', minReturn: 0.03, maxReturn: 0.04, risk: 2, description: 'Equilibrio perfetto tra sicurezza e crescita.', duration: '2 anni' },
  bilanciato: { name: 'Bilanciato', minReturn: 0.04, maxReturn: 0.05, risk: 3, description: 'Investimento misto per chi guarda al medio termine.', duration: '3 anni' },
  moderato: { name: 'Moderato', minReturn: 0.05, maxReturn: 0.06, risk: 4, description: 'Crescita accelerata con volatilità controllata.', duration: '4 anni' },
  dinamico: { name: 'Dinamico', minReturn: 0.06, maxReturn: 0.07, risk: 5, description: 'Massimo rendimento per locazioni di lunga durata.', duration: '5+ anni' },
}

export const BRAND_COLORS = {
  primary: '#E040FB',
  accent: '#76FF03',
  bgDark: '#1A1A2E',
  bgDarker: '#0F0F1A',
  surface: '#252542',
}
