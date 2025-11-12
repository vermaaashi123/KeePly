"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { BookOpen, Lock, Zap } from "lucide-react"

export default function HomePage() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })
  }, [])

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-foreground" />
            <h1 className="text-xl font-bold text-foreground">Journal</h1>
          </div>
          <div className="flex gap-3">
            {user ? (
              <Link href="/dashboard">
                <Button>Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="outline">Sign In</Button>
                </Link>
                <Link href="/auth/sign-up">
                  <Button>Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-6xl mx-auto px-6 py-20 space-y-12">
        <div className="text-center space-y-6">
          <h2 className="text-5xl font-bold text-foreground text-balance">Your Personal Journaling App</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Write, organize, and reflect on your thoughts. Create rich, beautiful journal entries with tags, search, and
            privacy controls.
          </p>
          <div className="flex gap-3 justify-center pt-4">
            {!user && (
              <>
                <Link href="/auth/sign-up">
                  <Button size="lg">Start Journaling</Button>
                </Link>
                <Link href="/auth/login">
                  <Button size="lg" variant="outline">
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 py-12">
          <div className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow">
            <BookOpen className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Rich Editing</h3>
            <p className="text-muted-foreground">
              Format your entries with bold, italics, lists, and links for beautiful journaling.
            </p>
          </div>
          <div className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow">
            <Zap className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Organize & Search</h3>
            <p className="text-muted-foreground">
              Tag your entries, filter by date, and search across all your journal content instantly.
            </p>
          </div>
          <div className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow">
            <Lock className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Private & Secure</h3>
            <p className="text-muted-foreground">
              Your entries are private by default. Choose which entries to share publicly.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
