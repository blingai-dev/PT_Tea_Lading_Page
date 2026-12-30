'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import TiptapEditor from '@/components/admin/ui/tiptap-editor'
import toast from 'react-hot-toast'
import { ArrowLeft, Save, FileText } from 'lucide-react'
import type { Post } from '@/types'
import Link from 'next/link'

interface PostFormProps {
  post?: Partial<Post>
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

const FieldLabel = ({ children, required }: { children: React.ReactNode; required?: boolean }) => (
  <label className="text-[13px] font-medium text-[#3E4866] mb-1.5 block">
    {children}
    {required && <span className="text-[#DC2626] ml-1">*</span>}
  </label>
)

const inputClass = 'border-[#D3D7E4] focus-visible:border-[#246BEF] focus-visible:ring-0 text-sm bg-white'

export default function PostForm({ post }: PostFormProps) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [title, setTitle] = useState(post?.title ?? '')
  const [slug, setSlug] = useState(post?.slug ?? '')
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? '')
  const [content, setContent] = useState(post?.content ?? '')
  const [coverImage, setCoverImage] = useState(post?.cover_image ?? '')
  const [published, setPublished] = useState(post?.published ?? false)
  const [metaTitle, setMetaTitle] = useState(post?.meta_title ?? '')
  const [metaDesc, setMetaDesc] = useState(post?.meta_description ?? '')
  const [metaKeywords, setMetaKeywords] = useState(post?.meta_keywords ?? '')

  const handleTitleChange = (val: string) => {
    setTitle(val)
    if (!post?.id) setSlug(slugify(val))
  }

  const handleSave = useCallback(async (asDraft = false) => {
    if (!title.trim()) { toast.error('Vui lòng nhập tiêu đề'); return }
    if (!slug.trim()) { toast.error('Vui lòng nhập slug'); return }

    setSaving(true)
    const payload = {
      title,
      slug,
      excerpt,
      content,
      cover_image: coverImage || null,
      published: asDraft ? false : published,
      published_at: (!asDraft && published) ? new Date().toISOString() : post?.published_at ?? null,
      meta_title: metaTitle || null,
      meta_description: metaDesc || null,
      meta_keywords: metaKeywords || null,
    }

    const url = post?.id ? `/api/posts/${post.id}` : '/api/posts'
    const method = post?.id ? 'PUT' : 'POST'

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    setSaving(false)
    if (res.ok) {
      toast.success(post?.id ? 'Đã cập nhật bài viết' : 'Đã tạo bài viết')
      router.push('/admin/bai-viet')
      router.refresh()
    } else {
      const err = await res.json()
      toast.error(err.message ?? 'Có lỗi xảy ra')
    }
  }, [title, slug, excerpt, content, coverImage, published, metaTitle, metaDesc, metaKeywords, post, router])

  return (
    <div className="space-y-5 pb-20">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/admin/bai-viet">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-[#3E4866] hover:bg-[#F0F2F8]">
            <ArrowLeft size={16} />
          </Button>
        </Link>
        <h1 className="text-xl font-semibold text-[#1A2033]">
          {post?.id ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}
        </h1>
      </div>

      <Tabs defaultValue="content">
        <TabsList className="bg-[#F0F2F8] border border-[#E4E8F0]">
          <TabsTrigger value="content" className="data-[state=active]:bg-white data-[state=active]:shadow-sm text-sm">
            Nội dung
          </TabsTrigger>
          <TabsTrigger value="seo" className="data-[state=active]:bg-white data-[state=active]:shadow-sm text-sm">
            SEO
          </TabsTrigger>
        </TabsList>

        {/* ── Content Tab ─────────────────────────────────────────────────── */}
        <TabsContent value="content" className="mt-5 space-y-5">
          {/* Title */}
          <div>
            <FieldLabel required>Tiêu đề</FieldLabel>
            <Input
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Nhập tiêu đề bài viết"
              className={inputClass}
            />
          </div>

          {/* Slug */}
          <div>
            <FieldLabel required>Slug (URL)</FieldLabel>
            <Input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="ten-bai-viet"
              className={inputClass}
            />
            <p className="text-xs text-[#8A94A6] mt-1">
              URL: phuctriutea.com.vn/tin-tuc/<strong className="text-[#3E4866]">{slug || 'ten-bai-viet'}</strong>
            </p>
          </div>

          {/* Excerpt */}
          <div>
            <FieldLabel>Mô tả ngắn</FieldLabel>
            <Textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Mô tả ngắn hiển thị ở trang danh sách..."
              rows={2}
              className={inputClass}
            />
          </div>

          {/* Cover image */}
          <div>
            <FieldLabel>URL ảnh bìa</FieldLabel>
            <Input
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="https://..."
              className={inputClass}
            />
            {coverImage && (
              <div className="mt-2 rounded-lg overflow-hidden border border-[#E4E8F0] w-48 h-28">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={coverImage} alt="Ảnh bìa" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Editor */}
          <TiptapEditor
            label="Nội dung"
            value={content}
            onChange={setContent}
            placeholder="Bắt đầu viết nội dung bài viết..."
          />

          {/* Publish toggle */}
          <div className="flex items-center justify-between p-4 border border-[#E4E8F0] rounded-lg bg-[#F8F9FB]">
            <div>
              <p className="text-sm font-medium text-[#1A2033]">Trạng thái xuất bản</p>
              <p className="text-xs text-[#8A94A6] mt-0.5">
                {published ? 'Bài viết sẽ hiển thị công khai' : 'Lưu dưới dạng nháp, không hiển thị'}
              </p>
            </div>
            <Switch
              checked={published}
              onCheckedChange={setPublished}
              className="data-[state=checked]:bg-green-600"
            />
          </div>
        </TabsContent>

        {/* ── SEO Tab ─────────────────────────────────────────────────────── */}
        <TabsContent value="seo" className="mt-5 space-y-5">
          <div className="p-5 border border-[#E4E8F0] rounded-lg bg-white space-y-5">
            <h3 className="text-sm font-semibold text-[#1A2033]">Cài đặt SEO</h3>

            <div>
              <FieldLabel>Meta Title</FieldLabel>
              <Input
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder={title || 'Meta title...'}
                className={inputClass}
              />
              <p className="text-xs text-[#8A94A6] mt-1">
                <span className={metaTitle.length > 60 ? 'text-destructive' : ''}>
                  {metaTitle.length}
                </span>/60 ký tự
              </p>
            </div>

            <div>
              <FieldLabel>Meta Description</FieldLabel>
              <Textarea
                value={metaDesc}
                onChange={(e) => setMetaDesc(e.target.value)}
                placeholder={excerpt || 'Meta description...'}
                rows={3}
                className={inputClass}
              />
              <p className="text-xs text-[#8A94A6] mt-1">
                <span className={metaDesc.length > 160 ? 'text-destructive' : ''}>
                  {metaDesc.length}
                </span>/160 ký tự
              </p>
            </div>

            <div>
              <FieldLabel>Keywords</FieldLabel>
              <Input
                value={metaKeywords}
                onChange={(e) => setMetaKeywords(e.target.value)}
                placeholder="từ khóa 1, từ khóa 2, từ khóa 3"
                className={inputClass}
              />
            </div>
          </div>

          {/* SEO Preview */}
          {(metaTitle || title) && (
            <div className="p-4 border border-[#E4E8F0] rounded-lg bg-white space-y-1.5">
              <p className="text-xs font-medium text-[#8A94A6] uppercase tracking-wide mb-3">Xem trước Google</p>
              <p className="text-blue-600 text-lg hover:underline cursor-pointer truncate">{metaTitle || title}</p>
              <p className="text-green-700 text-sm">phuctriutea.com.vn/tin-tuc/{slug}</p>
              <p className="text-gray-600 text-sm line-clamp-2">{metaDesc || excerpt || 'Mô tả bài viết sẽ hiển thị ở đây...'}</p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* ── Action Buttons (fixed bottom) ───────────────────────────────── */}
      <div className="fixed bottom-0 left-60 right-0 flex items-center justify-between px-6 py-3 bg-white border-t border-[#E4E8F0] shadow-[0_-1px_8px_rgba(0,0,0,0.06)] z-10">
        <Link href="/admin/bai-viet">
          <Button variant="ghost" className="text-[#8A94A6] hover:text-[#3E4866]">
            Hủy
          </Button>
        </Link>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => handleSave(true)}
            disabled={saving}
            className="border-[#D3D7E4] text-[#3E4866] hover:bg-[#F0F2F8]"
          >
            <FileText size={15} className="mr-1.5" />
            Lưu nháp
          </Button>
          <Button
            onClick={() => handleSave(false)}
            disabled={saving}
            className="bg-green-700 hover:bg-green-800 text-white"
          >
            <Save size={15} className="mr-1.5" />
            {saving ? 'Đang lưu...' : published ? 'Xuất bản' : 'Lưu'}
          </Button>
        </div>
      </div>
    </div>
  )
}
