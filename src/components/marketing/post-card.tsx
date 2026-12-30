import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'

interface PostCardProps {
  post: {
    id: string
    title: string
    slug: string
    excerpt: string
    cover_image: string | null
    published_at: string | null
  }
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
      <div className="bg-green-100 h-40 flex items-center justify-center overflow-hidden">
        {post.cover_image ? (
          <img
            src={post.cover_image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <span className="text-4xl">🍵</span>
        )}
      </div>
      <CardContent className="p-4">
        <p className="text-xs text-muted-foreground mb-2">
          {post.published_at
            ? new Date(post.published_at).toLocaleDateString('vi-VN')
            : ''}
        </p>
        <Link href={`/tin-tuc/${post.slug}`} className="hover:text-green-700">
          <h3 className="font-semibold line-clamp-2 mb-2">{post.title}</h3>
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
      </CardContent>
    </Card>
  )
}
