import { TrendingUp, Clock, DollarSign, AlertCircle } from 'lucide-react';

export default function Problem() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-red-400">Realita Pahit</span> TikTok Affiliate 2025
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Industri tumbuh <span className="text-blue-400 font-semibold">389%</span>, ribuan orang join tiap hari. Main 'bersih' dengan cara biasa hanya akan membuat Anda tenggelam dalam kompetisi.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-red-950/50 to-orange-950/40 border border-red-800/50 rounded-2xl p-8 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3 text-red-300">Kompetisi Makin Brutal</h3>
                <p className="text-gray-400 leading-relaxed">
                  <span className="text-red-400 font-semibold">15,000+</span> orang join tiap hari.
                  Posting 1-2 video sehari sudah basi. Anda butuh kuantitas masif untuk menembus algoritma.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-950/50 to-red-950/40 border border-orange-800/50 rounded-2xl p-8 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3 text-orange-300">Drama Sampel & Waktu</h3>
                <p className="text-gray-400 leading-relaxed">
                  Menunggu sampel berhari-hari hanya untuk ditolak seller atau hasil video yang zonk? Itu cara lama yang membuang waktu.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-950/50 to-orange-950/40 border border-yellow-800/50 rounded-2xl p-8 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3 text-yellow-300">Modal Terkuras Habis</h3>
                <p className="text-gray-400 leading-relaxed">
                  Jutaan rupiah habis untuk sampel dan biaya langganan aplikasi AI yang menagih tiap bulan. Margin profit Anda habis di biaya operasional.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-950/50 to-yellow-950/40 border border-red-800/50 rounded-2xl p-8 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3 text-red-300">Stuck & Burnout</h3>
                <p className="text-gray-400 leading-relaxed">
                  Kerja rodi setiap hari tapi penghasilan stagnan. Anda tidak bisa scale up karena tenaga dan waktu Anda terbatas.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center bg-gradient-to-r from-red-950/40 to-orange-950/40 border border-red-800/40 rounded-2xl p-8 backdrop-blur-sm">
          <p className="text-2xl font-bold text-red-300">
            "Cara lama tidak akan membawa Anda ke level berikutnya. Anda butuh 'pintu belakang' yang lebih cerdas dan efisien."
          </p>
        </div>
      </div>
    </section>
  );
}
