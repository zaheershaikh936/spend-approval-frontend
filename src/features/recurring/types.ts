export type Frequency = 'monthly' | 'quarterly'

export interface RecurringRequest {
  id: string
  description: string
  business_reason: string
  amount: number
  currency: string
  category_id: string
  category_name: string
  project_id: string | null
  trip_id: string | null
  frequency: Frequency
  next_run_at: string
  last_run_at: string | null
  active: boolean
  created_at: string
}

export interface RecurringCreate {
  description: string
  business_reason: string
  amount: number
  currency: string
  category_id: string
  project_id?: string
  trip_id?: string
  frequency: Frequency
}
