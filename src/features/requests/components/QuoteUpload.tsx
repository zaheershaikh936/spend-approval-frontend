'use client'

import { useRef } from 'react'
import { Paperclip, X } from 'lucide-react'
import { Label } from '@/components/ui/label'

type QuoteUploadProps = {
  file: File | null
  onChange: (file: File | null) => void
}

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

export function QuoteUpload({ file, onChange }: QuoteUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleRemove() {
    onChange(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className="flex flex-col gap-1.5">
      <Label>Quote (optional)</Label>

      {file ? (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 px-3 py-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <Paperclip size={14} className="text-muted-foreground shrink-0" />
            <span className="text-sm text-foreground truncate">{file.name}</span>
            <span className="text-xs text-muted-foreground shrink-0">{formatSize(file.size)}</span>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="text-muted-foreground hover:text-foreground transition-colors p-0.5"
            aria-label="Remove file"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex items-center gap-2 rounded-lg border border-dashed border-border px-4 py-3 text-sm text-muted-foreground transition-all hover:border-zinc-400 hover:text-foreground active:scale-[0.99]"
        >
          <Paperclip size={14} />
          Attach quote (PDF, JPG, PNG)
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        className="sr-only"
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />
    </div>
  )
}
