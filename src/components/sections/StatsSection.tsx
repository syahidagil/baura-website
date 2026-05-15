import { Users, TrendingUp, Award, Anchor } from 'lucide-react'

const stats = [
  {
    icon:  Anchor,
    value: '1993',
    label: 'Tahun Berdiri',
    desc:  'Lebih dari 30 tahun melayani industri perikanan',
    color: 'text-ocean-500',
    bg:    'bg-ocean-50',
  },
  {
    icon:  TrendingUp,
    value: '18 Ton',
    label: 'Kapasitas Per Hari',
    desc:  'Pasokan ikan segar harian dari nelayan lokal & pendatang',
    color: 'text-sand-500',
    bg:    'bg-sand-50',
  },
  {
    icon:  Users,
    value: '90+',
    label: 'Total Karyawan',
    desc:  '80 karyawan tetap dan 10 karyawan lepas terlatih',
    color: 'text-ocean-600',
    bg:    'bg-ocean-50',
  },
  {
    icon:  Award,
    value: '9 Kota',
    label: 'Area Distribusi',
    desc:  'Domestik & ekspor ke Bali, Jakarta, Jepang, Singapura',
    color: 'text-emerald-600',
    bg:    'bg-emerald-50',
  },
]

export default function StatsSection() {
  return (
    <section className="section-mobile py-12 md:py-16 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <div
                key={i}
                className="relative p-4 md:p-8 rounded-xl md:rounded-2xl border border-gray-100
                           hover:shadow-card transition-all duration-300 group bg-white
                           animate-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`inline-flex p-2 md:p-3 rounded-lg md:rounded-xl ${stat.bg} mb-3 md:mb-4
                                group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-5 md:w-6 h-5 md:h-6 ${stat.color}`} />
                </div>
                <div className="text-2xl md:text-4xl font-display font-bold text-ocean-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm font-semibold text-ocean-700 mb-2">{stat.label}</div>
                <div className="text-xs text-ocean-400 leading-relaxed hidden md:block">{stat.desc}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
