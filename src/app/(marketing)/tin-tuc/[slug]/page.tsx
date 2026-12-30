import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'
import Header from '@/components/shared/header'
import Footer from '@/components/shared/footer'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data: post } = await supabase
    .from('posts')
    .select('title, meta_title, meta_description, meta_keywords')
    .eq('slug', slug)
    .eq('published', true)
    .single()

  if (!post) return {}

  return {
    title: post.meta_title || post.title,
    description: post.meta_description,
    keywords: post.meta_keywords?.split(',').map((k: string) => k.trim()),
  }
}

export default async function PostDetailPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()
  const { data: post } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single()

  if (!post) notFound()

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-16 max-w-3xl">
        {post.cover_image && (
          <img
            src={post.cover_image}
            alt={post.title}
            className="w-full h-64 object-cover rounded-xl mb-8"
          />
        )}
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <p className="text-sm text-muted-foreground mb-8">
          {post.published_at
            ? new Date(post.published_at).toLocaleDateString('vi-VN')
            : ''}
        </p>
        <article
          className="prose prose-green max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </main>
      <Footer />
    </>
  )
}
