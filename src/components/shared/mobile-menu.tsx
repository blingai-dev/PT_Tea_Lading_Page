'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'

const navItems = [
  { label: 'Trang Chủ', href: '/', sectionId: null },
  { label: 'Sản Phẩm', href: '/#san-pham', sectionId: 'san-pham' },
  { label: 'Giới Thiệu', href: '/gioi-thieu', sectionId: null },
  { label: 'Liên Hệ', href: '/#lien-he', sectionId: 'lien-he' },
]

export default function MobileMenu() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  function handleScrollClick(e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) {
    e.preventDefault()
    setOpen(false)
    if (pathname === '/') {
      setTimeout(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' }), 50)
    } else {
      router.push(`/#${sectionId}`)
    }
  }

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="text-[#1a3c20] p-1 hover:text-[#c9a84c] transition-colors"
        aria-label={open ? 'Đóng menu' : 'Mở menu'}
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute top-full left-0 right-0 bg-[#faf7f2] border-b border-[#e8e0d0] shadow-md z-50 overflow-hidden"
          >
            <nav className="container mx-auto px-6 py-4 flex flex-col gap-1">
              {navItems.map(({ label, href, sectionId }, i) =>
                sectionId ? (
                  <motion.a
                    key={label}
                    href={href}
                    onClick={(e) => handleScrollClick(e, sectionId)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.18 }}
                    className="text-[#1a3c20] text-sm font-semibold tracking-widest uppercase py-3 border-b border-[#e8e0d0] hover:text-[#c9a84c] transition-colors"
                  >
                    {label}
                  </motion.a>
                ) : (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.18 }}
                  >
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className={`block text-sm font-semibold tracking-widest uppercase py-3 border-b border-[#e8e0d0] transition-colors ${
                        pathname === href ? 'text-[#c9a84c]' : 'text-[#1a3c20] hover:text-[#c9a84c]'
                      }`}
                    >
                      {label}
                    </Link>
                  </motion.div>
                )
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
