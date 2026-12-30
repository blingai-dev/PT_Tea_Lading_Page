import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-green-900 text-green-100 py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-white mb-3">Phúc Trí Trà</h3>
          <p className="text-sm text-green-200">
            Thương hiệu trà Việt Nam thượng hạng, tuyển chọn từ những vùng trà nổi tiếng.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Liên kết</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">Trang chủ</Link></li>
            <li><Link href="/tin-tuc" className="hover:text-white">Tin tức</Link></li>
            <li><Link href="/#lien-he" className="hover:text-white">Liên hệ</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Liên hệ</h4>
          <ul className="space-y-2 text-sm">
            <li>📞 <a href="tel:0987654321" className="hover:text-white">0987 654 321</a></li>
            <li>💬 <a href="https://zalo.me/0987654321" target="_blank" rel="noreferrer" className="hover:text-white">Zalo</a></li>
            <li>📘 <a href="https://facebook.com/phuctriutea" target="_blank" rel="noreferrer" className="hover:text-white">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-6 border-t border-green-700 text-center text-xs text-green-400">
        © {new Date().getFullYear()} Phúc Trí Trà. All rights reserved.
      </div>
    </footer>
  )
}
