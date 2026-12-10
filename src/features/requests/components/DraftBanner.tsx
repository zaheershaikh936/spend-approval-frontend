import { Clock, RotateCcw, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Props = {
  savedAt: Date | null
  onRestore: () => void
  onDiscard: () => void
}

function relativeTime(date: Date): string {
  const mins = Math.floor((Date.now() - date.getTime()) / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

export function DraftBanner({ savedAt, onRestore, onDiscard }: Props) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 animate-in fade-in-0 slide-in-from-top-2 duration-300">
      <div className="flex items-center gap-2 min-w-0">
        <Clock size={14} className="shrink-0 text-amber-600" />
        <p className="text-sm text-amber-800 truncate">
          <span className="font-semibold">Unsaved draft</span>
          {savedAt && (
            <span className="text-amber-700"> · saved {relativeTime(savedAt)}</span>
          )}
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={onRestore}
          className="h-7 gap-1 border-amber-300 bg-white text-amber-800 text-xs hover:bg-amber-100 hover:border-amber-400"
        >
          <RotateCcw size={11} />
          Continue editing
        </Button>
        <button
          type="button"
          onClick={onDiscard}
          aria-label="Discard draft"
          className="text-amber-500 hover:text-amber-700 transition-colors"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  )
}
