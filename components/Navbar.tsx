"use client"

import { createClient } from "../app/lib/supabase/client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { User } from "@supabase/supabase-js"

export default function Navbar() {
  const supabase = createClient()
  const router = useRouter()
//   const [user, setUser] = useState<any>(null)
const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)
    }

    getUser()
  }, [])

  const logout = async () => {
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  return (
    <nav className="w-full bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shadow-sm">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg"></div>
        <span className="text-xl font-bold text-gray-800">
          SmartBookmark
        </span>
      </div>

      {/* Right Side */}
     {user && (
  <div className="flex items-center space-x-3">
    
    {/* Profile Section */}
    <div className="flex items-center space-x-2 max-w-[140px] sm:max-w-none">
      <Image
        src={user.user_metadata?.avatar_url}
        alt="avatar"
        width={32}
        height={32}
        className="rounded-full"
      />

      {/* Hide name on very small screens */}
      <span className="hidden sm:block text-gray-700 font-medium truncate">
        {user.user_metadata?.full_name}
      </span>
    </div>

    {/* Logout Button */}
    <button
      onClick={logout}
      className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition"
    >
      Logout
    </button>
  </div>
)}

    </nav>
  )
}
