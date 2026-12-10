'use client'

import { LayoutTemplate, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { RequestTemplate } from '../types'

interface Props {
  templates: RequestTemplate[]
  onLoad: (template: RequestTemplate) => void
  onDelete: (id: string) => void
}

export function TemplateSelect({ templates, onLoad, onDelete }: Props) {
  if (templates.length === 0) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="outline" size="sm" className="gap-2 text-slate-600" type="button">
          <LayoutTemplate size={15} strokeWidth={1.75} />
          Use template
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel className="text-xs font-medium text-slate-500">
          Saved templates
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {templates.map((t) => (
          <DropdownMenuItem
            key={t.id}
            className="flex items-center justify-between gap-2 cursor-pointer pr-1"
            onSelect={(e) => e.preventDefault()}
          >
            <button
              className="flex-1 text-left text-sm truncate"
              onClick={() => onLoad(t)}
            >
              {t.name}
              <span className="ml-2 text-xs text-slate-400">{t.currency} {t.amount}</span>
            </button>
            <button
              className="shrink-0 p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
              onClick={(e) => { e.stopPropagation(); onDelete(t.id) }}
              aria-label={`Delete ${t.name}`}
            >
              <Trash2 size={13} />
            </button>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
