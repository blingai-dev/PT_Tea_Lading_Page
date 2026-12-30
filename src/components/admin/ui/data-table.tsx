'use client'

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import AdminPagination from './pagination'

interface DataTableProps<T> {
  columns: ColumnDef<T, any>[]
  data: T[]
  isLoading?: boolean
  totalRecords?: number
  totalPage?: number
  currentPage?: number
  perPage?: number
  onPageChange?: (page: number) => void
  onPerPageChange?: (perPage: number) => void
  minHeight?: string
}

const SKELETON_ROWS = 8

export function DataTable<T>({
  columns,
  data,
  isLoading = false,
  totalRecords = 0,
  totalPage = 1,
  currentPage = 1,
  perPage = 10,
  onPageChange,
  onPerPageChange,
  minHeight = '500px',
}: DataTableProps<T>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualSorting: true,
  })

  return (
    <div className="w-full overflow-hidden bg-white rounded-lg border border-neutral-100">
      {/* Table */}
      <div className="relative overflow-auto" style={{ minHeight }}>
        <table className="w-full caption-bottom text-sm">
          <thead className="[&_tr]:border-b">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="h-10 px-4 text-left align-middle text-[#607097] bg-neutral-50 text-xs font-semibold uppercase sticky top-0 z-10 border-b border-gray-100 whitespace-nowrap"
                    style={{ width: header.getSize() }}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody className="bg-white divide-y divide-gray-100">
            {isLoading
              ? Array.from({ length: SKELETON_ROWS }).map((_, i) => (
                  <tr key={i} className="hover:bg-neutral-50">
                    {columns.map((_, j) => (
                      <td key={j} className="px-4 py-3">
                        <div className="h-4 bg-neutral-100 rounded animate-pulse w-full" />
                      </td>
                    ))}
                  </tr>
                ))
              : table.getRowModel().rows.length > 0
              ? (
                <AnimatePresence>
                  {table.getRowModel().rows.map((row) => (
                    <motion.tr
                      key={row.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.15 }}
                      className="hover:bg-neutral-50 transition-colors"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td
                          key={cell.id}
                          className="px-4 py-3 text-neutral-700 text-sm align-middle whitespace-nowrap"
                          style={{ width: cell.column.getSize() }}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </motion.tr>
                  ))}
                </AnimatePresence>
              )
              : null}
          </tbody>
        </table>

        {/* Empty state */}
        {!isLoading && table.getRowModel().rows.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-white" style={{ top: 40 }}>
            <div className="text-center py-16">
              <p className="text-gray-400 text-base font-medium">Chưa có dữ liệu</p>
              <p className="text-gray-300 text-sm mt-1">Thêm bài viết đầu tiên để bắt đầu</p>
            </div>
          </div>
        )}
      </div>

      {/* Pagination */}
      <AdminPagination
        totalPage={totalPage}
        currentPage={currentPage}
        perPage={perPage}
        totalRecords={totalRecords}
        hasData={table.getRowModel().rows.length > 0}
        isLoading={isLoading}
        onPageChange={onPageChange ?? (() => {})}
        onPerPageChange={onPerPageChange}
      />
    </div>
  )
}
