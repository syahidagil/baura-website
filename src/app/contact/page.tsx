'use client'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2, Loader2 } from 'lucide-react'

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 gradient-ocean relative overflow-hidden">
          <div className="absolute inset-0 fish-pattern opacity-30 pointer-events-none" />
          <div className="container-custom relative z-10 text-center">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase
                             text-ocean-300 bg-white/10 px-4 py-1.5 rounded-full mb-6">
              Hubungi Kami
            </span>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-4">
              Mari Berdiskusi
            </h1>
            <p className="text-ocean-200 text-lg max-w-xl mx-auto">
              Tim kami siap membantu kebutuhan Anda. Isi formulir atau hubungi kami langsung.
            </p>
          </div>
        </section>

        <section className="section bg-ocean-50/30">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

              {/* Contact Info */}
              <div className="lg:col-span-1 space-y-6">
                <div>
                  <h2 className="text-2xl font-display font-bold text-ocean-900 mb-2">Informasi Kontak</h2>
                  <p className="text-ocean-500 text-sm leading-relaxed">
                    Kami beroperasi setiap hari untuk melayani kebutuhan Anda.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      icon: MapPin,
                      label: 'Alamat',
                      value: 'Jl. Raya Labuhan Lombok, Kec. Pringgabaya, Lombok Timur, NTB 83653',
                      link: 'https://maps.google.com/?q=Labuhan+Lombok+Lombok+Timur',
                    },
                    {
                      icon: Phone,
                      label: 'Telepon',
                      value: '(0376) 123-456',
                      link: 'tel:+62376123456',
                    },
                    {
                      icon: Mail,
                      label: 'Email',
                      value: 'info@udbaura.com',
                      link: 'mailto:info@udbaura.com',
                    },
                    {
                      icon: MessageCircle,
                      label: 'WhatsApp',
                      value: '+62 812-3456-7890',
                      link: 'https://wa.me/6281234567890',
                    },
                  ].map((item, i) => {
                    const Icon = item.icon
                    return (
                      <a
                        key={i}
                        href={item.link}
                        target={item.link.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="flex items-start gap-4 p-4 rounded-xl bg-white border border-ocean-100
                                   hover:border-ocean-300 hover:shadow-card transition-all duration-200 group"
                      >
                        <div className="p-2 rounded-lg bg-ocean-50 group-hover:bg-ocean-100 transition-colors flex-shrink-0">
                          <Icon className="w-5 h-5 text-ocean-600" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-ocean-400 uppercase tracking-wider mb-1">{item.label}</div>
                          <div className="text-sm text-ocean-800 font-medium leading-relaxed">{item.value}</div>
                        </div>
                      </a>
                    )
                  })}
                </div>

                {/* Jam Operasional */}
                <div className="p-5 rounded-xl bg-white border border-ocean-100">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-5 h-5 text-ocean-500" />
                    <h3 className="font-semibold text-ocean-900 text-sm">Jam Operasional</h3>
                  </div>
                  <div className="space-y-2 text-sm">
                    {[
                      { day: 'Senin – Jumat', time: '06:00 – 17:00 WITA' },
                      { day: 'Sabtu',         time: '06:00 – 15:00 WITA' },
                      { day: 'Minggu',        time: '06:00 – 12:00 WITA' },
                    ].map((h, i) => (
                      <div key={i} className="flex justify-between items-center py-1.5 border-b border-ocean-50 last:border-0">
                        <span className="text-ocean-500">{h.day}</span>
                        <span className="font-medium text-ocean-800">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 rounded-xl
                             bg-emerald-500 hover:bg-emerald-600 text-white font-semibold
                             transition-colors duration-200"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat WhatsApp Sekarang
                </a>
              </div>

              {/* Forms */}
              <div className="lg:col-span-2 space-y-8">
                <InquiryForm />
                <ContactForm />
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="mt-12 rounded-2xl overflow-hidden border border-ocean-100 shadow-card">
              <div className="bg-ocean-900 h-12 flex items-center px-5">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-ocean-400" />
                  <span className="text-ocean-200 text-sm font-medium">Lokasi UD. Baura — Labuhan Lombok, Lombok Timur</span>
                </div>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31644.40264671!2d116.6!3d-8.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dcdf1!2sLabuhan+Lombok!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi UD. Baura"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

// ─── Inquiry Form ─────────────────────────────────────────────────────────────
function InquiryForm() {
  const [status,  setStatus]  = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [form,    setForm]    = useState({
    company_name:   '',
    contact_name:   '',
    email:          '',
    phone:          '',
    country:        'Indonesia',
    inquiry_type:   'domestic',
    quantity_kg:    '',
    message:        '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/inquiry', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setMessage('Inquiry Anda berhasil dikirim! Tim kami akan menghubungi Anda dalam 1×24 jam.')
        setForm({ company_name: '', contact_name: '', email: '', phone: '', country: 'Indonesia', inquiry_type: 'domestic', quantity_kg: '', message: '' })
      } else {
        const data = await res.json()
        throw new Error(data.error || 'Terjadi kesalahan')
      }
    } catch (err: unknown) {
      setStatus('error')
      setMessage(err instanceof Error ? err.message : 'Gagal mengirim inquiry. Silakan coba lagi.')
    }
  }

  return (
    <div id="inquiry" className="bg-white rounded-2xl border border-ocean-100 shadow-card overflow-hidden">
      <div className="bg-gradient-to-r from-ocean-700 to-ocean-900 px-7 py-5">
        <h2 className="font-display font-bold text-white text-xl">Formulir Permintaan Penawaran</h2>
        <p className="text-ocean-300 text-sm mt-1">Isi detail kebutuhan Anda dan kami akan merespons segera</p>
      </div>

      <form onSubmit={handleSubmit} className="p-7 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">
              Nama Perusahaan / Usaha *
            </label>
            <input name="company_name" value={form.company_name} onChange={handleChange} required
                   placeholder="PT. Maju Seafood / UD. Sumber Ikan"
                   className="input" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">
              Nama PIC / Contact Person *
            </label>
            <input name="contact_name" value={form.contact_name} onChange={handleChange} required
                   placeholder="Budi Santoso"
                   className="input" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">
              Email *
            </label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required
                   placeholder="budi@perusahaan.com"
                   className="input" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">
              Nomor Telepon / WhatsApp *
            </label>
            <input name="phone" value={form.phone} onChange={handleChange} required
                   placeholder="+62 812-XXXX-XXXX"
                   className="input" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">
              Negara / Kota
            </label>
            <input name="country" value={form.country} onChange={handleChange}
                   placeholder="Indonesia"
                   className="input" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">
              Jenis Keperluan *
            </label>
            <select name="inquiry_type" value={form.inquiry_type} onChange={handleChange}
                    className="input bg-white cursor-pointer">
              <option value="domestic">Distribusi Domestik</option>
              <option value="export">Ekspor</option>
              <option value="partnership">Kemitraan / Sub-distributor</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">
            Estimasi Kebutuhan per Bulan (kg)
          </label>
          <input name="quantity_kg" type="number" value={form.quantity_kg} onChange={handleChange}
                 placeholder="Contoh: 500"
                 className="input" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">
            Pesan / Detail Kebutuhan *
          </label>
          <textarea name="message" value={form.message} onChange={handleChange} required rows={4}
                    placeholder="Ceritakan jenis ikan yang Anda butuhkan, frekuensi pengiriman, spesifikasi produk, atau pertanyaan lainnya..."
                    className="textarea" />
        </div>

        {/* Status feedback */}
        {status === 'success' && (
          <div className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-emerald-700">{message}</p>
          </div>
        )}
        {status === 'error' && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-sm text-red-600">{message}</p>
          </div>
        )}

        <button type="submit" disabled={status === 'loading'}
                className="btn-primary w-full justify-center py-4 disabled:opacity-70 disabled:cursor-not-allowed">
          {status === 'loading'
            ? <><Loader2 className="w-4 h-4 animate-spin" /> Mengirim...</>
            : <><Send className="w-4 h-4" /> Kirim Permintaan Penawaran</>
          }
        </button>
      </form>
    </div>
  )
}

// ─── Contact Form ─────────────────────────────────────────────────────────────
function ContactForm() {
  const [status,  setStatus]  = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [form,    setForm]    = useState({ name: '', email: '', phone: '', subject: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setMessage('Pesan berhasil terkirim! Terima kasih, kami akan membalas segera.')
        setForm({ name: '', email: '', phone: '', subject: '', message: '' })
      } else {
        throw new Error('Terjadi kesalahan saat mengirim pesan')
      }
    } catch {
      setStatus('error')
      setMessage('Gagal mengirim pesan. Silakan coba lagi atau hubungi kami via WhatsApp.')
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-ocean-100 shadow-card overflow-hidden">
      <div className="bg-gradient-to-r from-ocean-50 to-ocean-100 border-b border-ocean-100 px-7 py-5">
        <h2 className="font-display font-bold text-ocean-900 text-xl">Pesan Umum</h2>
        <p className="text-ocean-500 text-sm mt-1">Pertanyaan umum, feedback, atau informasi lainnya</p>
      </div>

      <form onSubmit={handleSubmit} className="p-7 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">Nama *</label>
            <input name="name" value={form.name} onChange={handleChange} required
                   placeholder="Nama Anda" className="input" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">Email *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required
                   placeholder="email@anda.com" className="input" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">Nomor Telepon</label>
          <input name="phone" value={form.phone} onChange={handleChange}
                 placeholder="Opsional" className="input" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">Subjek *</label>
          <input name="subject" value={form.subject} onChange={handleChange} required
                 placeholder="Topik pesan Anda" className="input" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">Pesan *</label>
          <textarea name="message" value={form.message} onChange={handleChange} required rows={4}
                    placeholder="Tuliskan pesan Anda di sini..."
                    className="textarea" />
        </div>

        {status === 'success' && (
          <div className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-emerald-700">{message}</p>
          </div>
        )}
        {status === 'error' && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-sm text-red-600">{message}</p>
          </div>
        )}

        <button type="submit" disabled={status === 'loading'}
                className="btn-secondary w-full justify-center py-3.5 disabled:opacity-70 disabled:cursor-not-allowed">
          {status === 'loading'
            ? <><Loader2 className="w-4 h-4 animate-spin" /> Mengirim...</>
            : <><Send className="w-4 h-4" /> Kirim Pesan</>
          }
        </button>
      </form>
    </div>
  )
}
