import Link from 'next/link'
import { ArrowRight, ShoppingCart } from 'lucide-react'
import type { Product } from '@/types'

// Static fallback data when DB is not connected
const STATIC_PRODUCTS: Product[] = [
  {
    id: 1, slug: 'ikan-tuna-segar', name_id: 'Ikan Tuna Segar', name_en: 'Fresh Tuna',
    category: 'segar', description_id: 'Tuna segar berkualitas tinggi langsung dari nelayan. Cocok untuk kebutuhan restoran, hotel, dan ekspor.',
    description_en: 'High-quality fresh tuna directly from fishermen.', image_url: null,
    min_order_kg: 100, price_range: 'Rp 35.000 – 55.000/kg', availability: 'available',
    is_featured: true, is_active: true, created_at: '', updated_at: '',
  },
  {
    id: 2, slug: 'fillet-tuna', name_id: 'Fillet Tuna', name_en: 'Tuna Fillet',
    category: 'fillet', description_id: 'Fillet tuna siap olah, bebas tulang, higienis, siap untuk sashimi dan sushi premium.',
    description_en: 'Ready-to-process tuna fillet, boneless and hygienic.', image_url: null,
    min_order_kg: 50, price_range: 'Rp 55.000 – 75.000/kg', availability: 'available',
    is_featured: true, is_active: true, created_at: '', updated_at: '',
  },
  {
    id: 3, slug: 'ikan-cakalang', name_id: 'Ikan Cakalang', name_en: 'Skipjack Tuna',
    category: 'segar', description_id: 'Cakalang segar tangkapan nelayan lokal Lombok Timur. Dagingnya padat dan kaya nutrisi.',
    description_en: 'Fresh skipjack tuna caught by local East Lombok fishermen.', image_url: null,
    min_order_kg: 100, price_range: 'Rp 20.000 – 30.000/kg', availability: 'available',
    is_featured: true, is_active: true, created_at: '', updated_at: '',
  },
  {
    id: 4, slug: 'ikan-kakap-merah', name_id: 'Ikan Kakap Merah', name_en: 'Red Snapper',
    category: 'segar', description_id: 'Kakap merah premium dengan daging putih bersih dan rasa khas. Diminati buyer ekspor.',
    description_en: 'Premium red snapper with clean white flesh.', image_url: null,
    min_order_kg: 50, price_range: 'Rp 45.000 – 65.000/kg', availability: 'seasonal',
    is_featured: true, is_active: true, created_at: '', updated_at: '',
  },
]

const categoryEmoji: Record<string, string> = {
  segar:   '🐟',
  beku:    '🧊',
  olahan:  '🍱',
  fillet:  '🔪',
}

const categoryLabel: Record<string, string> = {
  segar:   'Segar',
  beku:    'Beku',
  olahan:  'Olahan',
  fillet:  'Fillet',
}

interface Props {
  products: Product[]
}

export default function ProductsPreview({ products }: Props) {
  const displayProducts = products.length > 0 ? products : STATIC_PRODUCTS

  return (
    <section className="section-mobile bg-ocean-50/50">
      <div className="container-custom">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-10 md:mb-14">
          <div className="animate-fade-up">
            <span className="section-tag">Produk Unggulan</span>
            <h2 className="text-responsive-title font-bold text-ocean-900 mb-4 font-display">Komoditas Hasil Laut<br />Berkualitas Premium</h2>
            <div className="divider mb-4" />
            <p className="text-responsive-subtitle text-ocean-600 max-w-xl">
              Kami menyediakan berbagai jenis ikan segar dan olahan dengan standar
              kualitas tinggi, ditangani oleh tim berpengalaman menggunakan fasilitas modern.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-ocean-600 font-semibold
                       hover:text-ocean-800 transition-colors whitespace-nowrap self-start md:self-auto animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            Lihat Semua Produk
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Product Grid - Mobile: 1 column, Tablet: 2 columns, Desktop: 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {displayProducts.map((product, i) => (
            <div
              key={product.id}
              className="card group animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Image placeholder / actual image */}
              <div className="relative h-40 sm:h-48 overflow-hidden">
                {product.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={product.image_url}
                    alt={product.name_id}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full gradient-ocean flex items-center justify-center
                                  group-hover:opacity-90 transition-opacity">
                    <span className="text-5xl sm:text-6xl">{categoryEmoji[product.category]}</span>
                  </div>
                )}

                {/* Category badge */}
                <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                  <span className="badge bg-white/90 text-ocean-700 backdrop-blur-sm text-xs">
                    {categoryLabel[product.category]}
                  </span>
                </div>

                {/* Availability */}
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                  <span className={
                    product.availability === 'available' ? 'badge-available' :
                    product.availability === 'seasonal'  ? 'badge-seasonal' :
                    'badge-unavailable'
                  }>
                    {product.availability === 'available' ? 'Tersedia' :
                     product.availability === 'seasonal'  ? 'Musiman' : 'Habis'}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 sm:p-5">
                <h3 className="font-display font-semibold text-ocean-900 text-base sm:text-lg mb-1 group-hover:text-ocean-700 transition-colors line-clamp-2">
                  {product.name_id}
                </h3>
                <p className="text-xs text-ocean-500 italic mb-2 sm:mb-3">{product.name_en}</p>
                <p className="text-xs sm:text-sm text-ocean-600 leading-relaxed mb-3 sm:mb-4 line-clamp-2">
                  {product.description_id}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-ocean-50 gap-4 mb-3">
                  <div>
                    <div className="text-xs text-ocean-400">Harga</div>
                    <div className="text-xs sm:text-sm font-semibold text-ocean-700 leading-tight">
                      {product.price_range ?? 'Hubungi kami'}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-ocean-400">Min. Order</div>
                    <div className="text-xs sm:text-sm font-semibold text-ocean-700">
                      {product.min_order_kg} kg
                    </div>
                  </div>
                </div>

                <Link
                  href={`/contact#inquiry?product=${product.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2
                             py-2 sm:py-2.5 px-3 rounded-lg sm:rounded-xl bg-ocean-50 hover:bg-ocean-600 hover:text-white
                             text-ocean-700 text-xs sm:text-sm font-medium
                             border border-ocean-100 hover:border-ocean-600
                             transition-all duration-200 touch-target"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Minta Penawaran
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
