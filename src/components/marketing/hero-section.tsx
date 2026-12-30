import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-green-50 to-white py-24 px-4 text-center">
      <div className="container mx-auto max-w-3xl">
        <span className="inline-block bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full mb-4">
          Trà Việt Nam Thượng Hạng
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Thưởng thức tinh hoa trà <br />
          <span className="text-green-700">Phúc Trí Trà</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto">
          Những búp trà tươi ngon được tuyển chọn kỹ lưỡng từ vùng trà nổi tiếng,
          mang đến hương vị thuần khiết và tinh tế trong từng chén trà.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button asChild size="lg" className="bg-green-700 hover:bg-green-800">
            <Link href="/#lien-he">Liên hệ mua hàng</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-green-700 text-green-700 hover:bg-green-50">
            <Link href="/#san-pham">Xem sản phẩm</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
