'use client'

import type { DemoRole } from '../types'

const DEMO_ROLES: DemoRole[] = [
  {
    id: 'employee',
    label: 'Employee',
    description: 'Submit requests',
    email: 'employee@orvane.example',
    password: 'Test@1234',
  },
  {
    id: 'manager',
    label: 'Line Manager',
    description: 'First approver',
    email: 'manager@orvane.example',
    password: 'Test@1234',
  },
  {
    id: 'nadia',
    label: 'Nadia',
    description: 'IT & high-value',
    email: 'nadia@orvane.example',
    password: 'Test@1234',
  },
  {
    id: 'finance',
    label: 'Finance',
    description: 'Mark as paid',
    email: 'finance@orvane.example',
    password: 'Test@1234',
  },
]

type DemoRolesProps = {
  onSelect: (email: string, password: string) => void
}

export function DemoRoles({ onSelect }: DemoRolesProps) {
  return (
    <div className="mt-8 border-t border-border pt-6">
      <p className="text-xs text-muted-foreground mb-3">Try a demo role</p>
      <div className="grid grid-cols-2 gap-2">
        {DEMO_ROLES.map((role) => (
          <button
            key={role.id}
            type="button"
            onClick={() => onSelect(role.email, role.password)}
            className="flex flex-col gap-0.5 rounded-lg border border-border px-3 py-2.5 text-left transition-all duration-150 hover:bg-accent hover:border-accent-foreground/20 active:scale-[0.98]"
          >
            <span className="text-sm font-medium text-foreground">{role.label}</span>
            <span className="text-xs text-muted-foreground">{role.description}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
