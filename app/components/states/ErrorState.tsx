'use client'

import { AlertCircle } from 'lucide-react'
import { cn } from '@/app/lib/utils'
import { Button } from '@/app/components/atoms'

interface ErrorStateProps {
  message?: string
  onRetry?: () => void
  className?: string
}

export default function ErrorState({
  message = 'Si e verificato un errore imprevisto.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center py-16 px-4 text-center',
        className,
      )}
    >
      <div className="mb-4 rounded-2xl bg-error/10 p-4">
        <AlertCircle className="h-10 w-10 text-error" />
      </div>
      <h3 className="text-lg font-semibold text-white mb-1">Errore</h3>
      <p className="text-sm text-text-secondary max-w-sm mb-4">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Riprova
        </Button>
      )}
    </div>
  )
}
