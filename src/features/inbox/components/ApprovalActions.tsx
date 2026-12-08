import { Button } from '@/components/ui/button'
import { Check, X } from 'lucide-react'

type ApprovalActionsProps = {
  onApprove: () => void
  onReject: () => void
  isApproving: boolean
}

export function ApprovalActions({ onApprove, onReject, isApproving }: ApprovalActionsProps) {
  return (
    <div className="flex gap-2.5 pt-0.5">
      <Button
        onClick={onApprove}
        disabled={isApproving}
        size="sm"
        className="flex-1 sm:flex-none gap-1.5"
      >
        <Check size={13} strokeWidth={2.5} />
        {isApproving ? 'Approving…' : 'Approve'}
      </Button>
      <Button
        onClick={onReject}
        disabled={isApproving}
        variant="outline"
        size="sm"
        className="flex-1 sm:flex-none gap-1.5"
      >
        <X size={13} strokeWidth={2.5} />
        Reject
      </Button>
    </div>
  )
}
