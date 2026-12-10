export type NotificationType = 'approved' | 'rejected' | 'paid' | 'submitted'

export type Notification = {
  id: string
  type: NotificationType
  message: string
  request_id: string
  read: boolean
  created_at: string
}
