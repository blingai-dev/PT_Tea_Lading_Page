import { Phone, MessageCircle, Globe } from 'lucide-react'

const PHONE = '0965684128'
const ZALO_URL = 'https://zalo.me/0965684128'
const FACEBOOK_URL = 'https://facebook.com/phuctriutea'

export default function ContactSection() {
  return (
    <section id="lien-he" className="relative bg-[#1a3c20] py-20 px-6 overflow-hidden">
      {/* Corner ornaments */}
      <img src="/images/corner-ornament.png" alt="" aria-hidden className="absolute top-0 left-0 w-16 md:w-20 opacity-70" style={{ transform: 'scaleY(-1)' }} />
      <img src="/images/corner-ornament.png" alt="" aria-hidden className="absolute top-0 right-0 w-16 md:w-20 opacity-70" style={{ transform: 'scale(-1,-1)' }} />
      <img src="/images/corner-ornament.png" alt="" aria-hidden className="absolute bottom-0 left-0 w-16 md:w-20 opacity-70" />
      <img src="/images/corner-ornament.png" alt="" aria-hidden className="absolute bottom-0 right-0 w-16 md:w-20 opacity-70" style={{ transform: 'scaleX(-1)' }} />

      <div className="relative z-10 container mx-auto max-w-2xl text-center">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-px w-12 bg-[#c9a84c]" />
          <span className="text-[#c9a84c] text-xs font-bold tracking-widest uppercase">Liên Hệ</span>
          <div className="h-px w-12 bg-[#c9a84c]" />
        </div>
        <h2 className="text-white font-black text-2xl lg:text-3xl uppercase tracking-wide mb-4">
          Đặt Hàng & Tư Vấn
        </h2>
        <p className="text-[#b8c9b0] text-sm mb-10 max-w-sm mx-auto leading-relaxed">
          Chúng tôi luôn sẵn sàng tư vấn và hỗ trợ bạn chọn loại trà phù hợp nhất.
          Liên hệ ngay để nhận ưu đãi hôm nay!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`tel:${PHONE}`}
            className="inline-flex items-center justify-center gap-2 border border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c] hover:text-[#1a3c20] px-7 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-300"
          >
            <Phone className="h-4 w-4" />
            {PHONE.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3')}
          </a>
          <a
            href={ZALO_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-white/30 text-white hover:border-[#c9a84c] hover:text-[#c9a84c] px-7 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-300"
          >
            <MessageCircle className="h-4 w-4" />
            Nhắn Zalo
          </a>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-white/30 text-white hover:border-[#c9a84c] hover:text-[#c9a84c] px-7 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-300"
          >
            <Globe className="h-4 w-4" />
            Facebook
          </a>
        </div>
      </div>
    </section>
  )
}

