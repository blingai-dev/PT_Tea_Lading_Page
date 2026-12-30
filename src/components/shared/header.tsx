import Link from 'next/link'
import NavLinks from './nav-links'
import MobileMenu from './mobile-menu'

export default function Header() {
  return (
    <>
      {/* Announcement bar */}
      <div className="bg-[#1a3c20] text-[#d4b483] text-xs text-center py-2 px-4 tracking-wide">
        🌿 Tinh hoa trà Việt • Sạch – Nguyên Chất – Chuẩn Vị
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-50 bg-[#faf7f2] border-b border-[#e8e0d0]">
        <div className="relative container mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <img src="/images/logo.png" alt="Phúc Trìu" className="h-10 w-10 object-contain flex-shrink-0" />
            <div className="flex flex-col leading-none">
              <span className="text-[#1a3c20] text-lg font-black tracking-wider uppercase">
                Phúc Trìu
              </span>
              <span className="hidden sm:block text-[9px] text-[#8a7355] font-semibold tracking-widest uppercase mt-0.5">
                Trà Thái Nguyên
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <NavLinks />

          {/* Mobile hamburger */}
          <MobileMenu />
        </div>
      </header>
    </>
  )
}
