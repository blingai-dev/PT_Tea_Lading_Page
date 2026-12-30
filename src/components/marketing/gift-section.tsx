import Link from 'next/link'

export default function GiftSection() {
  return (
    <section className="bg-[#faf7f2] pb-20 px-6">
      <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Left - gift set display */}
        <div className="relative h-72 md:h-80 overflow-hidden group">
          <div
            className="absolute inset-0 bg-cover transition-transform duration-700 group-hover:scale-105"
            style={{
              backgroundImage: "url('/images/tea-picker-field.jpg')",
              backgroundPosition: 'center 30%',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-white font-black text-xl uppercase tracking-wide mb-2 leading-snug">
              Tinh hoa từ<br />vùng chè Tân Cương
            </h3>
            <p className="text-white/70 text-xs mb-4 leading-relaxed">
              Với quy trình chọn lọc nghiêm ngặt, Phúc Trìu mang đến những sản phẩm trà thượng hạng.
            </p>
            <Link
              href="/gioi-thieu"
              className="inline-flex items-center gap-1 border border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c] hover:text-black px-5 py-2 text-xs font-bold tracking-widest uppercase transition-all duration-300"
            >
              Tìm Hiểu Thêm →
            </Link>
          </div>
        </div>

        {/* Right - gift box dark */}
        <div className="relative h-72 md:h-80 overflow-hidden group">
          <div
            className="absolute inset-0 bg-cover transition-transform duration-700 group-hover:scale-105"
            style={{
              backgroundImage: "url('/images/gift-box-dark.jpg')",
              backgroundPosition: 'center center',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-white font-black text-xl uppercase tracking-wide mb-2 leading-snug">
              Quà tặng<br />đẳng cấp
            </h3>
            <p className="text-white/70 text-xs mb-4 leading-relaxed">
              Lan tỏa giá trị Việt qua từng hộp trà – món quà ý nghĩa cho mọi dịp.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
