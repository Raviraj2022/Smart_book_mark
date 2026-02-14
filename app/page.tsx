"use client"

import { createClient } from "./lib/supabase/client"

export default function Home() {
  const supabase = createClient()

  const login = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    })
  }

  return (
    <div className="flex h-screen items-center justify-center">
      <button
        onClick={login}
        className="px-6 py-3 bg-black text-white rounded-lg"
      >
        Login with Google
      </button>
    </div>
  )
}
