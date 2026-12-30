'use client'

import { Ellipsis } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'

export interface ActionItem<T> {
  id: string
  label: string | ((row: T) => string)
  icon?: React.ReactNode
  onClick: (row: T) => void
  hidden?: boolean | ((row: T) => boolean)
  disabled?: boolean | ((row: T) => boolean)
  danger?: boolean
}

interface Props<T> {
  actions: ActionItem<T>[]
  row: T
}

export function ActionMenu<T>({ actions, row }: Props<T>) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const visibleActions = actions.filter((a) => {
    const hidden = typeof a.hidden === 'function' ? a.hidden(row) : a.hidden
    return !hidden
  })

  return (
    <div ref={ref} className="relative flex justify-end">
      <button
        onClick={(e) => { e.stopPropagation(); setOpen((v) => !v) }}
        className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors"
      >
        <Ellipsis size={16} className="text-neutral-400" strokeWidth={1.5} />
      </button>

      {open && (
        <div className="absolute right-0 top-9 z-50 w-44 bg-white border border-neutral-100 rounded-lg shadow-lg py-1 overflow-hidden">
          {visibleActions.map((action) => {
            const disabled = typeof action.disabled === 'function' ? action.disabled(row) : action.disabled
            const label = typeof action.label === 'function' ? action.label(row) : action.label
            return (
              <button
                key={action.id}
                disabled={disabled}
                onClick={(e) => {
                  e.stopPropagation()
                  setOpen(false)
                  action.onClick(row)
                }}
                className={cn(
                  'w-full flex items-center gap-2.5 px-4 py-2 text-sm text-left transition-colors',
                  action.danger
                    ? 'text-red-500 hover:bg-red-50'
                    : 'text-neutral-700 hover:bg-neutral-50',
                  disabled && 'opacity-40 pointer-events-none'
                )}
              >
                {action.icon && <span className="w-4 h-4 flex items-center justify-center">{action.icon}</span>}
                {label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
