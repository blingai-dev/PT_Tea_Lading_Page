import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative h-[70vh] sm:h-[90vh] min-h-[500px] overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/gift-box-field.jpg')",
          backgroundPosition: 'center 30%',
        }}
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-3 uppercase tracking-wide">
            Đánh Thức<br />Tinh Hoa Trà Việt
          </h1>
          <p className="text-[#d4b483] text-lg md:text-xl font-light italic mb-4">
            Sương giữ hương, xuân vừa thức
          </p>
          <p className="text-white/80 text-sm mb-8 max-w-sm leading-relaxed">
            Từ vùng chè Tân Cương – nâng niu từng búp trà,
            gìn giữ vị nguyên bản.
          </p>
          <Link
            href="/#san-pham"
            className="inline-flex items-center gap-2 backdrop-blur-md bg-white/10 border border-white/30 text-white hover:bg-white/20 hover:border-white/50 px-7 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-300 shadow-lg"
          >
            Khám Phá Sản Phẩm →
          </Link>
        </div>
      </div>
    </section>
  )
}
