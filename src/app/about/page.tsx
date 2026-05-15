import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { ShieldCheck, Award, Anchor, Users, Building2, Thermometer } from 'lucide-react'

export const metadata = {
  title: 'Tentang Kami | UD. Baura',
  description: 'Sejarah, visi misi, fasilitas, dan tim UD. Baura — pengepul dan distributor hasil laut terpercaya dari Lombok Timur sejak 1993.',
}

const milestones = [
  { year: '1993', title: 'Berdirinya UD. Baura', desc: 'Keluarga H. Hajir Hasan mendirikan usaha pengepul ikan kecil di Labuhan Lombok, Lombok Timur.' },
  { year: '2001', title: 'Peresmian Resmi', desc: 'UD. Baura diresmikan secara resmi oleh Bupati Lombok Timur pada 3 November 2001 dengan fasilitas yang semakin berkembang.' },
  { year: '2005', title: 'Ekspansi Cold Storage', desc: 'Pembangunan fasilitas cold storage dan pabrik es balok untuk mendukung distribusi jarak jauh ke Bali dan Jawa.' },
  { year: '2010', title: 'Distribusi Nasional', desc: 'Memperluas jaringan distribusi ke Surabaya dan Jakarta, melayani hotel bintang lima, restoran, dan pasar modern.' },
  { year: '2015', title: 'Sertifikasi CPIB', desc: 'Mendapatkan Sertifikat Cara Penanganan Ikan yang Baik (CPIB) dari BKIPM, memenuhi standar kualitas ekspor internasional.' },
  { year: '2020', title: 'Inisiasi Pasar Ekspor', desc: 'Memulai ekspor perdana tuna segar ke Jepang dan Singapura, membuka era baru distribusi internasional UD. Baura.' },
  { year: '2024', title: 'Ekspansi Korea Selatan', desc: 'Menambah pasar ekspor ke Seoul, Korea Selatan, dengan kapasitas pengiriman hingga 18 ton ikan segar per hari.' },
]

const facilities = [
  { icon: Thermometer, title: 'Cold Storage', desc: 'Fasilitas penyimpanan berpendingin dengan kapasitas besar menggunakan teknologi blast freezing untuk menjaga kesegaran ikan dalam jangka panjang.', color: 'text-sky-500', bg: 'bg-sky-50' },
  { icon: Building2, title: 'Pabrik Es Balok', desc: 'Produksi es balok sendiri menggunakan air yang telah diuji oleh Dinas Kesehatan setempat, memastikan higienitas dalam proses penanganan ikan.', color: 'text-ocean-500', bg: 'bg-ocean-50' },
  { icon: Users, title: 'Tim Profesional', desc: '80 karyawan tetap dan 10 karyawan lepas yang terlatih dalam penanganan, sortir, cleaning, filleting, dan pengiriman hasil laut secara higienis.', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: Anchor, title: 'Dermaga Penerimaan', desc: 'Fasilitas bongkar muat langsung dari kapal nelayan yang bersandar, memungkinkan proses pengambilan ikan sejak dini hari dengan cepat dan efisien.', color: 'text-sand-500', bg: 'bg-sand-100' },
]

