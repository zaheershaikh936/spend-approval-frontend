'use client'

import { X, SlidersHorizontal } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { FilterOptions, FinanceFiltersState } from '../types'
import { DEFAULT_FILTERS } from '../hooks/useFinanceFilters'

type FilterSelectProps = {
  value: string
  onChange: (v: string) => void
  placeholder: string
  options: string[]
  allLabel?: string
}

function FilterSelect({ value, onChange, placeholder, options, allLabel = 'All' }: FilterSelectProps) {
  const isActive = value && value !== 'all'
  return (
    <Select value={value || 'all'} onValueChange={(v) => onChange(!v || v === 'all' ? '' : v)}>
      <SelectTrigger
        className="h-9 px-3 text-xs font-medium rounded-xl border gap-1.5 transition-all"
        style={
          isActive
            ? { borderColor: '#2563eb', backgroundColor: '#eff6ff', color: '#1d4ed8' }
            : { borderColor: '#e2e8f0', backgroundColor: '#fff', color: '#64748b' }
        }
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">{allLabel}</SelectItem>
        {options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
      </SelectContent>
    </Select>
  )
}

type Props = {
  filters: FinanceFiltersState
  onChange: (f: FinanceFiltersState) => void
  options: FilterOptions
  hasActiveFilters: boolean
}

export function FinanceFilters({ filters, onChange, options, hasActiveFilters }: Props) {
  const set = (key: keyof FinanceFiltersState) => (v: string) => onChange({ ...filters, [key]: v })

  return (
    <div
      className="flex flex-wrap items-center gap-2 p-3 rounded-xl border"
      style={{ borderColor: '#e2e8f0', backgroundColor: '#fafafa' }}
    >
      {/* Label */}
      <div className="flex items-center gap-1.5 mr-1">
        <SlidersHorizontal size={13} style={{ color: '#64748b' }} />
        <span className="text-xs font-semibold" style={{ color: '#475569' }}>Filters</span>
      </div>

      {/* Divider */}
      <div className="w-px h-5 bg-slate-200" />

      {/* Payment status pills */}
      <div className="flex gap-1 p-0.5 bg-white rounded-xl border border-slate-200">
        {(['all', 'unpaid', 'paid'] as const).map((val) => {
          const labels = { all: 'All', unpaid: 'Unpaid', paid: 'Paid' }
          const active = (filters.payment_status || 'all') === val
          return (
            <button
              key={val}
              onClick={() => onChange({ ...filters, payment_status: val })}
              className="px-3 py-1 text-xs font-semibold rounded-lg transition-all duration-150"
              style={
                active
                  ? { backgroundColor: '#2563eb', color: '#fff', boxShadow: '0 1px 3px rgba(37,99,235,0.3)' }
                  : { color: '#64748b' }
              }
            >
              {labels[val]}
            </button>
          )
        })}
      </div>

      {/* Dropdown filters */}
      <FilterSelect
        value={filters.category}
        onChange={set('category')}
        placeholder="Category"
        options={options.categories}
        allLabel="All categories"
      />

      {options.projects.length > 0 && (
        <FilterSelect
          value={filters.project}
          onChange={set('project')}
          placeholder="Project"
          options={options.projects}
          allLabel="All projects"
        />
      )}

      {options.trips.length > 0 && (
        <FilterSelect
          value={filters.trip}
          onChange={set('trip')}
          placeholder="Trip"
          options={options.trips}
          allLabel="All trips"
        />
      )}

      {options.currencies.length > 1 && (
        <FilterSelect
          value={filters.currency}
          onChange={set('currency')}
          placeholder="Currency"
          options={options.currencies}
          allLabel="All currencies"
        />
      )}

      {/* Clear button */}
      {hasActiveFilters && (
        <button
          onClick={() => onChange(DEFAULT_FILTERS)}
          className="ml-auto flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg transition-all"
          style={{ color: '#dc2626', backgroundColor: '#fee2e2' }}
        >
          <X size={12} />
          Clear
        </button>
      )}
    </div>
  )
}
