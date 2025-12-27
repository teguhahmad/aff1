import { Sparkles, Zap, Brain, Rocket } from 'lucide-react';

export default function Solution() {
  return (
    <section className="relative py-24 px-6">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]">
        <div className="absolute inset-0 bg-blue-600/20 rounded-full blur-[100px]"></div>
        <div className="absolute inset-0 bg-purple-600/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">The Solution</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">The Solution:</span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Underground AI Affiliate
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Bukan sekadar tutorial. Ini adalah sistem rahasia yang dirancang untuk membuat Anda 10x lebih produktif tanpa effort tambahan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="group bg-gradient-to-br from-blue-950/40 to-blue-900/20 border border-blue-800/40 rounded-2xl p-8 backdrop-blur-sm hover:border-blue-600/60 transition-all">
            <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-7 h-7 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-blue-300">10x Faster Production</h3>
            <p className="text-gray-400 leading-relaxed">
              Ciptakan konten review premium dalam hitungan menit. Produksi massal tanpa perlu shooting, tanpa perlu pusing mikir konsep dari nol.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-purple-950/40 to-purple-900/20 border border-purple-800/40 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-600/60 transition-all">
            <div className="w-14 h-14 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Brain className="w-7 h-7 text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-purple-300">Grok Secret Hack</h3>
            <p className="text-gray-400 leading-relaxed">
              Manfaatkan celah teknologi AI terbaru untuk generate video 100% Unlimited. Tanpa API Key, tanpa biaya langganan bulanan selamanya.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-cyan-950/40 to-cyan-900/20 border border-cyan-800/40 rounded-2xl p-8 backdrop-blur-sm hover:border-cyan-600/60 transition-all">
            <div className="w-14 h-14 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Sparkles className="w-7 h-7 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-cyan-300">Anonymous Authority</h3>
            <p className="text-gray-400 leading-relaxed">
              Bangun aset affiliate yang menghasilkan tanpa perlu tampil wajah. Gunakan Personal Branding AI yang terlihat mahal dan profesional untuk membangun trust instan.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-indigo-950/40 to-indigo-900/20 border border-indigo-800/40 rounded-2xl p-8 backdrop-blur-sm hover:border-indigo-600/60 transition-all">
            <div className="w-14 h-14 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Rocket className="w-7 h-7 text-indigo-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-indigo-300">Zero-Cost Scaling</h3>
            <p className="text-gray-400 leading-relaxed">
              Naikkan penghasilan tanpa menambah biaya. Sistem yang bisa jalan 24/7 tanpa tergantung pada sampel fisik atau tenaga fisik Anda.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-950/60 to-purple-950/60 border border-blue-800/60 rounded-3xl p-12 text-center backdrop-blur-sm">
          <h3 className="text-3xl font-bold mb-4">
            Hemat Jutaan Rupiah Budget Sampel
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Tidak perlu lagi beli ratusan sampel produk. Cukup gunakan AI untuk generate visual yang terlihat real dan profesional.
            ROI Anda akan meningkat drastis.
          </p>
          <div className="flex justify-center gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-red-400 line-through mb-2">Rp 5jt+</div>
              <div className="text-sm text-gray-400">Modal Sampel/Bulan</div>
            </div>
            <div className="flex items-center">
              <div className="text-4xl text-blue-400">→</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">Rp 0</div>
              <div className="text-sm text-gray-400">Dengan Affily</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
