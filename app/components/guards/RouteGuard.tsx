'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/app/hooks/useAuth'
import { UserRole } from '@/app/lib/types'

/** Maps each role to its default dashboard route */
const ROLE_HOME: Record<UserRole, string> = {
  inquilino: '/inquilino',
  locatore: '/locatore',
  agenzia: '/agenzia',
}

interface RouteGuardProps {
  /** Roles allowed to view this page. If omitted, any authenticated user is allowed. */
  allowedRoles?: UserRole[]
  children: React.ReactNode
}

/**
 * Protects pages by role.
 * - Unauthenticated users are sent to `/` (login).
 * - Authenticated users with the wrong role are redirected to their own dashboard.
 */
export default function RouteGuard({ allowedRoles, children }: RouteGuardProps) {
  const { user, role, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (loading) return

    // Not logged in -> redirect to login
    if (!user || !role) {
      router.replace('/')
      return
    }

    // Role not allowed -> redirect to own dashboard
    if (allowedRoles && !allowedRoles.includes(role)) {
      router.replace(ROLE_HOME[role])
    }
  }, [user, role, loading, allowedRoles, router])

  // While loading or redirecting, show nothing (or a spinner in the future)
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-bg-darker">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!user || !role) return null
  if (allowedRoles && !allowedRoles.includes(role)) return null

  return <>{children}</>
}
