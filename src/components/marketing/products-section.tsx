import Link from 'next/link'
import { products } from '@/lib/products'

export default function ProductsSection() {
  return (
    <section id="san-pham" className="bg-[#faf7f2] pb-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="h-px w-16 bg-[#c9a84c]" />
            <h2 className="text-[#1a3c20] text-2xl lg:text-3xl font-black uppercase tracking-widest">
              Từ Đồi Chè Đến Tách Trà
            </h2>
            <div className="h-px w-16 bg-[#c9a84c]" />
          </div>
          <p className="text-[#8a7355] text-sm">
            Hành trình mang đến những tách trà tinh túy nhất từ vùng đất Thái Nguyên
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link key={product.slug} href={`/san-pham/${product.slug}`} className="group cursor-pointer">
              <div className="relative h-64 overflow-hidden mb-4 bg-[#f0ebe2]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: product.imagePosition }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
              </div>
              <div className="text-center px-2">
                <h3 className="text-[#1a3c20] font-bold text-base mb-1">{product.name}</h3>
                <p className="text-[#8a7355] text-xs mb-2 leading-relaxed">{product.tagline}</p>
                <p className="text-[#c9a84c] font-black text-base mb-3">{product.price}</p>
                <span className="text-[#8a7355] text-xs font-semibold tracking-widest uppercase group-hover:text-[#c9a84c] transition-colors">
                  Khám Phá →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
