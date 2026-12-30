import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Phone, MessageCircle, ArrowLeft } from 'lucide-react'
import Header from '@/components/shared/header'
import Footer from '@/components/shared/footer'
import { products, getProductBySlug } from '@/lib/products'

const PHONE = '0965684128'
const ZALO_URL = 'https://zalo.me/0965684128'

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return {}
  return {
    title: `${product.name} – Phúc Trìu Trà Thái Nguyên`,
    description: product.tagline,
  }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  return (
    <>
      <Header />
      <main className="bg-[#faf7f2] min-h-screen">
        {/* Hero */}
        <section className="relative h-[55vh] min-h-[380px] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover"
            style={{ backgroundImage: `url('${product.image}')`, backgroundPosition: product.imagePosition }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end px-6 pb-10 container mx-auto">
            <Link
              href="/#san-pham"
              className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-xs tracking-widest uppercase mb-6 transition-colors w-fit"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Sản Phẩm
            </Link>
            <p className="text-[#d4b483] text-xs font-semibold tracking-widest uppercase mb-2">
              Phúc Trìu Tea
            </p>
            <h1 className="text-white font-black text-3xl md:text-4xl lg:text-5xl uppercase tracking-wide leading-tight mb-3">
              {product.name}
            </h1>
            <p className="text-white/80 text-sm max-w-lg leading-relaxed mb-4">
              {product.tagline}
            </p>
            <p className="text-[#c9a84c] font-black text-2xl">{product.price}<span className="text-white/60 text-sm font-normal ml-1">/ bộ</span></p>
          </div>
        </section>

        {/* Content */}
        <div className="container mx-auto max-w-5xl px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-16">
            {/* Left – story & description */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-[#c9a84c]" />
                <span className="text-[#c9a84c] text-xs font-bold tracking-widest uppercase">Câu Chuyện Sản Phẩm</span>
              </div>
              <p className="text-[#3d2b1f] text-sm leading-relaxed mb-5 italic border-l-2 border-[#c9a84c] pl-4">
                "{product.story}"
              </p>
              <p className="text-[#5a4a3a] text-sm leading-relaxed">
                {product.desc}
              </p>
            </div>

            {/* Right – specs */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-[#c9a84c]" />
                <span className="text-[#c9a84c] text-xs font-bold tracking-widest uppercase">Thông Tin Sản Phẩm</span>
              </div>
              <div className="bg-white border border-[#e8e0d0] divide-y divide-[#e8e0d0]">
                {[
                  { label: 'Xuất xứ', value: product.origin },
                  { label: 'Loại trà', value: product.type },
                  { label: 'Trọng lượng', value: product.weight },
                  { label: 'Bao bì', value: product.packaging },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-start gap-4 px-5 py-3.5">
                    <span className="text-[#8a7355] text-xs font-semibold uppercase tracking-wider w-28 flex-shrink-0 pt-0.5">
                      {label}
                    </span>
                    <span className="text-[#1a3c20] text-sm font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-4 mb-2">
                <div className="h-px w-10 bg-[#c9a84c]" />
                <h2 className="text-[#1a3c20] font-black text-lg uppercase tracking-widest">
                  Điểm Nổi Bật
                </h2>
                <div className="h-px w-10 bg-[#c9a84c]" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3 bg-white border border-[#e8e0d0] px-5 py-4">
                  <span className="text-[#c9a84c] font-black text-lg leading-none mt-0.5">✦</span>
                  <p className="text-[#3d2b1f] text-sm leading-relaxed">{h}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How to brew */}
          <div className="mb-16 bg-[#1a3c20] px-8 py-10">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-4 mb-2">
                <div className="h-px w-10 bg-[#c9a84c]" />
                <h2 className="text-white font-black text-lg uppercase tracking-widest">
                  Hướng Dẫn Pha Trà
                </h2>
                <div className="h-px w-10 bg-[#c9a84c]" />
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {product.brew.map((b, i) => (
                <div key={i} className="text-center">
                  <div className="w-10 h-10 rounded-full border border-[#c9a84c] flex items-center justify-center mx-auto mb-3">
                    <span className="text-[#c9a84c] font-black text-sm">{i + 1}</span>
                  </div>
                  <p className="text-[#c9a84c] text-xs font-semibold uppercase tracking-wider mb-1">{b.step}</p>
                  <p className="text-white text-sm font-bold">{b.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center border border-[#c9a84c] px-8 py-10">
            <p className="text-[#c9a84c] text-xs font-bold tracking-widest uppercase mb-3">Đặt Hàng Ngay</p>
            <h3 className="text-[#1a3c20] font-black text-xl uppercase tracking-wide mb-2">
              {product.name}
            </h3>
            <p className="text-[#8a7355] text-sm mb-8 max-w-sm mx-auto">
              Liên hệ để được tư vấn và nhận ưu đãi tốt nhất hôm nay.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`tel:${PHONE}`}
                className="inline-flex items-center justify-center gap-2 bg-[#1a3c20] text-white hover:bg-[#1a3c20]/90 px-7 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-300"
              >
                <Phone className="h-4 w-4" />
                {PHONE.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3')}
              </a>
              <a
                href={ZALO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#1a3c20] text-[#1a3c20] hover:bg-[#1a3c20] hover:text-white px-7 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-300"
              >
                <MessageCircle className="h-4 w-4" />
                Nhắn Zalo
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
