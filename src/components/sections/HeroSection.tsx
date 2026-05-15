'use client'

import Link from 'next/link'
import { ArrowRight, ChevronDown, Play } from 'lucide-react'
import { useState, useEffect } from 'react'

const heroSlides = [
  {
    title_id:    'Kesegaran Laut\nLangsung ke Meja Anda',
    title_en:    'Ocean Freshness\nDelivered to Your Table',
    subtitle_id: 'Pengepul & distributor hasil laut premium Lombok Timur sejak 1993. Melayani distribusi ke Bali, Surabaya, Jakarta, dan pasar ekspor Asia.',
    subtitle_en: 'Premium seafood collector & distributor from East Lombok since 1993. Serving Bali, Surabaya, Jakarta, and Asian export markets.',
    bg:          'from-ocean-950 via-ocean-800 to-ocean-950',
    accent:      'Tuna Segar · Cakalang · Kakap · Fillet',
  },
  {
    title_id:    'Kualitas Ekspor,\nHarga Kompetitif',
    title_en:    'Export Quality,\nCompetitive Price',
    subtitle_id: 'Kapasitas pengiriman 10–18 ton ikan segar per hari dengan fasilitas cold storage modern dan standar penanganan internasional.',
    subtitle_en: 'Shipping capacity of 10–18 tons of fresh fish daily with modern cold storage facilities and international handling standards.',
    bg:          'from-ocean-950 via-ocean-900 to-ocean-800',
    accent:      '80+ Karyawan · Cold Storage · Blast Freezing',
  },
]

export default function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [lang]                = useState<'id' | 'en'>('id')

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const slide = heroSlides[current]

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${slide.bg} transition-all duration-1000`} />

      {/* Decorative circles */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full
                      bg-ocean-600/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full
                      bg-ocean-400/10 blur-3xl pointer-events-none" />

      {/* Fish scale pattern */}
      <div className="absolute inset-0 fish-pattern opacity-40 pointer-events-none" />

      {/* Animated wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-24 animate-wave">
          <path
            fill="white"
            fillOpacity="0.07"
            d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z"
          />
        </svg>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 animate-wave"
             style={{ animationDelay: '2s' }}>
          <path
            fill="white"
            fillOpacity="0.04"
            d="M0,40 C480,80 960,0 1440,40 L1440,80 L0,80 Z"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 flex flex-col justify-center min-h-screen py-32">
        <div className="max-w-3xl">

          {/* Accent badge */}
          <div className="inline-flex items-center gap-2 mb-6 animate-fade-up"
               style={{ animationDelay: '0.1s' }}>
            <span className="w-2 h-2 rounded-full bg-ocean-400 animate-pulse" />
            <span className="text-xs text-ocean-300 tracking-widest uppercase font-medium">
              {slide.accent}
            </span>
          </div>

          {/* Main heading */}
          <h1
            key={current}
            className="hero-title-mobile font-display font-bold text-white
                       leading-[1.1] mb-6 animate-fade-up whitespace-pre-line"
            style={{ animationDelay: '0.2s' }}
          >
            {lang === 'id' ? slide.title_id : slide.title_en}
          </h1>

          {/* Divider */}
          <div className="w-20 h-1 bg-gradient-to-r from-ocean-400 to-sand-400 rounded-full mb-6
                          animate-fade-up" style={{ animationDelay: '0.3s' }} />

          {/* Subtitle */}
          <p className="hero-subtitle-mobile text-ocean-200 leading-relaxed mb-10 max-w-xl
                        animate-fade-up" style={{ animationDelay: '0.4s' }}>
            {lang === 'id' ? slide.subtitle_id : slide.subtitle_en}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.5s' }}>
            <Link href="/products" className="btn-primary group justify-center sm:justify-start w-full sm:w-auto">
              Lihat Produk Kami
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/contact#inquiry" className="btn-outline-white justify-center w-full sm:w-auto">
              Minta Penawaran
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center gap-6 mt-12 animate-fade-up"
               style={{ animationDelay: '0.6s' }}>
            {[
              { value: '30+', label: 'Tahun Pengalaman' },
              { value: '18T', label: 'Ton/Hari' },
              { value: '90+', label: 'Karyawan' },
            ].map(stat => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="text-2xl font-display font-bold text-white">{stat.value}</div>
                <div className="text-xs text-ocean-400 leading-tight max-w-[60px]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === current ? 'w-8 bg-ocean-400' : 'w-3 bg-ocean-600/60'
            }`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float">
        <ChevronDown className="w-6 h-6 text-ocean-400" />
      </div>
    </section>
  )
}
