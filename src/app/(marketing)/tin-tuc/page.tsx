import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'
import Header from '@/components/shared/header'
import Footer from '@/components/shared/footer'
import PostCard from '@/components/marketing/post-card'

export const metadata: Metadata = {
  title: 'Tin Tức & Kiến Thức Trà',
  description: 'Cập nhật tin tức, kiến thức và các bài viết hay về trà từ Phúc Trí Trà.',
}

export default async function NewsPage() {
  const supabase = await createClient()
  const { data: posts } = await supabase
    .from('posts')
    .select('id, title, slug, excerpt, cover_image, published_at')
    .eq('published', true)
    .order('published_at', { ascending: false })

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-center mb-4">Tin Tức & Kiến Thức Trà</h1>
        <p className="text-center text-muted-foreground mb-12">
          Khám phá thế giới trà qua các bài viết chuyên sâu từ Phúc Trí Trà
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts?.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
        {(!posts || posts.length === 0) && (
          <p className="text-center text-muted-foreground py-16">Chưa có bài viết nào.</p>
        )}
      </main>
      <Footer />
    </>
  )
}