const certifications = [
  { name: 'Sertifikat Kelayakan Usaha Perikanan', issuer: 'Dinas Kelautan dan Perikanan Lombok Timur', year: '2001', number: 'SKU/DKP/LOTIM/001/2001' },
  { name: 'Cara Penanganan Ikan yang Baik (CPIB)', issuer: 'BKIPM — Kementerian Kelautan dan Perikanan', year: '2015', number: 'CPIB/BKIPM/2015/089' },
  { name: 'Sertifikat Halal MUI', issuer: 'Majelis Ulama Indonesia (MUI) NTB', year: '2018', number: 'MUI/NTB/2018/0234' },
  { name: 'Izin PIRT', issuer: 'Dinas Kesehatan Lombok Timur', year: '2019', number: 'PIRT/DK/LOTIM/2019/456' },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* Hero */}
        <section className="pt-32 pb-20 gradient-ocean relative overflow-hidden">
          <div className="absolute inset-0 fish-pattern opacity-30 pointer-events-none" />
          <div className="container-custom relative z-10">
            <div className="max-w-3xl">
              <span className="inline-block text-xs font-semibold tracking-widest uppercase
                               text-ocean-300 bg-white/10 px-4 py-1.5 rounded-full mb-6">
                Tentang Kami
              </span>
              <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
                Lebih dari 30 Tahun<br />Melayani Industri Perikanan
              </h1>
              <div className="w-20 h-1 bg-gradient-to-r from-ocean-400 to-sand-400 rounded-full mb-6" />
              <p className="text-ocean-200 text-lg leading-relaxed max-w-2xl">
                UD. Baura berdiri sejak 1993 di Labuhan Lombok, Lombok Timur — bermula dari usaha
                pengepul ikan skala kecil yang kini berkembang menjadi distributor hasil laut
                berskala nasional dan internasional dengan kapasitas 10–18 ton per hari.
              </p>
            </div>
          </div>
        </section>

        {/* Visi Misi */}
        <section id="vision" className="section bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="section-tag">Identitas Perusahaan</span>
                <h2 className="section-title">Visi & Misi Kami</h2>
                <div className="divider mb-8" />
                <div className="space-y-8">
                  <div className="relative pl-6 border-l-4 border-ocean-500">
                    <h3 className="font-display font-bold text-ocean-900 text-xl mb-3">Visi</h3>
                    <p className="text-ocean-600 leading-relaxed">
                      Menjadi pengepul dan distributor hasil laut terkemuka di Indonesia,
                      dikenal atas kualitas premium, standar ekspor internasional, dan
                      kontribusi nyata terhadap kesejahteraan nelayan lokal Lombok Timur.
                    </p>
                  </div>
                  <div className="relative pl-6 border-l-4 border-sand-400">
                    <h3 className="font-display font-bold text-ocean-900 text-xl mb-3">Misi</h3>
                    <ul className="space-y-3 text-ocean-600">
                      {[
                        'Menyediakan hasil laut berkualitas tinggi dengan standar penanganan internasional',
                        'Membangun rantai pasokan yang transparan dan menguntungkan nelayan lokal',
                        'Memperluas jaringan distribusi ke pasar domestik dan ekspor Asia',
                        'Mengembangkan fasilitas dan SDM secara berkelanjutan untuk meningkatkan kapasitas layanan',
                      ].map((m, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="w-5 h-5 rounded-full bg-ocean-100 text-ocean-600 text-xs
                                           flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                            {i + 1}
                          </span>
                          <span className="text-sm leading-relaxed">{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '1993', label: 'Tahun Berdiri', sub: 'Diresmikan 3 Nov 2001' },
                  { value: '90+', label: 'Total Karyawan', sub: '80 tetap, 10 lepas' },
                  { value: '18T', label: 'Ton/Hari', sub: 'Kapasitas distribusi' },
                  { value: '9', label: 'Kota Distribusi', sub: 'Domestik & ekspor' },
                  { value: '4+', label: 'Sertifikasi', sub: 'Nasional & internasional' },
                  { value: '30+', label: 'Tahun Pengalaman', sub: 'Industri perikanan NTB' },
                ].map((s, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-ocean-50 border border-ocean-100
                                          hover:border-ocean-300 transition-colors">
                    <div className="text-3xl font-display font-bold text-ocean-700 mb-1">{s.value}</div>
                    <div className="text-sm font-semibold text-ocean-900 mb-1">{s.label}</div>
                    <div className="text-xs text-ocean-400">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Timeline / Sejarah */}
        <section id="history" className="section bg-ocean-50/40">
          <div className="container-custom">
            <div className="text-center max-w-xl mx-auto mb-14">
              <span className="section-tag">Perjalanan Kami</span>
              <h2 className="section-title">Sejarah Perusahaan</h2>
              <div className="divider mx-auto" />
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5
                              bg-gradient-to-b from-ocean-200 via-ocean-400 to-ocean-200
                              md:-translate-x-1/2 hidden sm:block" />

              <div className="space-y-8">
                {milestones.map((m, i) => (
                  <div key={i} className={`relative flex flex-col sm:flex-row gap-6 sm:gap-0
                    ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>

                    {/* Content */}
                    <div className={`sm:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'sm:pr-8 sm:text-right' : 'sm:pl-8'}`}>
                      <div className="card p-6">
                        <div className="text-ocean-500 font-display font-bold text-2xl mb-2">{m.year}</div>
                        <h3 className="font-semibold text-ocean-900 text-lg mb-2">{m.title}</h3>
                        <p className="text-sm text-ocean-500 leading-relaxed">{m.desc}</p>
                      </div>
                    </div>

                    {/* Dot */}
                    <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 top-6
                                    w-4 h-4 rounded-full bg-ocean-500 border-4 border-white shadow-ocean z-10" />

                    {/* Spacer */}
                    <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Fasilitas */}
        <section id="facility" className="section bg-white">
          <div className="container-custom">
            <div className="text-center max-w-xl mx-auto mb-14">
              <span className="section-tag">Infrastruktur</span>
              <h2 className="section-title">Fasilitas Kami</h2>
              <div className="divider mx-auto mb-4" />
              <p className="section-subtitle mx-auto text-center">
                Didukung fasilitas modern untuk menjamin kualitas produk dari dermaga hingga ke tangan pelanggan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {facilities.map((f, i) => {
                const Icon = f.icon
                return (
                  <div key={i} className="flex gap-5 p-7 rounded-2xl border border-gray-100
                                          hover:border-ocean-100 hover:shadow-card transition-all duration-300">
                    <div className={`inline-flex p-4 rounded-2xl ${f.bg} flex-shrink-0 self-start`}>
                      <Icon className={`w-7 h-7 ${f.color}`} />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-ocean-900 text-xl mb-3">{f.title}</h3>
                      <p className="text-ocean-500 leading-relaxed text-sm">{f.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Sertifikasi */}
        <section className="section gradient-ocean relative overflow-hidden">
          <div className="absolute inset-0 fish-pattern opacity-20 pointer-events-none" />
          <div className="container-custom relative z-10">
            <div className="text-center max-w-xl mx-auto mb-14">
              <span className="inline-block text-xs font-semibold tracking-widest uppercase
                               text-ocean-300 bg-white/10 px-4 py-1.5 rounded-full mb-4">
                Legalitas & Kepercayaan
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Sertifikasi & Legalitas
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-ocean-400 to-sand-400 rounded-full mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certifications.map((c, i) => (
                <div key={i} className="flex items-start gap-4 p-6 bg-white/10 backdrop-blur-sm
                                        rounded-2xl border border-white/20 hover:bg-white/15 transition-colors">
                  <div className="flex-shrink-0">
                    <ShieldCheck className="w-8 h-8 text-ocean-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-base mb-1">{c.name}</h3>
                    <p className="text-ocean-300 text-sm mb-2">{c.issuer}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-ocean-400">No: {c.number}</span>
                      <span className="px-2 py-0.5 bg-ocean-500/30 text-ocean-200 text-xs rounded-full">{c.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
