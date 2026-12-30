import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const products = [
  { name: 'Trà Ô Long Thượng Hạng', origin: 'Lâm Đồng', emoji: '🍵', tag: 'Bestseller' },
  { name: 'Trà Xanh Tân Cương', origin: 'Thái Nguyên', emoji: '🌿', tag: 'Mới' },
  { name: 'Trà Hồng Trà Lại', origin: 'Phú Thọ', emoji: '🫖', tag: '' },
]

export default function ProductsSection() {
  return (
    <section id="san-pham" className="py-20 px-4 bg-green-50">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <span className="text-green-600 text-sm font-semibold uppercase tracking-wide">Sản phẩm</span>
          <h2 className="text-3xl font-bold text-gray-900 mt-2">Dòng trà đặc sản</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.name} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-green-100 h-48 flex items-center justify-center text-6xl">
                {product.emoji}
              </div>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-gray-900">{product.name}</h3>
                  {product.tag && <Badge className="bg-green-600 shrink-0">{product.tag}</Badge>}
                </div>
                <p className="text-sm text-muted-foreground mt-1">📍 {product.origin}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
