"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2, Edit2, Eye, EyeOff } from "lucide-react"
import EditJournalModal from "./edit-journal-modal"

interface Journal {
  id: string
  title: string
  content: string
  created_at: string
  updated_at: string
  is_public: boolean
}

interface JournalCardProps {
  journal: Journal
  onUpdate: () => void
}

export default function JournalCard({ journal, onUpdate }: JournalCardProps) {
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const formattedDate = new Date(journal.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this entry?")) return

    setIsDeleting(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.from("journals").delete().eq("id", journal.id)

      if (error) throw error
      onUpdate()
    } catch (error) {
      console.error("Error deleting journal:", error)
      alert("Failed to delete entry")
    } finally {
      setIsDeleting(false)
    }
  }

  async function togglePublic() {
    try {
      const supabase = createClient()
      const { error } = await supabase.from("journals").update({ is_public: !journal.is_public }).eq("id", journal.id)

      if (error) throw error
      onUpdate()
    } catch (error) {
      console.error("Error updating journal:", error)
    }
  }

  const preview = journal.content.substring(0, 150).replace(/<[^>]*>/g, "")

  return (
    <>
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-xl">{journal.title}</CardTitle>
              <CardDescription>{formattedDate}</CardDescription>
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={togglePublic}
                title={journal.is_public ? "Make private" : "Make public"}
              >
                {journal.is_public ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground line-clamp-2">
            {preview}
            {journal.content.length > 150 ? "..." : ""}
          </p>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" size="sm" onClick={() => setIsEditOpen(true)}>
              <Edit2 className="w-4 h-4 mr-1" />
              Edit
            </Button>
            <Button variant="destructive" size="sm" onClick={handleDelete} disabled={isDeleting}>
              <Trash2 className="w-4 h-4 mr-1" />
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <EditJournalModal
        journal={journal}
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSuccess={() => {
          setIsEditOpen(false)
          onUpdate()
        }}
      />
    </>
  )
}
