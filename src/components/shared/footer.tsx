import Link from 'next/link'
import { Phone, MessageCircle, Globe } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#111c14]">
      {/* Tagline */}
      <div className="border-b border-[#2a4a30] py-8 text-center">
        <p className="text-[#c9a84c] text-sm italic font-light tracking-widest">
          🌿 Trà Phúc Trìu – Sương giữ hương, xuân vừa thức
        </p>
      </div>

      {/* Links */}
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="text-white font-black text-lg uppercase tracking-wider mb-1">Phúc Trìu</div>
          <div className="text-[#c9a84c] text-[10px] tracking-widest uppercase mb-4">Trà Thái Nguyên</div>
          <p className="text-[#6b8c6e] text-sm leading-relaxed">
            Thương hiệu trà Việt Nam thượng hạng, tuyển chọn từ những vùng trà nổi tiếng nhất cả nước.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5">Liên kết</h4>
          <ul className="space-y-3 text-sm">
            {[
              { href: '/', label: 'Trang chủ' },
              { href: '/#san-pham', label: 'Sản phẩm' },
              { href: '/gioi-thieu', label: 'Giới thiệu' },
              { href: '/#lien-he', label: 'Liên hệ' },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[#6b8c6e] hover:text-[#c9a84c] transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5">Liên hệ</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="tel:0965684128" className="flex items-center gap-2 text-[#6b8c6e] hover:text-[#c9a84c] transition-colors">
                <Phone className="h-4 w-4 flex-shrink-0" /> 0965 684 128
              </a>
            </li>
            <li>
              <a href="https://zalo.me/0965684128" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[#6b8c6e] hover:text-[#c9a84c] transition-colors">
                <MessageCircle className="h-4 w-4 flex-shrink-0" /> Zalo
              </a>
            </li>
            <li>
              <a href="https://facebook.com/phuctriutea" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[#6b8c6e] hover:text-[#c9a84c] transition-colors">
                <Globe className="h-4 w-4 flex-shrink-0" /> Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#2a4a30] py-5 text-center text-[#3d5c40] text-xs">
        © 2025 Phúc Trìu. All rights reserved.
      </div>
    </footer>
  )
}
