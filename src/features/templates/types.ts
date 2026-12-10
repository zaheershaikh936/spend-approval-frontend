export interface RequestTemplate {
  id: string
  name: string
  description: string
  business_reason: string
  amount: number
  currency: string
  category_id: string
  project_id: string | null
  trip_id: string | null
}

export interface TemplateCreate {
  name: string
  description: string
  business_reason: string
  amount: number
  currency: string
  category_id: string
  project_id?: string
  trip_id?: string
}
