import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'
import {
  Handshake, Globe2, Package, ArrowRight,
  CheckCircle2, Building2, Ship, Store,
} from 'lucide-react'

export const metadata = {
  title: 'Kemitraan | UD. Baura',
  description: 'Program kemitraan UD. Baura untuk buyer domestik, eksportir, dan distributor hasil laut. Pelajari skema kerja sama dan cara bergabung.',
}

const partnerTypes = [
  {
    icon:  Building2,
    title: 'Buyer Domestik',
    title_en: 'Domestic Buyer',
    desc:  'Hotel, restoran, katering, pasar modern, dan distributor dalam negeri yang membutuhkan pasokan ikan segar atau beku secara rutin.',
    benefits: [
      'Harga kompetitif & stabil',
      'Pengiriman terjadwal ke seluruh Indonesia',
      'Jaminan kesegaran dengan cold chain logistics',
      'Dukungan dokumen & invoice resmi',
    ],
    color: 'from-ocean-600 to-ocean-800',
    light: 'bg-ocean-50 border-ocean-100',
    iconBg: 'bg-ocean-100 text-ocean-600',
  },
  {
    icon:  Globe2,
    title: 'Mitra Ekspor',
    title_en: 'Export Partner',
    desc:  'Importir dan buyer internasional dari Jepang, Singapura, Korea, dan negara-negara lain yang membutuhkan tuna sashimi-grade dan ikan premium.',
    benefits: [
      'Produk bersertifikat ekspor (CPIB)',
      'Pengurusan dokumen ekspor (COO, Health Certificate)',
      'Blast-frozen tuna untuk pengiriman udara & laut',
      'Koordinasi logistik internasional',
    ],
    color: 'from-sand-500 to-sand-600',
    light: 'bg-sand-50 border-sand-200',
    iconBg: 'bg-sand-100 text-sand-600',
  },
  {
    icon:  Store,
    title: 'Reseller & Sub-distributor',
    title_en: 'Reseller & Sub-distributor',
    desc:  'Pelaku usaha yang ingin menjadi mitra sub-distribusi di daerah masing-masing, mendistribusikan produk UD. Baura ke pasar lokal.',
    benefits: [
      'Harga khusus mitra / reseller',
      'Dukungan marketing & branding',
      'Fleksibilitas minimum order',
      'Training penanganan produk',
    ],
    color: 'from-emerald-600 to-emerald-700',
    light: 'bg-emerald-50 border-emerald-100',
    iconBg: 'bg-emerald-100 text-emerald-600',
  },
  {
    icon:  Ship,
    title: 'Nelayan & Pemasok',
    title_en: 'Fisher & Supplier',
    desc:  'Nelayan lokal atau armada kapal yang ingin menjual hasil tangkapan secara langsung kepada UD. Baura dengan harga fair dan pembayaran cepat.',
    benefits: [
      'Harga beli terbaik di pasar',
      'Pembayaran tunai & tepat waktu',
      'Penerimaan 7 hari seminggu',
      'Fasilitas bongkar muat di dermaga',
    ],
    color: 'from-purple-600 to-purple-700',
    light: 'bg-purple-50 border-purple-100',
    iconBg: 'bg-purple-100 text-purple-600',
  },
]

const steps = [
  { num: '01', title: 'Hubungi Kami', desc: 'Isi formulir inquiry atau hubungi langsung via WhatsApp / telepon. Tim kami merespons dalam 1×24 jam.' },
  { num: '02', title: 'Diskusi Kebutuhan', desc: 'Kami akan mendiskusikan jenis produk, volume, frekuensi pengiriman, dan persyaratan kualitas yang Anda butuhkan.' },
  { num: '03', title: 'Penawaran Harga', desc: 'Anda menerima proposal harga dan skema kerja sama yang transparan, disesuaikan dengan kebutuhan dan volume order.' },
  { num: '04', title: 'MoU & Perjanjian', desc: 'Penandatanganan nota kesepahaman (MoU) atau Purchase Order sebagai dasar kerja sama yang sah dan terlindungi.' },
  { num: '05', title: 'Pengiriman Perdana', desc: 'Pengiriman pertama dilakukan dengan pengawasan penuh untuk memastikan standar kualitas sesuai kesepakatan.' },
  { num: '06', title: 'Kemitraan Jangka Panjang', desc: 'Evaluasi berkala, penyesuaian harga musiman, dan dukungan aftersales untuk memastikan kerja sama berjalan lancar.' },
]

const faqs = [
  { q: 'Berapa minimum order untuk buyer baru?', a: 'Minimum order bervariasi per produk: tuna segar minimal 100 kg, fillet 50 kg, dan ikan layang 200 kg. Kami fleksibel untuk order perdana dan dapat menyesuaikan kebutuhan.' },
  { q: 'Apakah bisa request jadwal pengiriman rutin?', a: 'Ya, kami sangat menyarankan jadwal pengiriman rutin agar stok terjamin. Kami melayani pengiriman harian, mingguan, atau sesuai jadwal yang disepakati.' },
  { q: 'Apakah ada garansi kualitas produk?', a: 'Setiap produk telah melalui sortir dan quality check sebelum dikirimkan. Kami memiliki kebijakan komplain dan penggantian produk jika tidak sesuai standar yang disepakati.' },
  { q: 'Bagaimana proses pembayaran?', a: 'Untuk buyer baru, sistem pembayaran adalah DP 50% sebelum pengiriman dan pelunasan saat produk diterima. Buyer yang sudah berjalan dapat mengajukan sistem NET 7 atau NET 14.' },
  { q: 'Apakah UD. Baura bisa menyiapkan dokumen ekspor?', a: 'Ya. Kami memiliki pengalaman menyiapkan Certificate of Origin, Health Certificate, dan dokumen pendukung ekspor lainnya bekerja sama dengan BKIPM dan instansi terkait.' },
]

