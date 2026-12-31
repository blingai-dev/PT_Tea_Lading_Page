import Link from 'next/link'

const features = ['Sạch', 'Nguyên Chất', 'Chuẩn Vị']

export default function AboutSection() {
  return (
    <>
      {/* Features bar */}
      <div className="hidden sm:block bg-[#1a3c20]">
        <div className="container mx-auto px-6 py-5 flex items-center">
          {features.flatMap((label, i) => [
            i > 0 ? <div key={`sep-${i}`} className="hidden sm:block flex-1 h-px bg-[#c9a84c]/60" /> : null,
            <span key={label} className="flex-1 text-center text-[#c9a84c] font-bold tracking-widest uppercase text-sm py-1">
              {label}
            </span>,
          ]).filter(Boolean)}
        </div>
      </div>

      {/* Divider ornament — centered below green bar, on cream background */}
      <div className="hidden sm:flex bg-[#faf7f2] justify-center pt-3 pb-1">
        <img src="/images/divider-ornament.png" alt="" aria-hidden className="h-12 w-auto" />
      </div>

      {/* Story section - two columns */}
      <section id="cau-chuyen" className="bg-[#faf7f2] py-20 px-6">
        <div className="container mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-lg shadow-sm">
          {/* Left - image */}
          <div className="relative h-72 md:h-96 lg:h-auto lg:min-h-[600px] overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/model-gift-box.jpg')",
                backgroundPosition: 'center center',
              }}
            />
          </div>
          {/* Right - text */}
          <div className="bg-[#1a3c20] p-10 lg:p-14 flex flex-col justify-center">
            <h2 className="text-white font-black text-2xl lg:text-3xl uppercase tracking-wide mb-4 leading-snug">
              Tinh hoa từ<br />vùng chè Tân Cương
            </h2>
            <p className="text-[#b8c9b0] text-sm leading-relaxed mb-6">
              Với quy trình chọn lọc nghiêm ngặt, Phúc Trìu mang đến những sản phẩm
              trà thượng hạng, đậm đà bản sắc Việt. Từng búp trà được thu hái thủ công
              đúng thời điểm, bảo toàn trọn vẹn hương vị tự nhiên.
            </p>
            <Link
              href="/gioi-thieu"
              className="inline-flex items-center gap-2 border border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c] hover:text-[#1a3c20] px-6 py-2.5 text-xs font-bold tracking-widest uppercase transition-all duration-300 w-fit"
            >
              Tìm Hiểu Thêm →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
