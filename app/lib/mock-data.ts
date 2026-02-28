import { User, Contract, Deposit, Claim, Notification, DepositReturn } from './types'

const users: User[] = [
  { id: 'usr_tenant_001', email: 'marco.rossi@email.com', role: 'inquilino', profile: { firstName: 'Marco', lastName: 'Rossi', fiscalCode: 'RSSMRC90A01H501Z', phone: '+39 333 1234567', verified: true }, createdAt: new Date('2024-06-15') },
  { id: 'usr_tenant_002', email: 'anna.bianchi@email.com', role: 'inquilino', profile: { firstName: 'Anna', lastName: 'Bianchi', fiscalCode: 'BNCNNA85T41F205Y', phone: '+39 347 9876543', verified: true }, createdAt: new Date('2024-08-20') },
  { id: 'usr_landlord_001', email: 'giuseppe.verdi@email.com', role: 'locatore', profile: { firstName: 'Giuseppe', lastName: 'Verdi', fiscalCode: 'VRDGPP70D15L219X', phone: '+39 335 5551234', verified: true }, createdAt: new Date('2024-05-01') },
  { id: 'usr_landlord_002', email: 'laura.ferrari@email.com', role: 'locatore', profile: { firstName: 'Laura', lastName: 'Ferrari', fiscalCode: 'FRRLRA75M50F205K', phone: '+39 340 7778899', verified: true }, createdAt: new Date('2024-07-10') },
  { id: 'usr_agency_001', email: 'immobiliare.milano@email.com', role: 'agenzia', profile: { firstName: 'Immobiliare', lastName: 'Milano', fiscalCode: '12345678901', phone: '+39 02 12345678', verified: true }, createdAt: new Date('2024-04-01') },
]

function generateReturns(startDate: string, months: number, principal: number, monthlyRate: number): DepositReturn[] {
  const returns: DepositReturn[] = []
  let balance = principal
  const start = new Date(startDate)
  for (let m = 0; m < months; m++) {
    const date = new Date(start)
    date.setMonth(date.getMonth() + m)
    const interest = m === 0 ? 0 : balance * monthlyRate
    balance += interest
    returns.push({ date: date.toISOString(), amount: Number(interest.toFixed(2)), balance: Number(balance.toFixed(2)) })
  }
  return returns
}

const contracts: Contract[] = [
  { id: 'ctr_001', status: 'active', property: { address: 'Via Montenapoleone 15', city: 'Milano', type: 'apartment' }, rent: 1200, deposit: 3600, startDate: '2024-09-01', endDate: '2028-08-31', landlordId: 'usr_landlord_001', tenantId: 'usr_tenant_001', agencyId: 'usr_agency_001', createdAt: '2024-08-15', signedAt: '2024-08-28' },
  { id: 'ctr_002', status: 'active', property: { address: 'Corso Buenos Aires 42', city: 'Milano', type: 'apartment' }, rent: 950, deposit: 2850, startDate: '2025-01-15', endDate: '2029-01-14', landlordId: 'usr_landlord_002', tenantId: 'usr_tenant_001', createdAt: '2025-01-02', signedAt: '2025-01-10' },
  { id: 'ctr_003', status: 'pending', property: { address: 'Via Torino 88', city: 'Milano', type: 'commercial' }, rent: 2500, deposit: 7500, startDate: '2026-04-01', endDate: '2032-03-31', landlordId: 'usr_landlord_001', tenantId: 'usr_tenant_001', createdAt: '2026-02-15' },
  { id: 'ctr_004', status: 'completed', property: { address: 'Via Dante 5', city: 'Milano', type: 'apartment' }, rent: 800, deposit: 2400, startDate: '2022-03-01', endDate: '2024-02-28', landlordId: 'usr_landlord_001', tenantId: 'usr_tenant_001', agencyId: 'usr_agency_001', createdAt: '2022-02-10', signedAt: '2022-02-25' },
  { id: 'ctr_005', status: 'active', property: { address: 'Piazza Duomo 1', city: 'Milano', type: 'commercial' }, rent: 5000, deposit: 15000, startDate: '2025-06-01', endDate: '2031-05-31', landlordId: 'usr_landlord_002', tenantId: 'usr_tenant_002', agencyId: 'usr_agency_001', createdAt: '2025-05-15', signedAt: '2025-05-28' },
]

const deposits: Deposit[] = [
  { id: 'dep_001', contractId: 'ctr_001', tenantId: 'usr_tenant_001', amount: 3600, investmentProfile: 'bilanciato', status: 'active', returns: generateReturns('2024-09-01', 18, 3600, 0.045 / 12), createdAt: '2024-09-01' },
  { id: 'dep_002', contractId: 'ctr_002', tenantId: 'usr_tenant_001', amount: 2850, investmentProfile: 'conservativo', status: 'active', returns: generateReturns('2025-01-15', 14, 2850, 0.035 / 12), createdAt: '2025-01-15' },
  { id: 'dep_003', contractId: 'ctr_004', tenantId: 'usr_tenant_001', amount: 2400, investmentProfile: 'prudente', status: 'released', returns: generateReturns('2022-03-01', 24, 2400, 0.025 / 12), createdAt: '2022-03-01' },
  { id: 'dep_004', contractId: 'ctr_005', tenantId: 'usr_tenant_002', amount: 15000, investmentProfile: 'dinamico', status: 'active', returns: generateReturns('2025-06-01', 9, 15000, 0.065 / 12), createdAt: '2025-06-01' },
]

