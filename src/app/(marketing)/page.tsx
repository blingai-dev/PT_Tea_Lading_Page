import HeroSection from '@/components/marketing/hero-section'
import AboutSection from '@/components/marketing/about-section'
import ProductsSection from '@/components/marketing/products-section'
import NewsSection from '@/components/marketing/news-section'
import ContactSection from '@/components/marketing/contact-section'
import Header from '@/components/shared/header'
import Footer from '@/components/shared/footer'

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <NewsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
