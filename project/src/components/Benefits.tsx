import { CheckCircle2, Users, Infinity, Shield, Clock, Rocket, Zap, DollarSign } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    title: '10x Lebih Cepat',
    description: 'Produksi konten dalam hitungan menit, bukan jam. Tingkatkan volume output tanpa menambah effort.',
    color: 'blue'
  },
  {
    icon: Shield,
    title: 'Secret Hack AI',
    description: 'Akses teknologi AI terbaru yang tidak tersedia di tempat lain. Rahasia para top affiliator.',
    color: 'purple'
  },
  {
    icon: Users,
    title: 'Personal Branding with AI',
    description: 'Bangun brand identity yang kuat dan konsisten di mata audience. Stand out dari kompetitor.',
    color: 'cyan'
  },
  {
    icon: Rocket,
    title: 'Scaleable',
    description: 'Gunakan untuk berbagai niche dan mudah didelegasikan ke tim. Expand bisnis tanpa stress.',
    color: 'indigo'
  },
  {
    icon: Clock,
    title: 'Bukan Kerja Rodi',
    description: 'Fokus pada strategi dan growth, bukan stuck di produksi konten manual setiap hari.',
    color: 'pink'
  },
  {
    icon: Users,
    title: 'Grup Support VIP',
    description: 'Akses eksklusif ke komunitas affiliator sukses. Share tips, strategi, dan saling support.',
    color: 'blue'
  },
  {
    icon: Infinity,
    title: 'Free Update Lifetime',
    description: 'Bayar sekali, dapat update selamanya. Teknologi terus berkembang, Anda terus dapat yang terbaru.',
    color: 'purple'
  },
  {
    icon: DollarSign,
    title: 'Hemat Budget Sampel',
    description: 'Tidak perlu beli ratusan sampel lagi. Hemat jutaan rupiah yang bisa dialokasikan untuk hal lain.',
    color: 'cyan'
  }
];

const colorClasses: Record<string, { icon: string; text: string }> = {
  blue: { icon: 'bg-blue-500/20 text-blue-400', text: 'text-blue-300' },
  purple: { icon: 'bg-purple-500/20 text-purple-400', text: 'text-purple-300' },
  cyan: { icon: 'bg-cyan-500/20 text-cyan-400', text: 'text-cyan-300' },
  pink: { icon: 'bg-pink-500/20 text-pink-400', text: 'text-pink-300' },
  indigo: { icon: 'bg-indigo-500/20 text-indigo-400', text: 'text-indigo-300' }
};

export default function Benefits() {
  return (
    <section className="relative py-24 px-6">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px]">
        <div className="absolute inset-0 bg-blue-600/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Apa yang Anda Dapatkan?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Bukan hanya tools, tapi sistem lengkap yang mengubah cara Anda bekerja sebagai affiliator.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            const colors = colorClasses[benefit.color];
            return (
              <div key={index} className="group bg-gray-900/40 border border-gray-800 rounded-2xl p-6 backdrop-blur-sm hover:border-gray-700 transition-all">
                <div className={`w-12 h-12 ${colors.icon} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className={`text-lg font-bold mb-2 ${colors.text}`}>{benefit.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-blue-950/60 to-purple-950/60 border border-blue-800/60 rounded-3xl p-10 backdrop-blur-sm">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4 text-white">Plus Bonus Eksklusif: The Underground Vault</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Grok Secret Hack (Akses 24/7)</p>
                    <p className="text-sm text-gray-400">Generate ribuan video review setiap hari, 100% tanpa biaya langganan seumur hidup.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">High-Volume Strategy</p>
                    <p className="text-sm text-gray-400">Cara produksi massal puluhan konten berkualitas setiap hari. Lebih banyak posting, lebih besar peluang FYP.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Inner Circle VIP</p>
                    <p className="text-sm text-gray-400">Grup eksklusif para 'Underground Affiliator'. Networking dan update strategi yang tidak dibagikan ke publik.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Lifetime Updates & Support</p>
                    <p className="text-sm text-gray-400">Akses update teknik dan tools AI terbaru secara GRATIS selamanya. Tanpa biaya tambahan tersembunyi.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-950/40 to-emerald-900/20 border border-green-800/40 rounded-2xl p-8 text-center">
              <h4 className="text-xl font-bold text-white mb-6">Biaya Investasi (Sekali Seumur Hidup)</h4>

              <div className="mb-6">
                <div className="flex justify-center items-center gap-3 mb-2">
                  <span className="text-gray-500 line-through text-2xl">Rp 249.000</span>
                </div>
                <div className="text-5xl font-bold text-green-400 mb-2">Rp 149.000</div>
                <p className="text-sm text-green-300 font-semibold">[ Harga Nett - Tanpa Biaya Admin ]</p>
              </div>

              <div className="border-t border-green-800/30 pt-6 mt-6">
                <p className="text-gray-300 mb-4">
                  <span className="font-semibold text-white">One-time Payment</span> Tidak ada biaya bulanan lagi!
                </p>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Akses lifetime + Free update selamanya. Harga akan kembali ke <span className="text-green-300 font-semibold">Rp 249.000</span> setelah kuota <span className="text-orange-300 font-semibold">Early Bird (Sisa 5 Slot)</span> terpenuhi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
