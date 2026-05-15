'use client'

import Link from 'next/link'
import { Thermometer, Globe2, Clock, ShieldCheck, Truck, Leaf, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

const features = [
  {
    icon:  Thermometer,
    title: 'Cold Storage Modern',
    desc:  'Fasilitas penyimpanan berteknologi blast freezing menjaga kesegaran ikan dalam jangka panjang tanpa mengurangi kualitas dan nutrisi.',
    color: 'text-sky-500',
    bg:    'bg-sky-50',
  },
  {
    icon:  Globe2,
    title: 'Jaringan Distribusi Luas',
    desc:  'Melayani distribusi ke Bali, Surabaya, Jakarta, dan pasar ekspor ke Jepang, Singapura, dan Korea dengan logistik yang terpercaya.',
    color: 'text-ocean-600',
    bg:    'bg-ocean-50',
  },
  {
    icon:  Clock,
    title: 'Pasokan Harian Stabil',
    desc:  'Rata-rata 10–18 ton ikan segar per hari dari nelayan lokal dan pendatang memastikan pasokan Anda tidak pernah terganggu.',
    color: 'text-emerald-600',
    bg:    'bg-emerald-50',
  },
  {
    icon:  ShieldCheck,
    title: 'Bersertifikat & Teruji',
    desc:  'Memiliki sertifikasi CPIB, Halal MUI, dan izin PIRT dari Dinas Kesehatan. Setiap produk diuji kualitas sebelum dikirimkan.',
    color: 'text-sand-500',
    bg:    'bg-sand-100',
  },
  {
    icon:  Truck,
    title: 'Penanganan Profesional',
    desc:  'Tim 90+ karyawan terlatih menangani setiap proses dari bongkar kapal, sortir, cleaning, hingga pengiriman dengan standar higienis ketat.',
    color: 'text-purple-600',
    bg:    'bg-purple-50',
  },
  {
    icon:  Leaf,
    title: 'Sumber dari Nelayan Lokal',
    desc:  'Bermitra langsung dengan nelayan lokal Lombok Timur, Banyuwangi, Kalimantan, dan Ujung Pandang untuk menjamin kualitas terbaik.',
    color: 'text-teal-600',
    bg:    'bg-teal-50',
  },
]

export function WhyUsSection() {
  return (
    <section className="section-mobile bg-white">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14 animate-fade-up">
          <span className="section-tag">Keunggulan Kami</span>
          <h2 className="text-responsive-title font-bold text-ocean-900 mb-4 font-display">Mengapa Memilih UD. Baura?</h2>
          <div className="divider mx-auto mb-4" />
          <p className="text-responsive-subtitle text-ocean-600 mx-auto leading-relaxed">
            Kepercayaan yang dibangun selama lebih dari 30 tahun bukan hanya soal pengalaman —
            melainkan standar kualitas yang kami jaga setiap harinya.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <div
                key={i}
                className="p-5 md:p-7 rounded-xl md:rounded-2xl border border-gray-100 hover:border-ocean-100
                           hover:shadow-card transition-all duration-300 group animate-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`inline-flex p-2.5 md:p-3 rounded-lg md:rounded-xl ${f.bg} mb-4 md:mb-5
                                group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-5 md:w-6 h-5 md:h-6 ${f.color}`} />
                </div>
                <h3 className="font-semibold text-ocean-900 text-base md:text-lg mb-2 md:mb-3 font-display">{f.title}</h3>
                <p className="text-xs md:text-sm text-ocean-500 leading-relaxed">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Distribution Section ─────────────────────────────────────────────────────
const domestic = ['Bali', 'Surabaya', 'Jakarta', 'Mataram', 'Makassar']
const exportDests = [
  { city: 'Tokyo', country: 'Jepang 🇯🇵' },
  { city: 'Osaka', country: 'Jepang 🇯🇵' },
  { city: 'Singapore', country: 'Singapura 🇸🇬' },
  { city: 'Seoul', country: 'Korea Selatan 🇰🇷' },
]

export function DistributionSection() {
  return (
    <section className="section-mobile gradient-ocean text-white relative overflow-hidden">
      <div className="absolute inset-0 fish-pattern opacity-30 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14 animate-fade-up">
          <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase
                           text-ocean-300 bg-white/10 px-3 md:px-4 py-1 md:py-1.5 rounded-full mb-4">
            Jaringan Distribusi
          </span>
          <h2 className="text-responsive-title font-display font-bold text-white mb-4">
            Dari Lombok ke Seluruh Dunia
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-ocean-400 to-sand-400 rounded-full mx-auto mb-4" />
          <p className="text-responsive-subtitle text-ocean-200 leading-relaxed">
            Jaringan distribusi kami menjangkau kota-kota besar Indonesia dan pasar ekspor Asia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {/* Domestic */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-2xl p-5 md:p-7 border border-white/20 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <div className="w-8 h-8 rounded-full bg-ocean-400/30 flex items-center justify-center text-sm flex-shrink-0">
                🇮🇩
              </div>
              <h3 className="font-semibold text-white text-base md:text-lg">Distribusi Domestik</h3>
            </div>
            <div className="flex flex-wrap gap-2 mb-4 md:mb-5">
              {domestic.map(city => (
                <span key={city}
                  className="px-3 md:px-4 py-1.5 md:py-2 bg-white/15 text-ocean-100 rounded-full text-xs md:text-sm
                             border border-white/20 hover:bg-white/25 transition-colors touch-target">
                  {city}
                </span>
              ))}
            </div>
            <p className="text-ocean-300 text-xs md:text-sm leading-relaxed">
              Pengiriman rutin ke kota-kota besar Indonesia menggunakan armada berpendingin.
              Waktu tempuh 1–3 hari tergantung tujuan.
            </p>
          </div>

          {/* Export */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg md:rounded-2xl p-5 md:p-7 border border-white/20 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <div className="w-8 h-8 rounded-full bg-sand-400/30 flex items-center justify-center text-sm flex-shrink-0">
                🌍
              </div>
              <h3 className="font-semibold text-white text-base md:text-lg">Pasar Ekspor</h3>
            </div>
            <div className="space-y-2 md:space-y-3 mb-4 md:mb-5">
              {exportDests.map(dest => (
                <div key={dest.city}
                  className="flex items-center justify-between px-3 md:px-4 py-2 md:py-2.5 bg-white/10
                             rounded-lg md:rounded-xl border border-white/10 hover:bg-white/15 transition-colors">
                  <span className="text-white font-medium text-xs md:text-sm">{dest.city}</span>
                  <span className="text-ocean-300 text-xs">{dest.country}</span>
                </div>
              ))}
            </div>
            <p className="text-ocean-300 text-xs md:text-sm leading-relaxed">
              Ekspor ikan tuna segar untuk kebutuhan sashimi dan produk premium pasar Asia.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
const testimonials = [
  {
    name:    'Budi Santoso',
    role:    'Manajer Pengadaan, Hotel Bintang 5 Bali',
    content: 'UD. Baura sudah menjadi supplier tuna kami selama 5 tahun. Kualitasnya konsisten, pengiriman tepat waktu, dan harganya sangat kompetitif. Tim mereka sangat responsif.',
    avatar:  'BS',
    rating:  5,
  },
  {
    name:    'Takahashi Yuki',
    role:    'Procurement Manager, Osaka Fish Market',
    content: 'We have been importing fresh tuna from UD. Baura for 3 years. The quality meets our strict sashimi-grade standards. Highly recommended for Japanese market export.',
    avatar:  'TY',
    rating:  5,
  },
  {
    name:    'Ahmad Fauzi',
    role:    'Pemilik Restoran Seafood, Surabaya',
    content: 'Pasokan ikan dari Baura selalu segar dan sesuai standar. Mereka fleksibel untuk order mendadak dan tim-nya sangat profesional dalam penanganan ikan.',
    avatar:  'AF',
    rating:  5,
  },
]

export function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    setTouchEnd(e.changedTouches[0].clientX)
    handleSwipe()
  }

  const handleSwipe = () => {
    if (touchStart - touchEnd > 50) {
      // Swipe left - go to next slide
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }

    if (touchEnd - touchStart > 50) {
      // Swipe right - go to previous slide
      setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    }
  }

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <section className="section-mobile bg-ocean-50/30">
      <div className="container-custom">
        <div className="text-center max-w-xl mx-auto mb-10 md:mb-14 animate-fade-up">
          <span className="section-tag">Testimoni</span>
          <h2 className="text-responsive-title font-bold text-ocean-900 mb-4 font-display">Dipercaya Mitra Kami</h2>
          <div className="divider mx-auto" />
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div
            ref={carouselRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="overflow-hidden"
          >
            <div
              className="flex transition-transform duration-300 ease-out"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="card p-6 h-full bg-white">
                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(t.rating)].map((_, s) => (
                        <span key={s} className="text-sand-400 text-lg">★</span>
                      ))}
                    </div>
                    <p className="text-ocean-600 text-sm leading-relaxed mb-6 italic min-h-16">
                      &ldquo;{t.content}&rdquo;
                    </p>
                    <div className="flex items-center gap-3 pt-4 border-t border-ocean-50">
                      <div className="w-10 h-10 rounded-full gradient-ocean flex items-center justify-center
                                      text-white text-sm font-bold font-display flex-shrink-0">
                        {t.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-ocean-900 text-sm">{t.name}</div>
                        <div className="text-ocean-400 text-xs">{t.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-between mt-6 gap-4">
            <button
              onClick={handlePrev}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg
                         bg-ocean-100 hover:bg-ocean-200 text-ocean-700 font-medium text-sm
                         transition-colors touch-target"
              aria-label="Testimoni sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
              Sebelumnya
            </button>

            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === currentSlide
                      ? 'w-6 bg-ocean-600'
                      : 'w-2 bg-ocean-300 hover:bg-ocean-400'
                  }`}
                  aria-label={`Testimoni ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg
                         bg-ocean-100 hover:bg-ocean-200 text-ocean-700 font-medium text-sm
                         transition-colors touch-target"
              aria-label="Testimoni selanjutnya"
            >
              Selanjutnya
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Slide counter */}
          <div className="text-center mt-4 text-sm text-ocean-600">
            {currentSlide + 1} / {testimonials.length}
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="card p-4 md:p-7 animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
              {/* Stars */}
              <div className="flex gap-1 mb-4 md:mb-5">
                {[...Array(t.rating)].map((_, s) => (
                  <span key={s} className="text-sand-400 text-base md:text-lg">★</span>
                ))}
              </div>
              <p className="text-ocean-600 text-xs md:text-sm leading-relaxed mb-4 md:mb-6 italic">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 md:pt-4 border-t border-ocean-50">
                <div className="w-9 md:w-10 h-9 md:h-10 rounded-full gradient-ocean flex items-center justify-center
                                text-white text-xs md:text-sm font-bold font-display flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-ocean-900 text-xs md:text-sm">{t.name}</div>
                  <div className="text-ocean-400 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CTA Section ──────────────────────────────────────────────────────────────
export function CtaSection() {
  return (
    <section className="section-mobile bg-white">
      <div className="container-custom">
        <div className="relative rounded-xl md:rounded-3xl gradient-ocean p-6 md:p-12 lg:p-16 overflow-hidden text-center animate-fade-up">
          <div className="absolute inset-0 fish-pattern opacity-30 pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-responsive-title font-display font-bold text-white mb-3 md:mb-4">
              Siap Bermitra dengan Kami?
            </h2>
            <p className="text-responsive-subtitle text-ocean-200 mb-6 md:mb-8 leading-relaxed">
              Hubungi tim kami sekarang untuk mendapatkan penawaran harga terbaik
              dan informasi ketersediaan stok terkini.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact#inquiry" className="btn-primary text-base px-6 md:px-8 py-3 md:py-4 group">
                Minta Penawaran Sekarang
                <ArrowRight className="w-4 md:w-5 h-4 md:h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/products" className="btn-outline-white text-base px-6 md:px-8 py-3 md:py-4">
                Lihat Katalog Produk
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyUsSection
