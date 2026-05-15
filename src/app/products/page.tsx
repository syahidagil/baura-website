import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'
import { ShoppingCart, Filter } from 'lucide-react'
import { query } from '@/lib/db'
import type { Product } from '@/types'

const STATIC_PRODUCTS: Product[] = [
  { id: 1, slug: 'ikan-tuna-segar', name_id: 'Ikan Tuna Segar', name_en: 'Fresh Tuna', category: 'segar', description_id: 'Tuna segar berkualitas tinggi langsung dari nelayan. Ditangani dengan standar higienis ketat untuk menjaga kesegaran optimal. Cocok untuk restoran, hotel, dan ekspor.', description_en: 'High-quality fresh tuna directly from fishermen.', image_url: null, min_order_kg: 100, price_range: 'Rp 35.000 – 55.000/kg', availability: 'available', is_featured: true, is_active: true, created_at: '', updated_at: '' },
  { id: 2, slug: 'fillet-tuna', name_id: 'Fillet Tuna', name_en: 'Tuna Fillet', category: 'fillet', description_id: 'Fillet tuna siap olah, bebas tulang, higienis. Siap untuk sashimi, sushi, atau masakan premium lainnya.', description_en: 'Ready-to-process tuna fillet, boneless and hygienic.', image_url: null, min_order_kg: 50, price_range: 'Rp 55.000 – 75.000/kg', availability: 'available', is_featured: true, is_active: true, created_at: '', updated_at: '' },
  { id: 3, slug: 'ikan-cakalang', name_id: 'Ikan Cakalang', name_en: 'Skipjack Tuna', category: 'segar', description_id: 'Cakalang segar tangkapan nelayan lokal Lombok Timur. Dagingnya padat dan kaya nutrisi, cocok untuk berbagai olahan kuliner.', description_en: 'Fresh skipjack tuna caught by local East Lombok fishermen.', image_url: null, min_order_kg: 100, price_range: 'Rp 20.000 – 30.000/kg', availability: 'available', is_featured: true, is_active: true, created_at: '', updated_at: '' },
  { id: 4, slug: 'ikan-kakap-merah', name_id: 'Ikan Kakap Merah', name_en: 'Red Snapper', category: 'segar', description_id: 'Kakap merah premium dengan daging putih bersih dan rasa khas. Diminati restoran fine dining dan buyer ekspor.', description_en: 'Premium red snapper with clean white flesh.', image_url: null, min_order_kg: 50, price_range: 'Rp 45.000 – 65.000/kg', availability: 'seasonal', is_featured: true, is_active: true, created_at: '', updated_at: '' },
  { id: 5, slug: 'baby-tuna', name_id: 'Baby Tuna', name_en: 'Baby Tuna', category: 'segar', description_id: 'Baby tuna ukuran kompak, cocok untuk katering dan restoran. Tekstur daging lembut dengan rasa lebih ringan.', description_en: 'Compact-sized baby tuna, perfect for catering.', image_url: null, min_order_kg: 50, price_range: 'Rp 25.000 – 35.000/kg', availability: 'available', is_featured: false, is_active: true, created_at: '', updated_at: '' },
  { id: 6, slug: 'ikan-layang', name_id: 'Ikan Layang', name_en: 'Indian Mackerel', category: 'segar', description_id: 'Ikan layang segar dengan kandungan omega-3 tinggi. Banyak diminati untuk kebutuhan produksi ikan kaleng dan konsumsi rumah tangga.', description_en: 'Fresh mackerel with high omega-3 content.', image_url: null, min_order_kg: 200, price_range: 'Rp 12.000 – 18.000/kg', availability: 'available', is_featured: false, is_active: true, created_at: '', updated_at: '' },
  { id: 7, slug: 'tuna-beku', name_id: 'Tuna Beku', name_en: 'Frozen Tuna', category: 'beku', description_id: 'Tuna dibekukan dengan teknologi blast freezing untuk mempertahankan kualitas dan nutrisi. Ideal untuk distribusi jarak jauh dan ekspor.', description_en: 'Tuna frozen with blast freezing technology.', image_url: null, min_order_kg: 100, price_range: 'Rp 30.000 – 50.000/kg', availability: 'available', is_featured: false, is_active: true, created_at: '', updated_at: '' },
]

async function getProducts(): Promise<Product[]> {
  try {
    return await query<Product>('SELECT * FROM products WHERE is_active = 1 ORDER BY is_featured DESC, id ASC')
  } catch {
    return STATIC_PRODUCTS
  }
}

const categoryEmoji: Record<string, string> = { segar: '🐟', beku: '🧊', olahan: '🍱', fillet: '🔪' }
const categoryLabel: Record<string, string> = { segar: 'Segar', beku: 'Beku', olahan: 'Olahan', fillet: 'Fillet' }

export const metadata = {
  title: 'Katalog Produk | UD. Baura',
  description: 'Lihat katalog lengkap produk hasil laut UD. Baura — tuna segar, fillet, cakalang, kakap, dan berbagai komoditas ikan premium lainnya.',
}

export default async function ProductsPage() {
  const products = await getProducts()

  const categories = ['semua', 'segar', 'beku', 'fillet', 'olahan']

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 gradient-ocean relative overflow-hidden">
          <div className="absolute inset-0 fish-pattern opacity-30 pointer-events-none" />
          <div className="container-custom relative z-10 text-center">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase
                             text-ocean-300 bg-white/10 px-4 py-1.5 rounded-full mb-4">
              Katalog Produk
            </span>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-4">
              Hasil Laut Premium
            </h1>
            <p className="text-ocean-200 text-lg max-w-xl mx-auto">
              Berbagai jenis ikan segar dan olahan berkualitas tinggi
              siap untuk kebutuhan distribusi dan ekspor Anda.
            </p>
          </div>
        </section>

        {/* Filter + Grid */}
        <section className="section bg-ocean-50/30">
          <div className="container-custom">

            {/* Filter tabs (client-side filtering would need 'use client' — using static display) */}
            <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2">
              <Filter className="w-4 h-4 text-ocean-500 flex-shrink-0" />
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap
                    ${cat === 'semua'
                      ? 'bg-ocean-600 text-white shadow-ocean'
                      : 'bg-white text-ocean-600 border border-ocean-100 hover:border-ocean-400'
                    }`}
                >
                  {cat === 'semua' ? 'Semua Produk' : categoryLabel[cat]}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map(product => (
                <div key={product.id} className="card group">
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    {product.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={product.image_url} alt={product.name_id}
                           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full gradient-ocean flex items-center justify-center">
                        <span className="text-7xl">{categoryEmoji[product.category]}</span>
                      </div>
                    )}
                    <div className="absolute top-3 left-3">
                      <span className="badge bg-white/90 text-ocean-700 backdrop-blur-sm">
                        {categoryLabel[product.category]}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className={product.availability === 'available' ? 'badge-available' : product.availability === 'seasonal' ? 'badge-seasonal' : 'badge-unavailable'}>
                        {product.availability === 'available' ? 'Tersedia' : product.availability === 'seasonal' ? 'Musiman' : 'Habis'}
                      </span>
                    </div>
                    {product.is_featured && (
                      <div className="absolute bottom-3 left-3">
                        <span className="badge bg-sand-400 text-white text-[10px]">⭐ Unggulan</span>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <h3 className="font-display font-semibold text-ocean-900 text-lg mb-1">{product.name_id}</h3>
                    <p className="text-xs text-ocean-400 italic mb-3">{product.name_en}</p>
                    <p className="text-sm text-ocean-500 leading-relaxed mb-5 line-clamp-3">
                      {product.description_id}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mb-4 p-3 bg-ocean-50/50 rounded-xl">
                      <div>
                        <div className="text-xs text-ocean-400 mb-0.5">Harga Estimasi</div>
                        <div className="text-xs font-semibold text-ocean-700">{product.price_range ?? 'Hubungi kami'}</div>
                      </div>
                      <div>
                        <div className="text-xs text-ocean-400 mb-0.5">Min. Order</div>
                        <div className="text-xs font-semibold text-ocean-700">{product.min_order_kg} kg</div>
                      </div>
                    </div>

                    <Link
                      href={`/contact#inquiry`}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl
                                 bg-ocean-600 hover:bg-ocean-700 text-white text-sm font-medium
                                 transition-all duration-200"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Minta Penawaran
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Note */}
            <div className="mt-10 p-5 bg-ocean-50 rounded-2xl border border-ocean-100 text-center">
              <p className="text-sm text-ocean-600">
                💡 <strong>Harga dapat berubah</strong> mengikuti musim tangkap dan kondisi pasar.
                Hubungi kami untuk mendapatkan harga terkini dan ketersediaan stok.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
