import { Label } from '@/components/ui/label'
import { cn } from 'cn'
import type { ReactNode } from 'react'

type FieldWrapperProps = {
  id: string
  label: string
  error?: string
  children: ReactNode
  className?: string
}

export function FieldWrapper({ id, label, error, children, className }: FieldWrapperProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p className="text-xs text-destructive leading-none">{error}</p>
      )}
    </div>
  )
}
