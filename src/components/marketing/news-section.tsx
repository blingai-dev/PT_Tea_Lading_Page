import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import PostCard from './post-card'

export default async function NewsSection() {
  const supabase = await createClient()
  const { data: posts } = await supabase
    .from('posts')
    .select('id, title, slug, excerpt, cover_image, published_at')
    .eq('published', true)
    .order('published_at', { ascending: false })
    .limit(3)

  if (!posts || posts.length === 0) return null

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-5xl">
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="text-green-600 text-sm font-semibold uppercase tracking-wide">Blog</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">Tin tức & Kiến thức trà</h2>
          </div>
          <Button asChild variant="outline" className="hidden sm:flex border-green-700 text-green-700 hover:bg-green-50">
            <Link href="/tin-tuc">Xem tất cả</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
        <div className="text-center mt-8 sm:hidden">
          <Button asChild variant="outline" className="border-green-700 text-green-700">
            <Link href="/tin-tuc">Xem tất cả bài viết</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
