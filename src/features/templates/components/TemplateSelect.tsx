'use client'

import { LayoutTemplate, Trash2 } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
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
      {/* Trigger must not contain a nested <button> — style it directly */}
      <DropdownMenuTrigger
        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 shadow-sm transition-colors hover:bg-slate-50 focus:outline-none"
      >
        <LayoutTemplate size={15} strokeWidth={1.75} />
        Use template
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" className="w-64">
        {/* DropdownMenuLabel must live inside DropdownMenuGroup */}
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-xs font-medium text-slate-500">
            Saved templates
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        {templates.map((t) => (
          <DropdownMenuItem
            key={t.id}
            className="flex items-center justify-between gap-2 cursor-pointer pr-1"
            onSelect={(e) => e.preventDefault()}
          >
            <span
              className="flex-1 text-left text-sm truncate cursor-pointer"
              onClick={() => onLoad(t)}
            >
              {t.name}
              <span className="ml-2 text-xs text-slate-400">{t.currency} {t.amount}</span>
            </span>
            <span
              role="button"
              tabIndex={0}
              className="shrink-0 p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
              onClick={(e) => { e.stopPropagation(); onDelete(t.id) }}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); onDelete(t.id) } }}
              aria-label={`Delete ${t.name}`}
            >
              <Trash2 size={13} />
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
