export type FinanceRequest = {
  id: string
  requester_name: string
  description: string
  amount: number
  currency: string
  category: string
  project?: string
  trip?: string
  approved_at: string
  paid_at?: string
  status: 'approved' | 'paid'
  approved_by: string
}

export type FinanceFiltersState = {
  payment_status: 'all' | 'unpaid' | 'paid'
  category: string
  project: string
  trip: string
  currency: string
}

export type FilterOptions = {
  categories: string[]
  projects: string[]
  trips: string[]
  currencies: string[]
}
