export type StatsSummary = {
  pending_count: number
  approved_this_month: number
  total_spend_this_month: number
  currency: string
}

export type SpendingRow = {
  name: string
  amount: number
  currency: string
  count: number
}

export type SpendingBreakdown = {
  by_category: SpendingRow[]
  by_project: SpendingRow[]
  by_trip: SpendingRow[]
}

import type { RequestStatus } from '@/features/requests/types'
export type { RequestStatus }

export type PendingRequest = {
  id: string
  requester_name: string
  description: string
  amount: number
  currency: string
  category: string
  submitted_at: string
  status: RequestStatus
}

export type DashboardData = {
  stats: StatsSummary
  spending: SpendingBreakdown
  pending_requests: PendingRequest[]
}
