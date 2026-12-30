'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onSearch?: () => void
  className?: string
}

export default function InputSearch({ placeholder = 'Tìm kiếm...', value, onChange, onSearch, className }: Props) {
  const [focused, setFocused] = useState(false)

  return (
    <div className={cn('relative flex items-center w-72', className)}>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch?.()}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full h-9 pl-10 pr-4 text-sm bg-white border border-neutral-200 rounded-lg outline-none focus:border-[#246BEF] transition-colors placeholder:text-neutral-400"
      />
      <Search
        size={16}
        className={cn(
          'absolute left-3 transition-colors',
          focused ? 'text-[#246BEF]' : 'text-neutral-400'
        )}
      />
    </div>
  )
}
