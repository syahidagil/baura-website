'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Globe, Fish } from 'lucide-react'
import { clsx } from 'clsx'

const navLinks = [
  { href: '/',            label_id: 'Beranda',     label_en: 'Home' },
  { href: '/about',       label_id: 'Tentang Kami', label_en: 'About Us' },
  { href: '/products',    label_id: 'Produk',       label_en: 'Products' },
  { href: '/partnership', label_id: 'Kemitraan',    label_en: 'Partnership' },
  { href: '/contact',     label_id: 'Kontak',       label_en: 'Contact' },
]

export default function Navbar() {
  const [isOpen,     setIsOpen]     = useState(false)
  const [scrolled,   setScrolled]   = useState(false)
  const [lang,       setLang]       = useState<'id' | 'en'>('id')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const label = (link: typeof navLinks[0]) =>
    lang === 'id' ? link.label_id : link.label_en

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-ocean-950/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-18">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 md:gap-3 group touch-target py-2">
            <div className="flex items-center justify-center w-9 md:w-10 h-9 md:h-10 bg-ocean-500 rounded-lg md:rounded-xl group-hover:bg-ocean-400 transition-colors">
              <Fish className="w-5 md:w-6 h-5 md:h-6 text-white" />
            </div>
            <div className="flex flex-col leading-none hidden sm:flex">
              <span className="text-white font-display font-bold text-base md:text-lg tracking-tight">
                UD. Baura
              </span>
              <span className="text-ocean-300 text-[8px] md:text-[10px] tracking-widest uppercase font-medium">
                Seafood Distributor
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-xs md:text-sm font-medium text-ocean-200
                           hover:text-white rounded-lg hover:bg-white/10
                           transition-all duration-200 touch-target"
              >
                {label(link)}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2 md:gap-3">
            {/* Lang Toggle */}
            <button
              onClick={() => setLang(l => l === 'id' ? 'en' : 'id')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg
                         text-ocean-300 hover:text-white hover:bg-white/10
                         text-xs md:text-sm font-medium transition-all duration-200 touch-target"
              aria-label="Toggle Language"
            >
              <Globe className="w-4 h-4" />
              <span className="hidden lg:inline">{lang.toUpperCase()}</span>
            </button>

            {/* CTA */}
            <Link
              href="/contact#inquiry"
              className="btn-primary text-xs md:text-sm px-4 md:px-5 py-2 md:py-2.5"
            >
              {lang === 'id' ? 'Hubungi Kami' : 'Contact Us'}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition touch-target"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={clsx(
          'md:hidden overflow-hidden transition-all duration-300 ease-in-out',
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="bg-ocean-950/98 backdrop-blur-md border-t border-white/10 px-4 py-4 space-y-1">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-ocean-200 hover:text-white
                         hover:bg-white/10 rounded-xl transition-all duration-200
                         font-medium text-sm"
            >
              {label(link)}
            </Link>
          ))}
          <div className="pt-3 border-t border-white/10 flex flex-col gap-2 sm:flex-row sm:gap-3">
            <button
              onClick={() => setLang(l => l === 'id' ? 'en' : 'id')}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl
                         text-ocean-300 hover:text-white border border-white/20
                         text-sm font-medium transition-all touch-target flex-1"
            >
              <Globe className="w-4 h-4" />
              {lang === 'id' ? 'English' : 'Bahasa Indonesia'}
            </button>
            <Link
              href="/contact#inquiry"
              onClick={() => setIsOpen(false)}
              className="btn-primary flex-1 text-center justify-center text-sm"
            >
              {lang === 'id' ? 'Hubungi Kami' : 'Contact Us'}
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
