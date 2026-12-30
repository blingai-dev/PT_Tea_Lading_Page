export type Product = {
  slug: string
  name: string
  tagline: string
  desc: string
  image: string
  imagePosition: string
  price: string
  origin: string
  type: string
  weight: string
  packaging: string
  highlights: string[]
  brew: { step: string; detail: string }[]
  story: string
}

export const products: Product[] = [
  {
    slug: 'loc-bao',
    name: 'Phúc Trìu Lộc Bảo',
    tagline: 'Trà xanh đặc sản Tân Cương – hương thơm tự nhiên, vị đậm bền',
    desc: 'Phúc Trìu Lộc Bảo là dòng trà xanh thượng hạng được tuyển chọn từ những búp non nhất trên đồi chè Tân Cương – vùng đất nổi tiếng với thổ nhưỡng và khí hậu lý tưởng để cho ra đời những tách trà đậm vị, hương thơm tự nhiên lâu bền. Mỗi hộp là một lời cam kết về chất lượng thuần Việt.',
    image: '/images/product-loc-bao-box.jpg',
    imagePosition: 'center center',
    price: '450.000 ₫',
    origin: 'Tân Cương, Thái Nguyên',
    type: 'Trà xanh (Green Tea)',
    weight: '100g / hộp',
    packaging: 'Hộp kraft cao cấp',
    highlights: [
      'Thu hái thủ công – chỉ lấy búp 1 tôm 2 lá',
      'Không phẩm màu, không phụ gia tổng hợp',
      'Hương thơm tự nhiên, vị đậm bền sau nhiều lần pha',
      'Chứng nhận vệ sinh an toàn thực phẩm',
    ],
    brew: [
      { step: 'Nhiệt độ nước', detail: '80 – 85°C' },
      { step: 'Lượng trà', detail: '3 – 5g / 200ml nước' },
      { step: 'Thời gian ủ', detail: '1 – 2 phút' },
      { step: 'Số lần pha', detail: 'Có thể pha 3 – 4 lần' },
    ],
    story:
      'Từ sườn đồi Tân Cương, nơi sương sớm còn đọng trên từng búp non, những người thợ hái trà lành nghề bắt đầu ngày làm việc khi trời vừa tảng sáng. Lộc Bảo ra đời từ triết lý "giữ nguyên bản" – tôn trọng thiên nhiên, nâng niu từng búp trà để mang đến vị ngon thật sự của trà Việt.',
  },
  {
    slug: 'lien-hoa',
    name: 'Phúc Trìu Liên Hoa',
    tagline: 'Dòng trà cao cấp thiết kế hoa sen – biểu tượng thuần Việt',
    desc: 'Phúc Trìu Liên Hoa lấy cảm hứng từ hoa sen – quốc hoa Việt Nam – để tạo nên dòng sản phẩm vừa thanh nhã vừa sang trọng. Trà được đựng trong hộp thiếc xanh ngọc, in hoạ tiết sen vàng thủ công, là lựa chọn hoàn hảo cho quà tặng lễ, Tết, hay những dịp cần gửi trọn tấm lòng.',
    image: '/images/product-lotus-tin.jpg',
    imagePosition: 'center center',
    price: '1.400.000 ₫',
    origin: 'Tân Cương, Thái Nguyên',
    type: 'Trà xanh đặc biệt (Premium Green Tea)',
    weight: '150g / hộp thiếc',
    packaging: 'Hộp thiếc xanh ngọc – hoạ tiết hoa sen',
    highlights: [
      'Tuyển chọn búp trà đạt tiêu chuẩn xuất khẩu',
      'Hộp thiếc kín khí – bảo quản hương vị tốt nhất',
      'Thiết kế hoa sen – biểu tượng văn hoá Việt',
      'Phù hợp làm quà biếu tặng cao cấp',
    ],
    brew: [
      { step: 'Nhiệt độ nước', detail: '80 – 85°C' },
      { step: 'Lượng trà', detail: '3 – 4g / 200ml nước' },
      { step: 'Thời gian ủ', detail: '1 – 2 phút' },
      { step: 'Số lần pha', detail: 'Có thể pha 4 – 5 lần' },
    ],
    story:
      'Hoa sen nở trong bùn mà chẳng hôi tanh mùi bùn – đó cũng là cách Phúc Trìu Liên Hoa được tạo ra: từ đất trời Tân Cương khắc nghiệt mà nên hương vị thanh khiết, tinh tế. Mỗi hộp Liên Hoa là một tác phẩm – nơi trà Việt gặp gỡ mỹ thuật truyền thống.',
  },
  {
    slug: 'suong-mai',
    name: 'Phúc Trìu Sương Mai',
    tagline: 'Trà tuyển chọn – bao bì phong cảnh cổ điển, quà tặng sang trọng',
    desc: 'Phúc Trìu Sương Mai gợi lên hình ảnh buổi sớm mai tinh sương trên đồi chè Tân Cương – lúc trà ngon nhất, hương thơm nhất. Hộp thiếc xanh mint với hoạ tiết phong cảnh núi non vàng son là sự kết hợp hoàn hảo giữa vẻ đẹp cổ điển và chất lượng hiện đại, lý tưởng cho những món quà ý nghĩa.',
    image: '/images/product-landscape-tin.jpg',
    imagePosition: 'center center',
    price: '1.400.000 ₫',
    origin: 'Tân Cương, Thái Nguyên',
    type: 'Trà xanh cao cấp (Premium Green Tea)',
    weight: '150g / hộp thiếc',
    packaging: 'Hộp thiếc xanh mint – hoạ tiết phong cảnh vàng',
    highlights: [
      'Hái vụ xuân – búp trà mềm, hương thơm đặc trưng',
      'Hộp thiếc chống ẩm – giữ nguyên hương vị dài lâu',
      'Hoạ tiết phong cảnh cổ điển – sang trọng, tinh tế',
      'Thích hợp biếu tặng dịp lễ, Tết, khai trương',
    ],
    brew: [
      { step: 'Nhiệt độ nước', detail: '80 – 85°C' },
      { step: 'Lượng trà', detail: '3 – 4g / 200ml nước' },
      { step: 'Thời gian ủ', detail: '1,5 – 2 phút' },
      { step: 'Số lần pha', detail: 'Có thể pha 3 – 4 lần' },
    ],
    story:
      'Sương mai – màn sương buổi sớm bao phủ đồi chè như một lớp lụa mỏng, giữ cho búp trà mọng nước và hương thơm nguyên vẹn. Phúc Trìu Sương Mai được thu hái đúng thời điểm sương còn chưa tan, khi tinh chất trà đạt đỉnh, để mang đến tách nước xanh vàng trong vắt với hương thơm thanh dịu mà sâu lắng.',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}
