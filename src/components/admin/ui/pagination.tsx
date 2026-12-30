'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useMemo } from 'react'
import { cn } from '@/lib/utils'

function makePagination(total: number, current: number, maxVisible = 5): (number | '...')[] {
  if (total <= maxVisible) return Array.from({ length: total }, (_, i) => i + 1)
  const half = Math.floor(maxVisible / 2)
  let start = Math.max(1, current - half)
  let end = Math.min(total, start + maxVisible - 1)
  if (end - start + 1 < maxVisible) start = Math.max(1, end - maxVisible + 1)

  const pages: (number | '...')[] = []
  if (start > 1) { pages.push(1); if (start > 2) pages.push('...') }
  for (let i = start; i <= end; i++) pages.push(i)
  if (end < total) { if (end < total - 1) pages.push('...'); pages.push(total) }
  return pages
}

const PAGE_SIZES = [5, 10, 20, 30]

interface Props {
  totalPage: number
  currentPage: number
  perPage: number
  totalRecords: number
  hasData: boolean
  isLoading: boolean
  onPageChange: (page: number) => void
  onPerPageChange?: (perPage: number) => void
}

export default function AdminPagination({
  totalPage, currentPage, perPage, totalRecords,
  hasData, isLoading, onPageChange, onPerPageChange,
}: Props) {
  const pages = useMemo(() => makePagination(totalPage, currentPage), [totalPage, currentPage])

  if (isLoading || !hasData) return null

  const from = perPage * (currentPage - 1) + 1
  const to = Math.min(perPage * currentPage, totalRecords)

  return (
    <div className="flex items-center justify-between gap-3 px-4 h-[52px] border-t border-neutral-100">
      {/* Record count */}
      <span className="text-xs text-neutral-500">
        Hiển thị {from}–{to} / {totalRecords} bản ghi
      </span>

      <div className="flex items-center gap-2">
        {/* Prev */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="h-7 w-7 flex items-center justify-center rounded border border-neutral-200 text-neutral-600 disabled:opacity-40 hover:bg-neutral-50 transition-colors"
        >
          <ChevronLeft size={16} />
        </button>

        {/* Pages */}
        <div className="flex items-center gap-1">
          {pages.map((p, i) =>
            typeof p === 'string' ? (
              <span key={`ellipsis-${i}`} className="w-7 text-center text-neutral-400 text-xs">…</span>
            ) : (
              <button
                key={p}
                onClick={() => onPageChange(p)}
                className={cn(
                  'h-7 w-7 flex items-center justify-center rounded text-xs font-medium transition-colors',
                  p === currentPage
                    ? 'bg-[#246BEF] text-white pointer-events-none'
                    : 'border border-neutral-200 text-neutral-500 hover:bg-neutral-50'
                )}
              >
                {p}
              </button>
            )
          )}
        </div>

        {/* Next */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPage}
          className="h-7 w-7 flex items-center justify-center rounded border border-neutral-200 text-neutral-600 disabled:opacity-40 hover:bg-neutral-50 transition-colors"
        >
          <ChevronRight size={16} />
        </button>

        {/* Per page */}
        {onPerPageChange && (
          <>
            <div className="h-5 w-px bg-neutral-200 mx-1" />
            <select
              value={perPage}
              onChange={(e) => onPerPageChange(Number(e.target.value))}
              className="h-7 text-xs border border-neutral-200 rounded px-2 text-neutral-600 bg-white cursor-pointer"
            >
              {PAGE_SIZES.map((s) => (
                <option key={s} value={s}>{s} / trang</option>
              ))}
            </select>
          </>
        )}
      </div>
    </div>
  )
}
