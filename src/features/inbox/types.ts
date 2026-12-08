export type InboxRequest = {
  id: string
  requester_name: string
  description: string
  amount: number
  currency: string
  category: string
  project?: string
  trip?: string
  submitted_at: string
  approval_step: string
  quote_url?: string
}
