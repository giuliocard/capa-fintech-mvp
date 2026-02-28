'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, UserRole } from '@/app/lib/types'
import { getUserById } from '@/app/lib/mock-data'

interface AuthContextType {
  user: User | null
  role: UserRole | null
  loading: boolean
  login: (role: UserRole) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const roleToUserId: Record<UserRole, string> = {
  inquilino: 'usr_tenant_001',
  locatore: 'usr_landlord_001',
  agenzia: 'usr_agency_001',
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedRole = localStorage.getItem('capa_user_role') as UserRole | null
    if (savedRole && roleToUserId[savedRole]) {
      const mockUser = getUserById(roleToUserId[savedRole])
      if (mockUser) setUser(mockUser)
    }
    setLoading(false)
  }, [])

  const login = async (role: UserRole) => {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1200))
    const mockUser = getUserById(roleToUserId[role])
    if (mockUser) {
      setUser(mockUser)
      localStorage.setItem('capa_user_role', role)
    }
    setLoading(false)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('capa_user_role')
  }

  const role = user?.role ?? null

  return (
    <AuthContext.Provider value={{ user, role, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Also export as useAuth for direct imports
export const useAuth = useAuthContext
