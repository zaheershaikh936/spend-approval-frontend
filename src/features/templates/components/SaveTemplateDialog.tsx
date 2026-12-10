'use client'

import { useState } from 'react'
import { BookmarkPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { TemplateCreate } from '../types'

interface Props {
  formValues: Omit<TemplateCreate, 'name'>
  onSave: (data: TemplateCreate) => void
  isSaving: boolean
}

export function SaveTemplateDialog({ formValues, onSave, isSaving }: Props) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')

  function handleSave() {
    if (!name.trim()) return
    onSave({ ...formValues, name: name.trim() })
    setOpen(false)
    setName('')
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="gap-2 text-slate-600"
        onClick={() => setOpen(true)}
      >
        <BookmarkPlus size={15} strokeWidth={1.75} />
        Save as template
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Save as template</DialogTitle>
          </DialogHeader>
          <div className="py-2">
            <Label htmlFor="template-name" className="text-sm mb-1.5 block">
              Template name
            </Label>
            <Input
              id="template-name"
              placeholder="e.g. Monthly SaaS subscription"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleSave() } }}
              autoFocus
            />
            <p className="text-xs text-slate-400 mt-2">
              Saves description, amount, currency, and category so you can reuse this request quickly.
            </p>
          </div>
          <DialogFooter>
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleSave} disabled={!name.trim() || isSaving}>
              {isSaving ? 'Saving…' : 'Save template'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
