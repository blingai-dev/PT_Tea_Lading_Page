import PostsClient from './posts-client'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export default async function PostsPage() {
  const supabase = await createClient()
  const { data: posts, count } = await supabase
    .from('posts')
    .select('id, title, slug, published, published_at, created_at', { count: 'exact' })
    .order('created_at', { ascending: false })

  return <PostsClient initialPosts={posts ?? []} totalRecords={count ?? 0} />
}
