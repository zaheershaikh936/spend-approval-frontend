'use client'

import { useState } from 'react'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { rejectRequest } from '../services/inbox.service'

type RejectDialogProps = {
  open: boolean
  onClose: () => void
  requestId: string
  description: string
  onSuccess: () => void
}

export function RejectDialog({ open, onClose, requestId, description, onSuccess }: RejectDialogProps) {
  const [reason, setReason] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleClose() {
    if (isSubmitting) return
    setReason('')
    setError(null)
    onClose()
  }

  async function handleSubmit() {
    setIsSubmitting(true)
    setError(null)
    try {
      await rejectRequest(requestId, reason.trim())
      setReason('')
      onSuccess()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Rejection failed. Please try again.')
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(isOpen) => { if (!isOpen) handleClose() }}>
      <DialogContent className="sm:max-w-md" showCloseButton={!isSubmitting}>
        <DialogHeader>
          <DialogTitle>Reject request</DialogTitle>
          <DialogDescription className="line-clamp-2">{description}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="reject-reason">Reason for rejection</Label>
          <Textarea
            id="reject-reason"
            placeholder="Explain why this request is being rejected…"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="min-h-24 resize-none"
            autoFocus
          />
          {error && <p className="text-xs text-destructive">{error}</p>}
        </div>

        <DialogFooter>
          <Button variant="outline" size="sm" onClick={handleClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleSubmit}
            disabled={isSubmitting || reason.trim().length < 5}
          >
            {isSubmitting ? 'Rejecting…' : 'Reject request'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
