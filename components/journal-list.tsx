"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import JournalCard from "./journal-card"
import { Search, Calendar } from "lucide-react"

interface Journal {
  id: string
  title: string
  content: string
  created_at: string
  updated_at: string
  is_public: boolean
}

export default function JournalList() {
  const [journals, setJournals] = useState<Journal[]>([])
  const [filteredJournals, setFilteredJournals] = useState<Journal[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterDate, setFilterDate] = useState("")

  useEffect(() => {
    fetchJournals()
  }, [])

  async function fetchJournals() {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("journals").select("*").order("created_at", { ascending: false })

      if (error) throw error
      setJournals(data || [])
      setFilteredJournals(data || [])
    } catch (error) {
      console.error("Error fetching journals:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let filtered = journals

    if (searchTerm) {
      filtered = filtered.filter(
        (j) =>
          j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          j.content.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (filterDate) {
      filtered = filtered.filter((j) => new Date(j.created_at).toISOString().split("T")[0] === filterDate)
    }

    setFilteredJournals(filtered)
  }, [searchTerm, filterDate, journals])

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Loading your journals...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col gap-3 md:flex-row md:gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search entries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground mt-3" />
          <Input type="date" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} className="w-40" />
          {filterDate && (
            <Button variant="outline" onClick={() => setFilterDate("")} className="px-3">
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Journals */}
      {filteredJournals.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              {journals.length === 0 ? "No entries yet. Create one to get started!" : "No entries match your search."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {filteredJournals.map((journal) => (
            <JournalCard key={journal.id} journal={journal} onUpdate={fetchJournals} />
          ))}
        </div>
      )}
    </div>
  )
}
