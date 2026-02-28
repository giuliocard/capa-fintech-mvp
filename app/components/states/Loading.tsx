'use client'

import { Spinner } from '@/app/components/atoms'

interface LoadingProps {
  message?: string
  fullScreen?: boolean
}

export default function Loading({ message = 'Caricamento...', fullScreen = false }: LoadingProps) {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-bg-darker/80 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="flex flex-col items-center gap-4">
          <Spinner size="lg" />
          <p className="text-sm text-text-secondary">{message}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center py-12 gap-4">
      <Spinner size="lg" />
      <p className="text-sm text-text-secondary">{message}</p>
    </div>
  )
}
