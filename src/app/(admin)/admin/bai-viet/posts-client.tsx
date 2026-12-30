'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ColumnDef } from '@tanstack/react-table'
import { Plus, Pencil, Trash2, Eye } from 'lucide-react'
import toast from 'react-hot-toast'
import { DataTable } from '@/components/admin/ui/data-table'
import { ActionMenu, type ActionItem } from '@/components/admin/ui/action-menu'
import ConfirmModal from '@/components/admin/ui/confirm-modal'
import InputSearch from '@/components/admin/ui/input-search'

interface Post {
  id: string
  title: string
  slug: string
  published: boolean
  published_at: string | null
  created_at: string
}

interface Props {
  initialPosts: Post[]
  totalRecords: number
}

const PER_PAGE = 10

export default function PostsClient({ initialPosts, totalRecords }: Props) {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(PER_PAGE)
  const [deleteTarget, setDeleteTarget] = useState<Post | null>(null)
  const [deleting, setDeleting] = useState(false)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return q ? initialPosts.filter((p) => p.title.toLowerCase().includes(q) || p.slug.includes(q)) : initialPosts
  }, [search, initialPosts])

  const paginated = useMemo(() => {
    const start = (page - 1) * perPage
    return filtered.slice(start, start + perPage)
  }, [filtered, page, perPage])

  const totalPage = Math.max(1, Math.ceil(filtered.length / perPage))

  const actions: ActionItem<Post>[] = [
    {
      id: 'edit',
      label: 'Chỉnh sửa',
      icon: <Pencil size={14} />,
      onClick: (row) => router.push(`/admin/bai-viet/${row.id}`),
    },
    {
      id: 'view',
      label: 'Xem trước',
      icon: <Eye size={14} />,
      onClick: (row) => window.open(`/tin-tuc/${row.slug}`, '_blank'),
      hidden: (row) => !row.published,
    },
    {
      id: 'delete',
      label: 'Xóa bài viết',
      icon: <Trash2 size={14} />,
      danger: true,
      onClick: (row) => setDeleteTarget(row),
    },
  ]

  const columns: ColumnDef<Post, any>[] = [
    {
      accessorKey: 'title',
      header: 'Tiêu đề',
      size: 320,
      cell: ({ row }) => (
        <span className="font-medium text-neutral-800 line-clamp-1 max-w-xs block">
          {row.original.title}
        </span>
      ),
    },
    {
      accessorKey: 'slug',
      header: 'Slug',
      size: 200,
      cell: ({ getValue }) => (
        <span className="text-neutral-400 text-xs font-mono">{getValue()}</span>
      ),
    },
    {
      accessorKey: 'published',
      header: 'Trạng thái',
      size: 120,
      cell: ({ getValue }) => {
        const published = getValue<boolean>()
        return (
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
              published ? 'bg-green-50 text-green-700' : 'bg-neutral-100 text-neutral-500'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${published ? 'bg-green-500' : 'bg-neutral-400'}`} />
            {published ? 'Đã xuất bản' : 'Nháp'}
          </span>
        )
      },
    },
    {
      accessorKey: 'published_at',
      header: 'Ngày xuất bản',
      size: 140,
      cell: ({ getValue }) => {
        const val = getValue<string | null>()
        return (
          <span className="text-neutral-500 text-sm">
            {val ? new Date(val).toLocaleDateString('vi-VN') : '—'}
          </span>
        )
      },
    },
    {
      accessorKey: 'created_at',
      header: 'Ngày tạo',
      size: 130,
      cell: ({ getValue }) => (
        <span className="text-neutral-500 text-sm">
          {new Date(getValue<string>()).toLocaleDateString('vi-VN')}
        </span>
      ),
    },
    {
      id: 'actions',
      header: '',
      size: 50,
      cell: ({ row }) => <ActionMenu actions={actions} row={row.original} />,
    },
  ]

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    const res = await fetch(`/api/posts/${deleteTarget.id}`, { method: 'DELETE' })
    setDeleting(false)
    if (res.ok) {
      toast.success('Đã xóa bài viết')
      setDeleteTarget(null)
      router.refresh()
    } else {
      toast.error('Xóa thất bại, thử lại sau')
    }
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-neutral-800">Bài viết</h1>
          <p className="text-sm text-neutral-400 mt-0.5">{totalRecords} bài viết</p>
        </div>
        <Link
          href="/admin/bai-viet/tao-moi"
          className="inline-flex items-center gap-2 bg-[#246BEF] hover:bg-[#1a5cd8] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={16} /> Tạo bài mới
        </Link>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <InputSearch
          placeholder="Tìm theo tiêu đề, slug..."
          value={search}
          onChange={(v) => { setSearch(v); setPage(1) }}
        />
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={paginated}
        totalRecords={filtered.length}
        totalPage={totalPage}
        currentPage={page}
        perPage={perPage}
        onPageChange={setPage}
        onPerPageChange={(p) => { setPerPage(p); setPage(1) }}
      />

      {/* Delete modal */}
      <ConfirmModal
        open={!!deleteTarget}
        title="Xóa bài viết"
        description={`Bạn có chắc muốn xóa bài "${deleteTarget?.title}"? Hành động này không thể hoàn tác.`}
        confirmLabel="Xóa"
        loading={deleting}
        onConfirm={handleDelete}
        onClose={() => setDeleteTarget(null)}
        danger
      />
    </div>
  )
}
