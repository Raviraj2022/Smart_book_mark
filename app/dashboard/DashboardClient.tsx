"use client"

import { useState } from "react"
import BookmarkForm from "./BookmarkForm"
import BookmarkList from "./BookmarkList"

export type Bookmark = {
  id: string
  title: string
  url: string
  user_id: string
  created_at: string
}

interface DashboardClientProps {
  initialBookmarks: Bookmark[]
  userId: string
}

export default function DashboardClient({
  initialBookmarks,
  userId,
}: DashboardClientProps) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(
    initialBookmarks ?? []
  )

  return (
    <>
      <BookmarkForm
        userId={userId}
        setBookmarks={setBookmarks}
      />

      <BookmarkList
        bookmarks={bookmarks}
        setBookmarks={setBookmarks}
      />
    </>
  )
}
