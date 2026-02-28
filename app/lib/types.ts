export type UserRole = 'inquilino' | 'locatore' | 'agenzia'

export interface User {
  id: string
  email: string
  role: UserRole
  profile: {
    firstName: string
    lastName: string
    fiscalCode: string
    phone: string
    verified: boolean
  }
  createdAt: Date
}

export type InvestmentProfile = 'prudente' | 'conservativo' | 'bilanciato' | 'moderato' | 'dinamico'

export interface InvestmentProfileConfig {
  name: string
  minReturn: number
  maxReturn: number
  risk: number
  description: string
  duration: string
}

export interface Contract {
  id: string
  status: 'draft' | 'pending' | 'active' | 'completed' | 'disputed'
  property: { address: string; city: string; type: 'apartment' | 'house' | 'commercial' }
  rent: number
  deposit: number
  startDate: string
  endDate: string
  landlordId: string
  tenantId: string
  agencyId?: string
  createdAt: string
  signedAt?: string
}

export interface DepositReturn {
  date: string
  amount: number
  balance: number
}

export interface Deposit {
  id: string
  contractId: string
  tenantId: string
  amount: number
  investmentProfile: InvestmentProfile
  status: 'pending' | 'active' | 'released' | 'disputed'
  returns: DepositReturn[]
  createdAt: string
}

export interface Claim {
  id: string
  contractId: string
  depositId: string
  landlordId: string
  tenantId: string
  status: 'open' | 'responded' | 'mediation' | 'resolved'
  description: string
  requestedAmount: number
  attachments: string[]
  resolution?: { outcome: 'accepted' | 'rejected' | 'partial'; amount: number; date: string }
  createdAt: string
}

export interface Notification {
  id: string
  type: 'contract' | 'payment' | 'claim' | 'system'
  title: string
  message: string
  read: boolean
  createdAt: string
}
