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
        className="flex-1 gap-1.5 h-11 sm:h-9 text-sm sm:text-xs"
      >
        <Check size={15} strokeWidth={2.5} />
        {isApproving ? 'Approving…' : 'Approve'}
      </Button>
      <Button
        onClick={onReject}
        disabled={isApproving}
        variant="outline"
        className="flex-1 gap-1.5 h-11 sm:h-9 text-sm sm:text-xs"
      >
        <X size={15} strokeWidth={2.5} />
        Reject
      </Button>
    </div>
  )
}