const claims: Claim[] = [
  { id: 'clm_001', contractId: 'ctr_004', depositId: 'dep_003', landlordId: 'usr_landlord_001', tenantId: 'usr_tenant_001', status: 'resolved', description: 'Danni alla parete del soggiorno e graffi sul parquet. Necessaria ritinteggiatura completa.', requestedAmount: 1200, attachments: ['foto_parete.jpg', 'foto_parquet.jpg', 'preventivo_imbianchino.pdf'], resolution: { outcome: 'partial', amount: 800, date: '2024-04-15' }, createdAt: '2024-03-01' },
  { id: 'clm_002', contractId: 'ctr_001', depositId: 'dep_001', landlordId: 'usr_landlord_001', tenantId: 'usr_tenant_001', status: 'open', description: 'Perdita dal rubinetto della cucina non segnalata. Richiesta rimborso idraulico.', requestedAmount: 350, attachments: ['foto_rubinetto.jpg', 'fattura_idraulico.pdf'], createdAt: '2026-02-10' },
  { id: 'clm_003', contractId: 'ctr_002', depositId: 'dep_002', landlordId: 'usr_landlord_002', tenantId: 'usr_tenant_001', status: 'mediation', description: 'Contestazione su pulizia finale appartamento. Richiesto costo pulizia professionale.', requestedAmount: 500, attachments: ['foto_cucina.jpg', 'foto_bagno.jpg'], createdAt: '2026-01-20' },
]

const notifications: Notification[] = [
  { id: 'ntf_001', type: 'contract', title: 'Nuovo contratto in attesa', message: 'Il contratto per Via Torino 88 in attesa di firma.', read: false, createdAt: '2026-02-28T10:00:00Z' },
  { id: 'ntf_002', type: 'payment', title: 'Interessi accreditati', message: 'Hai maturato EUR 13,50 di interessi.', read: false, createdAt: '2026-02-27T09:00:00Z' },
  { id: 'ntf_003', type: 'claim', title: 'Claim aperto dal locatore', message: 'Giuseppe Verdi ha aperto un claim.', read: true, createdAt: '2026-02-10T14:30:00Z' },
  { id: 'ntf_004', type: 'claim', title: 'Mediazione in corso', message: 'Il claim clm_003 in mediazione.', read: true, createdAt: '2026-02-05T11:00:00Z' },
  { id: 'ntf_005', type: 'system', title: 'Benvenuto su CAPA', message: 'Account verificato con successo!', read: true, createdAt: '2024-06-15T08:00:00Z' },
  { id: 'ntf_006', type: 'payment', title: 'Report mensile disponibile', message: 'Report investimenti gennaio 2026 disponibile.', read: false, createdAt: '2026-02-01T07:00:00Z' },
]

export const getUsers = () => [...users]
export const getContracts = () => [...contracts]
export const getDeposits = () => [...deposits]
export const getClaims = () => [...claims]
export const getNotifications = () => [...notifications]

export const getUserById = (id: string) => users.find((u) => u.id === id)
export const getContractById = (id: string) => contracts.find((c) => c.id === id)
export const getDepositById = (id: string) => deposits.find((d) => d.id === id)
export const getClaimById = (id: string) => claims.find((c) => c.id === id)

export const getContractsForUser = (userId: string) =>
  contracts.filter((c) => c.tenantId === userId || c.landlordId === userId || c.agencyId === userId)
export const getDepositsForUser = (userId: string) =>
  deposits.filter((d) => d.tenantId === userId)
export const getClaimsForUser = (userId: string) =>
  claims.filter((c) => c.tenantId === userId || c.landlordId === userId)

// ── Properties (for landlord view) ──────────────────────────────────────

export interface Property {
  id: string
  address: string
  city: string
  type: 'apartment' | 'house' | 'commercial'
  sqm: number
  rooms: number
  floor: number
  status: 'available' | 'rented' | 'maintenance'
  monthlyRent: number
  image?: string
}

const properties: Property[] = [
  { id: 'prp_001', address: 'Via Montenapoleone 15', city: 'Milano', type: 'apartment', sqm: 85, rooms: 3, floor: 3, status: 'rented', monthlyRent: 1200 },
  { id: 'prp_002', address: 'Via Torino 88', city: 'Milano', type: 'commercial', sqm: 120, rooms: 1, floor: 0, status: 'available', monthlyRent: 2500 },
  { id: 'prp_003', address: 'Via Dante 5', city: 'Milano', type: 'apartment', sqm: 65, rooms: 2, floor: 5, status: 'maintenance', monthlyRent: 800 },
  { id: 'prp_004', address: 'Corso Buenos Aires 42', city: 'Milano', type: 'apartment', sqm: 75, rooms: 2, floor: 4, status: 'rented', monthlyRent: 950 },
  { id: 'prp_005', address: 'Piazza Duomo 1', city: 'Milano', type: 'commercial', sqm: 200, rooms: 1, floor: 0, status: 'rented', monthlyRent: 5000 },
]

export const getProperties = (): Property[] => [...properties]
export const getPropertyById = (id: string) => properties.find((p) => p.id === id)
export const getDemoUser = (role: User['role']): User => users.find((u) => u.role === role)!
