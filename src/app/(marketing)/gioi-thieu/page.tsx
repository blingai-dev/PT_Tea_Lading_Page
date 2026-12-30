import Header from '@/components/shared/header'
import Footer from '@/components/shared/footer'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export const metadata = {
  title: 'Giới Thiệu – Phúc Trìu Trà Thái Nguyên',
  description:
    'Phúc Trìu Trà – thương hiệu trà cao cấp được hình thành từ tâm huyết của Hội Doanh nhân trẻ Bắc Ninh, mang tinh hoa trà Tân Cương đến khắp mọi nơi.',
}

const values = [
  {
    title: 'Sạch',
    desc: 'Nguyên liệu được tuyển chọn từ vùng chè Tân Cương, không phẩm màu, không phụ gia tổng hợp – sạch từ gốc rễ.',
  },
  {
    title: 'Nguyên Chất',
    desc: 'Giữ nguyên hương vị tự nhiên của trà sau thu hái thủ công, không pha trộn, không tạo mùi nhân tạo.',
  },
  {
    title: 'Chuẩn Vị',
    desc: 'Quy trình sơ chế nghiêm ngặt, bảo đảm mỗi mẻ trà đều đạt chuẩn hương – sắc – vị đặc trưng của trà Thái Nguyên.',
  },
]

const contactInfo = [
  {
    icon: Phone,
    label: 'Hotline',
    value: '0965.684.128',
    href: 'tel:0965684128',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'phuctriutra@gmail.com',
    href: 'mailto:phuctriutra@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Địa chỉ',
    value: '14 Trần Hưng Đạo, Phường Quế Võ, TP. Bắc Ninh',
    href: null,
  },
  {
    icon: MapPin,
    label: 'Vùng nguyên liệu',
    value: 'Xã Phúc Trìu, Thái Nguyên',
    href: null,
  },
  {
    icon: Clock,
    label: 'Giờ làm việc',
    value: 'Thứ 2 – Thứ 7: 7:00 – 22:00',
    href: null,
  },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="bg-[#faf7f2]">
        {/* Hero */}
        <section className="relative h-[50vh] min-h-[340px] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/tea-picker-field.jpg')", backgroundPosition: 'center 30%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
          <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-end pb-10">
            <p className="text-[#d4b483] text-xs font-semibold tracking-widest uppercase mb-2">Phúc Trìu Tea</p>
            <h1 className="text-white font-black text-3xl md:text-4xl lg:text-5xl uppercase tracking-wide leading-tight">
              Về Chúng Tôi
            </h1>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
              {/* Text */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px w-8 bg-[#c9a84c]" />
                  <span className="text-[#c9a84c] text-xs font-bold tracking-widest uppercase">Câu Chuyện Thương Hiệu</span>
                </div>
                <h2 className="text-[#1a3c20] font-black text-2xl lg:text-3xl uppercase tracking-wide leading-snug mb-6">
                  Tâm Huyết Từ<br />Người Trẻ Bắc Ninh
                </h2>
                <div className="space-y-4 text-[#5a4a3a] text-sm leading-relaxed">
                  <p>
                    Phúc Trìu Trà được hình thành từ tâm huyết của <strong className="text-[#1a3c20]">Hội Doanh nhân trẻ Bắc Ninh</strong>,
                    với sự đồng hành và khởi xướng của THPT Phố Mới. Đây không chỉ là một dự án kinh doanh,
                    mà còn là minh chứng cho tinh thần khởi nghiệp sáng tạo của những người trẻ muốn
                    xây dựng sự nghiệp ngay trên mảnh đất quê hương.
                  </p>
                  <p>
                    Trà được thu hái từ những đồi chè được chăm sóc tỉ mỉ, kết hợp với quy trình
                    chế biến thủ công tinh tế. Mỗi sản phẩm là sự hoà quyện giữa tinh tuý của
                    thiên nhiên và tâm huyết của con người, tạo nên những món quà cao cấp
                    truyền tải lòng biết ơn, sự gắn kết và những lời chúc may mắn, thịnh vượng.
                  </p>
                  <p>
                    Phúc Trìu hướng đến trở thành <strong className="text-[#1a3c20]">thương hiệu trà cao cấp</strong>,
                    niềm tự hào của địa phương, góp phần nâng tầm giá trị nông sản Việt
                    trên thị trường quốc tế.
                  </p>
                </div>
              </div>

              {/* Image */}
              <div className="relative h-80 lg:h-[420px] overflow-hidden">
                <img
                  src="/images/model-gift-box.jpg"
                  alt="Phúc Trìu Tea"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1a3c20]/80 to-transparent p-6">
                  <p className="text-white text-xs font-semibold tracking-widest uppercase">Xã Phúc Trìu, Thái Nguyên</p>
                  <p className="text-[#d4b483] text-sm font-bold">Vùng nguyên liệu chè đặc sản</p>
                </div>
              </div>
            </div>

            {/* Values */}
            <div className="mb-20">
              <div className="text-center mb-10">
                <div className="flex items-center justify-center gap-4 mb-2">
                  <div className="h-px w-10 bg-[#c9a84c]" />
                  <h2 className="text-[#1a3c20] font-black text-xl uppercase tracking-widest">Giá Trị Cốt Lõi</h2>
                  <div className="h-px w-10 bg-[#c9a84c]" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {values.map((v) => (
                  <div key={v.title} className="bg-white border border-[#e8e0d0] px-7 py-8 text-center">
                    <div className="w-12 h-12 border border-[#c9a84c] flex items-center justify-center mx-auto mb-4">
                      <span className="text-[#c9a84c] font-black text-lg">✦</span>
                    </div>
                    <h3 className="text-[#1a3c20] font-black text-base uppercase tracking-widest mb-3">{v.title}</h3>
                    <p className="text-[#8a7355] text-sm leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact info + Map */}
            <div className="bg-[#1a3c20] overflow-hidden">
              <div className="px-8 py-12">
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center gap-4 mb-2">
                    <div className="h-px w-10 bg-[#c9a84c]" />
                    <h2 className="text-white font-black text-lg uppercase tracking-widest">Thông Tin Liên Hệ</h2>
                    <div className="h-px w-10 bg-[#c9a84c]" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  {contactInfo.map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex items-start gap-3">
                      <div className="w-8 h-8 border border-[#c9a84c]/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon className="h-3.5 w-3.5 text-[#c9a84c]" />
                      </div>
                      <div>
                        <p className="text-[#c9a84c] text-xs font-semibold uppercase tracking-wider mb-0.5">{label}</p>
                        {href ? (
                          <a href={href} className="text-white text-sm hover:text-[#c9a84c] transition-colors">
                            {value}
                          </a>
                        ) : (
                          <p className="text-white text-sm">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Google Map */}
              <div className="w-full h-72 md:h-96 border-t border-[#c9a84c]/20">
                <iframe
                  title="Phúc Trìu Tea – Địa chỉ"
                  src="https://maps.google.com/maps?q=14+Tr%E1%BA%A7n+H%C6%B0ng+%C4%90%E1%BA%A1o%2C+Ph%C6%B0%E1%BB%9Dng+Qu%E1%BA%BF+V%C3%B5%2C+B%E1%BA%AFc+Ninh%2C+Vi%E1%BB%87t+Nam&output=embed&z=16"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(20%) contrast(1.05)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
