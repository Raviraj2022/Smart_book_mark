"use client"

import { useState } from "react"
import { createClient } from "../lib/supabase/client"

type Bookmark = {
  id: string
  title: string
  url: string
  user_id: string
  created_at: string
}

export default function BookmarkForm({
  userId,
  setBookmarks,
}: {
  userId: string
  setBookmarks: React.Dispatch<React.SetStateAction<Bookmark[]>>
}) {
  const supabase = createClient()
  const [title, setTitle] = useState("")
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)

  const addBookmark = async () => {
     if (!title.trim() || !url.trim()) {
    alert("Title and URL are required")
    return
  }

    setLoading(true)

    const { data, error } = await supabase
      .from("bookmarks")
      .insert({
        title,
        url,
        user_id: userId,
      })
      .select()
      .single()

    if (!error && data) {
      setBookmarks((prev) => [data, ...prev])
      setTitle("")
      setUrl("")
    }

    setLoading(false)
  }

  return (
    <div className="bg-white shadow-sm border border-gray-200 rounded-xl p-6 mb-8">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        Add New Bookmark
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Title
          </label>
          <input
            type="text"
            placeholder="e.g. Google"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            URL
          </label>
          <input
            type="url"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <button
          onClick={addBookmark}
          disabled={!title || !url || loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium py-2.5 rounded-lg transition"
        >
          {loading ? "Adding..." : "Add Bookmark"}
        </button>
      </div>
    </div>
  )
}
