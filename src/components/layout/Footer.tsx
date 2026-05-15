import Link from 'next/link'
import { Fish, MapPin, Phone, Mail, MessageCircle } from 'lucide-react'

const productLinks = [
  { href: '/products#tuna',     label: 'Ikan Tuna Segar' },
  { href: '/products#fillet',   label: 'Fillet Tuna' },
  { href: '/products#cakalang', label: 'Ikan Cakalang' },
  { href: '/products#kakap',    label: 'Ikan Kakap Merah' },
  { href: '/products#beku',     label: 'Tuna Beku' },
]

const companyLinks = [
  { href: '/about',             label: 'Tentang Kami' },
  { href: '/about#history',     label: 'Sejarah Perusahaan' },
  { href: '/about#facility',    label: 'Fasilitas' },
  { href: '/partnership',       label: 'Program Kemitraan' },
  { href: '/contact',           label: 'Kontak' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ocean-950 text-ocean-200">
      {/* Main footer */}
      <div className="container-custom py-8 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">

          {/* Brand */}
          <div className="lg:col-span-1 animate-fade-up">
            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-5">
              <div className="flex items-center justify-center w-9 md:w-10 h-9 md:h-10 bg-ocean-600 rounded-lg md:rounded-xl">
                <Fish className="w-5 md:w-6 h-5 md:h-6 text-white" />
              </div>
              <div>
                <div className="text-white font-display font-bold text-lg md:text-xl">UD. Baura</div>
                <div className="text-ocean-400 text-[8px] md:text-[10px] tracking-widest uppercase">Seafood Distributor</div>
              </div>
            </div>
            <p className="text-xs md:text-sm leading-relaxed text-ocean-400 mb-4 md:mb-6">
              Pengepul & distributor hasil laut terpercaya dari Lombok Timur sejak 1993.
              Melayani kebutuhan ikan segar berkualitas untuk pasar domestik dan internasional.
            </p>

            {/* Social / WhatsApp */}
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || '6281234567890'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center md:justify-start gap-2 px-4 py-2.5 rounded-lg md:rounded-xl
                         bg-emerald-600 hover:bg-emerald-500 text-white text-xs md:text-sm font-medium
                         transition-colors duration-200 touch-target w-full md:w-auto"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Kami
            </a>
          </div>

          {/* Products */}
          <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <h4 className="text-white font-semibold text-xs md:text-sm uppercase tracking-widest mb-3 md:mb-5">
              Produk
            </h4>
            <ul className="space-y-2 md:space-y-3">
              {productLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs md:text-sm text-ocean-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <h4 className="text-white font-semibold text-xs md:text-sm uppercase tracking-widest mb-3 md:mb-5">
              Perusahaan
            </h4>
            <ul className="space-y-2 md:space-y-3">
              {companyLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs md:text-sm text-ocean-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <h4 className="text-white font-semibold text-xs md:text-sm uppercase tracking-widest mb-3 md:mb-5">
              Kontak
            </h4>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-ocean-500 mt-0.5 flex-shrink-0" />
                <span className="text-xs md:text-sm text-ocean-400 leading-relaxed">
                  Jl. Raya Labuhan Lombok,<br />
                  Kec. Pringgabaya,<br />
                  Lombok Timur, NTB 83653
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-ocean-500 flex-shrink-0" />
                <a href="tel:+62376123456" className="text-xs md:text-sm text-ocean-400 hover:text-white transition-colors touch-target">
                  (0376) 123-456
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-ocean-500 flex-shrink-0" />
                <a href="mailto:info@udbaura.com" className="text-xs md:text-sm text-ocean-400 hover:text-white transition-colors touch-target">
                  info@udbaura.com
                </a>
              </li>
            </ul>

            {/* Operational hours */}
            <div className="mt-4 md:mt-5 p-3 bg-ocean-900/50 rounded-lg md:rounded-xl border border-ocean-800">
              <div className="text-xs font-semibold text-ocean-300 mb-2 uppercase tracking-wider">
                Jam Operasional
              </div>
              <div className="text-xs text-ocean-400 space-y-1">
                <div className="flex justify-between">
                  <span>Senin – Sabtu</span>
                  <span className="text-white">06:00 – 17:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Minggu</span>
                  <span className="text-white">06:00 – 12:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-ocean-900">
        <div className="container-custom py-4 md:py-5 flex flex-col sm:flex-row items-center justify-between gap-2 md:gap-3 text-center sm:text-left">
          <p className="text-xs text-ocean-600">
            © {year} UD. Baura. All rights reserved. Terdaftar di Lombok Timur, NTB.
          </p>
          <div className="flex items-center gap-3 md:gap-4 text-xs text-ocean-600">
            <Link href="/privacy" className="hover:text-ocean-400 transition-colors touch-target">Privacy Policy</Link>
            <Link href="/terms"   className="hover:text-ocean-400 transition-colors touch-target">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
