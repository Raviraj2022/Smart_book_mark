"use client"

import { createClient } from "../lib/supabase/client"
import { Bookmark } from "./DashboardClient"

interface BookmarkListProps {
  bookmarks: Bookmark[]
  setBookmarks: React.Dispatch<React.SetStateAction<Bookmark[]>>
}

export default function BookmarkList({
  bookmarks,
  setBookmarks,
}: BookmarkListProps) {
  const supabase = createClient()

  const deleteBookmark = async (id: string) => {
    // Optimistic UI
    setBookmarks((prev) => prev.filter((b) => b.id !== id))

    await supabase.from("bookmarks").delete().eq("id", id)
  }
console.log(bookmarks);
  return (
    <div className="mt-6">
      {bookmarks.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <p className="text-lg font-medium">No bookmarks yet</p>
          <p className="text-sm mt-2">Add your first bookmark above 🚀</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookmarks.map((b) => (
            <div
              key={b.id}
              className="group bg-white shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 rounded-xl p-4 flex justify-between items-center"
            >
              <div className="flex flex-col">
                <a
                  href={b.url}
                  target="_blank"
                  className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition"
                >
                  {b.title}
                </a>
                <span className="text-sm text-gray-500 truncate max-w-xs">
                  {b.url}
                </span>
              </div>

              <button
                onClick={() => deleteBookmark(b.id)}
                className="opacity-0 group-hover:opacity-100 bg-red-50 text-red-500 hover:bg-red-100 px-3 py-1 rounded-lg text-sm transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
