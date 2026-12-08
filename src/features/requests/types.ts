export type RequestStatus = 'pending' | 'approved' | 'rejected' | 'paid' | 'unpaid'

export type UserRequest = {
  id: string
  description: string
  amount: number
  currency: string
  category: string
  status: RequestStatus
  submitted_at: string
  rejection_reason?: string
  project?: string
  trip?: string
}

export type Category = {
  id: string
  name: string
  requires_project: boolean
  requires_trip: boolean
}

export type Project = { id: string; name: string }
export type Trip = { id: string; name: string; destination?: string }

export type RequestConfig = {
  categories: Category[]
  projects: Project[]
  trips: Trip[]
  currencies: string[]
}
