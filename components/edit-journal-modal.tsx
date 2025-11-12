"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import RichTextEditor from "./rich-text-editor"

interface Journal {
  id: string
  title: string
  content: string
}

interface EditJournalModalProps {
  journal: Journal
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function EditJournalModal({ journal, isOpen, onClose, onSuccess }: EditJournalModalProps) {
  const [title, setTitle] = useState(journal.title)
  const [content, setContent] = useState(journal.content)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleUpdate() {
    if (!title.trim() || !content.trim()) {
      setError("Title and content are required")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      const { error: err } = await supabase
        .from("journals")
        .update({ title, content, updated_at: new Date().toISOString() })
        .eq("id", journal.id)

      if (err) throw err
      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update entry")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Journal Entry</DialogTitle>
          <DialogDescription>Update your journal entry</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          {error && <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md">{error}</div>}
          <div className="space-y-2">
            <label htmlFor="edit-title" className="text-sm font-medium">
              Title
            </label>
            <Input
              id="edit-title"
              placeholder="Entry title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={loading}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="edit-content" className="text-sm font-medium">
              Content
            </label>
            <RichTextEditor value={content} onChange={setContent} disabled={loading} />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button onClick={handleUpdate} disabled={loading}>
              {loading ? "Updating..." : "Update Entry"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
