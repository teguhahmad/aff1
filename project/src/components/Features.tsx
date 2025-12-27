import { User, Palette, Shirt, Baby, Camera, ShoppingBag, FileText, Mic, Wand2 } from 'lucide-react';

const tools = {
  phase1: [
    {
      icon: User,
      name: 'Avatar Generator Pro',
      description: 'Ciptakan model digital yang merepresentasikan brand Anda. Tidak perlu sewa model asli lagi.',
      color: 'blue'
    },
    {
      icon: Palette,
      name: 'Aesthetic Canvas Pro',
      description: 'Siapkan studio virtual Anda. Buat background estetik yang sesuai dengan mood produk yang ingin dijual.',
      color: 'purple'
    },
    {
      icon: Shirt,
      name: 'Fashion Pro',
      description: 'Teknologi inti Affily. Pasangkan produk fashion Anda ke model secara instan dengan hasil yang sangat rapi.',
      color: 'cyan'
    },
    {
      icon: Baby,
      name: 'Fashion Pro - Kids',
      description: 'Versi khusus untuk niche anak-anak. Pastikan koleksi fashion si kecil terlihat menggemaskan dan profesional.',
      color: 'pink'
    },
    {
      icon: Camera,
      name: 'POV Content Pro',
      description: 'Bangun kedekatan dengan penonton melalui sudut pandang orang pertama. Sangat ampuh untuk meningkatkan trust!',
      color: 'indigo'
    }
  ],
  phase2: [
    {
      icon: ShoppingBag,
      name: 'Shoes Image Studio',
      description: 'Khusus untuk niche alas kaki. Buat beauty shot sepatu atau sandal yang bikin orang ingin langsung checkout.',
      color: 'blue'
    },
    {
      icon: FileText,
      name: 'Script Writer Pro',
      description: 'Bingung mau ngomong apa? Biar AI kami yang meracik script video affiliate yang persuasif dan memancing interaksi.',
      color: 'purple'
    },
    {
      icon: Mic,
      name: 'Voice Over Pro',
      description: 'Ubah script menjadi suara manusia yang natural tanpa harus rekaman sendiri. Siap untuk diunggah ke TikTok!',
      color: 'cyan'
    }
  ],
  phase3: [
    {
      icon: Wand2,
      name: 'Magic Animation',
      description: 'Hidupkan semua foto hasil tools sebelumnya menjadi video pendek yang menarik perhatian di FYP.',
      color: 'purple'
    }
  ]
};

const colorClasses: Record<string, { bg: string; icon: string; border: string; hover: string }> = {
  blue: { bg: 'from-blue-950/40 to-blue-900/20', icon: 'bg-blue-500/20 text-blue-400', border: 'border-blue-800/40', hover: 'hover:border-blue-600/60' },
  purple: { bg: 'from-purple-950/40 to-purple-900/20', icon: 'bg-purple-500/20 text-purple-400', border: 'border-purple-800/40', hover: 'hover:border-purple-600/60' },
  cyan: { bg: 'from-cyan-950/40 to-cyan-900/20', icon: 'bg-cyan-500/20 text-cyan-400', border: 'border-cyan-800/40', hover: 'hover:border-cyan-600/60' },
  pink: { bg: 'from-pink-950/40 to-pink-900/20', icon: 'bg-pink-500/20 text-pink-400', border: 'border-pink-800/40', hover: 'hover:border-pink-600/60' },
  indigo: { bg: 'from-indigo-950/40 to-indigo-900/20', icon: 'bg-indigo-500/20 text-indigo-400', border: 'border-indigo-800/40', hover: 'hover:border-indigo-600/60' }
};

export default function Features() {
  return (
    <section className="relative py-24 px-6 bg-gradient-to-b from-black via-gray-950 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              9 Tools Eksklusif
            </span>
            <br />
            <span className="text-white">dalam Satu Sistem Terpadu</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Setiap tools dirancang untuk saling melengkapi. Workflow yang sempurna dari ide hingga viral di FYP.
          </p>
        </div>

        <div className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center font-bold">1</div>
            <div>
              <h3 className="text-2xl font-bold text-blue-300">Tahap 1: The Visual Creator</h3>
              <p className="text-gray-400">Inti Produksi Foto - Ciptakan aset visual yang terlihat mahal tanpa modal besar</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.phase1.map((tool, index) => {
              const Icon = tool.icon;
              const colors = colorClasses[tool.color];
              return (
                <div key={index} className={`group bg-gradient-to-br ${colors.bg} border ${colors.border} rounded-2xl p-6 backdrop-blur-sm ${colors.hover} transition-all`}>
                  <div className={`w-12 h-12 ${colors.icon} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold mb-2 text-white">{tool.name}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{tool.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center font-bold">2</div>
            <div>
              <h3 className="text-2xl font-bold text-purple-300">Tahap 2: The Conversion Booster</h3>
              <p className="text-gray-400">Bonus Tools - Lengkapi konten visual dengan elemen pendukung yang persuasif</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.phase2.map((tool, index) => {
              const Icon = tool.icon;
              const colors = colorClasses[tool.color];
              return (
                <div key={index} className={`group bg-gradient-to-br ${colors.bg} border ${colors.border} rounded-2xl p-6 backdrop-blur-sm ${colors.hover} transition-all`}>
                  <div className={`w-12 h-12 ${colors.icon} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold mb-2 text-white">{tool.name}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{tool.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center justify-center font-bold">3</div>
            <div>
              <h3 className="text-2xl font-bold text-cyan-300">Tahap 3: Magic Animation</h3>
              <p className="text-gray-400">Final Touch - Ubah aset gambar statis menjadi video yang hidup dan dinamis</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.phase3.map((tool, index) => {
              const Icon = tool.icon;
              const colors = colorClasses[tool.color];
              return (
                <div key={index} className={`group bg-gradient-to-br ${colors.bg} border ${colors.border} rounded-2xl p-6 backdrop-blur-sm ${colors.hover} transition-all`}>
                  <div className={`w-12 h-12 ${colors.icon} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold mb-2 text-white">{tool.name}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{tool.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
