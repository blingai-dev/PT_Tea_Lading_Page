'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

const navItems = [
  { label: 'Trang Chủ', href: '/', sectionId: null },
  { label: 'Sản Phẩm', href: '/#san-pham', sectionId: 'san-pham' },
  { label: 'Giới Thiệu', href: '/gioi-thieu', sectionId: null },
  { label: 'Liên Hệ', href: '/#lien-he', sectionId: 'lien-he' },
]

export default function NavLinks() {
  const pathname = usePathname()
  const router = useRouter()

  function handleScrollClick(e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) {
    e.preventDefault()
    if (pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      router.push(`/#${sectionId}`)
    }
  }

  return (
    <nav className="hidden lg:flex items-center gap-7 text-[13px] font-semibold text-[#1a3c20] tracking-wide uppercase">
      {navItems.map(({ label, href, sectionId }) =>
        sectionId ? (
          <a
            key={label}
            href={href}
            onClick={(e) => handleScrollClick(e, sectionId)}
            className="hover:text-[#c9a84c] transition-colors cursor-pointer"
          >
            {label}
          </a>
        ) : (
          <Link
            key={label}
            href={href}
            className={pathname === href ? 'border-b-2 border-[#1a3c20] pb-0.5' : 'hover:text-[#c9a84c] transition-colors'}
          >
            {label}
          </Link>
        )
      )}
    </nav>
  )
}