export default function PartnershipPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* Hero */}
        <section className="pt-32 pb-20 gradient-ocean relative overflow-hidden">
          <div className="absolute inset-0 fish-pattern opacity-30 pointer-events-none" />
          <div className="container-custom relative z-10 text-center">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase
                             text-ocean-300 bg-white/10 px-4 py-1.5 rounded-full mb-6">
              Program Kemitraan
            </span>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Tumbuh Bersama UD. Baura
            </h1>
            <div className="w-20 h-1 bg-gradient-to-r from-ocean-400 to-sand-400 rounded-full mx-auto mb-6" />
            <p className="text-ocean-200 text-lg max-w-2xl mx-auto leading-relaxed">
              Kami membuka kemitraan dengan buyer domestik, mitra ekspor, reseller, dan nelayan
              dalam sebuah ekosistem bisnis perikanan yang saling menguntungkan.
            </p>
          </div>
        </section>

        {/* Partner Types */}
        <section className="section bg-white">
          <div className="container-custom">
            <div className="text-center max-w-xl mx-auto mb-14">
              <span className="section-tag">Jenis Kemitraan</span>
              <h2 className="section-title">Bergabung Sesuai Kebutuhan Anda</h2>
              <div className="divider mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {partnerTypes.map((p, i) => {
                const Icon = p.icon
                return (
                  <div key={i} className={`rounded-2xl border p-8 ${p.light}
                                          hover:shadow-card transition-all duration-300 group`}>
                    <div className="flex items-start gap-4 mb-5">
                      <div className={`p-3 rounded-xl ${p.iconBg} flex-shrink-0
                                      group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-ocean-900 text-xl">{p.title}</h3>
                        <p className="text-xs text-ocean-400 italic">{p.title_en}</p>
                      </div>
                    </div>
                    <p className="text-ocean-600 text-sm leading-relaxed mb-6">{p.desc}</p>
                    <ul className="space-y-2.5">
                      {p.benefits.map((b, j) => (
                        <li key={j} className="flex items-center gap-3 text-sm text-ocean-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <Link href="/contact#inquiry"
                          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold
                                     text-ocean-600 hover:text-ocean-800 transition-colors group/link">
                      Daftar sebagai {p.title}
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="section bg-ocean-50/40">
          <div className="container-custom">
            <div className="text-center max-w-xl mx-auto mb-14">
              <span className="section-tag">Proses Kemitraan</span>
              <h2 className="section-title">Cara Kerja Sama dengan Kami</h2>
              <div className="divider mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {steps.map((s, i) => (
                <div key={i} className="relative card p-7 group">
                  <div className="text-5xl font-display font-bold text-ocean-100 mb-4
                                  group-hover:text-ocean-200 transition-colors select-none">
                    {s.num}
                  </div>
                  <h3 className="font-semibold text-ocean-900 text-lg mb-3">{s.title}</h3>
                  <p className="text-sm text-ocean-500 leading-relaxed">{s.desc}</p>
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                      <ArrowRight className="w-5 h-5 text-ocean-300" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section bg-white">
          <div className="container-custom max-w-3xl">
            <div className="text-center mb-14">
              <span className="section-tag">FAQ</span>
              <h2 className="section-title">Pertanyaan yang Sering Ditanyakan</h2>
              <div className="divider mx-auto" />
            </div>

            <div className="space-y-4">
              {faqs.map((f, i) => (
                <div key={i} className="rounded-2xl border border-ocean-100 overflow-hidden">
                  <div className="p-6 bg-ocean-50/50">
                    <div className="flex items-start gap-3">
                      <span className="text-ocean-500 font-bold text-lg mt-0.5 flex-shrink-0">Q.</span>
                      <h3 className="font-semibold text-ocean-900">{f.q}</h3>
                    </div>
                  </div>
                  <div className="p-6 border-t border-ocean-50">
                    <div className="flex items-start gap-3">
                      <span className="text-sand-500 font-bold text-lg mt-0.5 flex-shrink-0">A.</span>
                      <p className="text-ocean-600 text-sm leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 gradient-ocean relative overflow-hidden">
          <div className="absolute inset-0 fish-pattern opacity-20 pointer-events-none" />
          <div className="container-custom relative z-10 text-center">
            <Handshake className="w-14 h-14 text-ocean-300 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Mulai Kerja Sama Hari Ini
            </h2>
            <p className="text-ocean-200 text-lg max-w-xl mx-auto mb-8">
              Tim kami siap mendiskusikan skema kemitraan terbaik untuk bisnis Anda.
              Hubungi kami dan dapatkan respons dalam 1×24 jam.
            </p>
            <Link href="/contact#inquiry" className="btn-primary text-base px-10 py-4 group">
              Ajukan Kemitraan Sekarang
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
