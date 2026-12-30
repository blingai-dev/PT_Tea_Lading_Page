export default function AboutSection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="bg-green-100 rounded-2xl h-72 flex items-center justify-center text-green-300 text-6xl">
          🍵
        </div>
        <div>
          <span className="text-green-600 text-sm font-semibold uppercase tracking-wide">Về chúng tôi</span>
          <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
            Hành trình từ vườn trà đến tay bạn
          </h2>
          <p className="text-gray-600 mb-4">
            Phúc Trí Trà được thành lập với sứ mệnh mang những giá trị văn hóa trà
            Việt Nam đến gần hơn với người tiêu dùng. Chúng tôi trực tiếp hợp tác
            với các vùng trà nổi tiếng để đảm bảo chất lượng tốt nhất.
          </p>
          <p className="text-gray-600">
            Mỗi sản phẩm của Phúc Trí Trà đều trải qua quy trình kiểm định nghiêm ngặt,
            không phẩm màu, không chất bảo quản – thuần khiết tự nhiên.
          </p>
        </div>
      </div>
    </section>
  )
}
