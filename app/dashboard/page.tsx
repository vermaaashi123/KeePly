"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { signOut } from "@/lib/supabase/actions"
import { Button } from "@/components/ui/button"
import JournalList from "@/components/journal-list"
import CreateJournalModal from "@/components/create-journal-modal"

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })
  }, [])

  const handleJournalCreated = () => {
    setIsModalOpen(false)
    setRefreshKey((prev) => prev + 1)
  }

  async function handleLogout() {
    await signOut()
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Journal</h1>
            <p className="text-muted-foreground mt-1">{user?.email}</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => setIsModalOpen(true)} size="lg">
              New Entry
            </Button>
            <Button variant="outline" onClick={handleLogout}>
              Log Out
            </Button>
          </div>
        </div>

        {/* Modal */}
        <CreateJournalModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSuccess={handleJournalCreated}
        />

        {/* Journal List */}
        <JournalList key={refreshKey} />
      </div>
    </main>
  )
}
