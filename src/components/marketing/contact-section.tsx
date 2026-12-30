import { Button } from '@/components/ui/button'
import { Phone, MessageCircle, Facebook } from 'lucide-react'

const PHONE = '0987654321'
const ZALO_URL = 'https://zalo.me/0987654321'
const FACEBOOK_URL = 'https://facebook.com/phuctriutea'

export default function ContactSection() {
  return (
    <section id="lien-he" className="py-20 px-4 bg-green-800 text-white">
      <div className="container mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold mb-4">Liên hệ mua hàng</h2>
        <p className="text-green-200 mb-10">
          Chúng tôi luôn sẵn sàng tư vấn và hỗ trợ bạn chọn loại trà phù hợp nhất.
          Liên hệ ngay để nhận ưu đãi hôm nay!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-white text-green-800 hover:bg-green-50 gap-2"
          >
            <a href={`tel:${PHONE}`}>
              <Phone className="h-5 w-5" />
              Gọi ngay: {PHONE.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3')}
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-blue-500 hover:bg-blue-600 gap-2"
          >
            <a href={ZALO_URL} target="_blank" rel="noreferrer">
              <MessageCircle className="h-5 w-5" />
              Nhắn Zalo
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-blue-700 hover:bg-blue-800 gap-2"
          >
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer">
              <Facebook className="h-5 w-5" />
              Facebook
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
