'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/app/hooks/useAuth'
import { SearchBar } from '@/app/components/molecules'
import { ContractTable } from '@/app/components/organisms'
import { getContractsForUser } from '@/app/lib/mock-data'
import { cn } from '@/app/lib/utils'
import type { Contract } from '@/app/lib/types'

type FilterTab = 'tutti' | 'active' | 'pending' | 'completed'

const tabs: { key: FilterTab; label: string }[] = [
  { key: 'tutti', label: 'Tutti' },
  { key: 'active', label: 'Attivi' },
  { key: 'pending', label: 'In Attesa' },
  { key: 'completed', label: 'Completati' },
]

export default function ContractsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const userId = user?.id ?? 'usr_tenant_001'

  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState<FilterTab>('tutti')

  const allContracts = useMemo(() => getContractsForUser(userId), [userId])

  const filtered = useMemo(() => {
    let result = allContracts
    if (activeTab !== 'tutti') {
      result = result.filter((c) => c.status === activeTab)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (c) =>
          c.property.address.toLowerCase().includes(q) ||
          c.property.city.toLowerCase().includes(q)
      )
    }
    return result
  }, [allContracts, activeTab, search])

  const handleRowClick = (contract: Contract) => {
    router.push('/inquilino/contratti/' + contract.id)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">I miei Contratti</h1>
        <p className="text-sm text-text-secondary mt-1">Gestisci tutti i tuoi contratti di locazione</p>
      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Cerca per indirizzo o citta..."
      />

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-white/10 pb-px">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'px-4 py-2 text-sm font-medium rounded-t-lg transition-colors cursor-pointer',
              activeTab === tab.key
                ? 'text-primary border-b-2 border-primary bg-primary/5'
                : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
            )}
          >
            {tab.label}
            <span className="ml-1.5 text-xs opacity-60">
              ({tab.key === 'tutti' ? allContracts.length : allContracts.filter((c) => c.status === tab.key).length})
            </span>
          </button>
        ))}
      </div>

      <ContractTable
        contracts={filtered}
        onRowClick={handleRowClick}
      />
    </div>
  )
}
