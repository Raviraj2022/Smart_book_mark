import { createClient } from "../lib/supabase/server"
import BookmarkList from "./BookmarkList"
import BookmarkForm from "./BookmarkForm"
// import 
  import DashboardClient from "./DashboardClient"

export default async function Dashboard() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: bookmarks } = await supabase
    .from("bookmarks")
    .select("*")
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-8">My Bookmarks</h1>

        <DashboardClient
          initialBookmarks={bookmarks || []}
          userId={user!.id}
        />
      </div>
    </div>
  )
}
