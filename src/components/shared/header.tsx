import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg text-green-800">
          Phúc Trí Trà
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/" className="hover:text-green-700 transition-colors">Trang chủ</Link>
          <Link href="/#san-pham" className="hover:text-green-700 transition-colors">Sản phẩm</Link>
          <Link href="/tin-tuc" className="hover:text-green-700 transition-colors">Tin tức</Link>
          <Link href="/#lien-he" className="hover:text-green-700 transition-colors">Liên hệ</Link>
        </nav>
        <Button asChild size="sm" className="bg-green-700 hover:bg-green-800">
          <Link href="/#lien-he">Mua ngay</Link>
        </Button>
      </div>
    </header>
  )
}
