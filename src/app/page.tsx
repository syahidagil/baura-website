import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import StatsSection from '@/components/sections/StatsSection'
import ProductsPreview from '@/components/sections/ProductsPreview'
import WhyUsSection from '@/components/sections/WhyUsSection'
import DistributionSection from '@/components/sections/DistributionSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import CtaSection from '@/components/sections/CtaSection'
import { query } from '@/lib/db'
import type { Product } from '@/types'

async function getFeaturedProducts(): Promise<Product[]> {
  try {
    return await query<Product>(
      'SELECT * FROM products WHERE is_featured = 1 AND is_active = 1 ORDER BY id ASC LIMIT 4'
    )
  } catch {
    // Return static data if DB not connected
    return []
  }
}

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts()

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <ProductsPreview products={featuredProducts} />
        <WhyUsSection />
        <DistributionSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
