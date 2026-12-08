'use client'

import { useMemo, useState } from 'react'
import type { FinanceFiltersState, FilterOptions, FinanceRequest } from '../types'

export const DEFAULT_FILTERS: FinanceFiltersState = {
  payment_status: 'all',
  category: '',
  project: '',
  trip: '',
  currency: '',
}

function applyFilters(requests: FinanceRequest[], filters: FinanceFiltersState): FinanceRequest[] {
  return requests.filter((req) => {
    if (filters.payment_status === 'unpaid' && req.status !== 'approved') return false
    if (filters.payment_status === 'paid' && req.status !== 'paid') return false
    if (filters.category && req.category !== filters.category) return false
    if (filters.project && req.project !== filters.project) return false
    if (filters.trip && req.trip !== filters.trip) return false
    if (filters.currency && req.currency !== filters.currency) return false
    return true
  })
}

export function useFinanceFilters(requests: FinanceRequest[]) {
  const [filters, setFilters] = useState<FinanceFiltersState>(DEFAULT_FILTERS)

  const options: FilterOptions = useMemo(() => ({
    categories: [...new Set(requests.map((r) => r.category))].sort(),
    projects: [...new Set(requests.map((r) => r.project).filter(Boolean) as string[])].sort(),
    trips: [...new Set(requests.map((r) => r.trip).filter(Boolean) as string[])].sort(),
    currencies: [...new Set(requests.map((r) => r.currency))].sort(),
  }), [requests])

  const filtered = useMemo(() => applyFilters(requests, filters), [requests, filters])
  const hasActiveFilters = Object.values(filters).some((v) => v && v !== 'all')

  return { filters, setFilters, filtered, options, hasActiveFilters }
}
