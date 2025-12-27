import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-blue-950/20 to-black"></div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
        <div className="absolute inset-0 bg-blue-600/30 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute inset-0 bg-purple-600/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute inset-0 bg-cyan-500/10 rounded-full blur-[140px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="mb-8">
          <img
            src="https://bglquvxsyilcuowohtes.supabase.co/storage/v1/object/public/affily/Logo-affily-white.png"
            alt="Affily"
            className="h-12 mx-auto mb-8"
          />
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-8 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span className="text-sm text-blue-300">Underground AI Affiliate</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Affiliate Tanpa Produk &
          </span>
          <br />
          <span className="text-2xl md:text-4xl text-white">
            100% Bebas Biaya Langganan AI Selamanya
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Jangan terjebak biaya bulanan atau drama sampel produk. Kami bongkar <span className="text-blue-400 font-semibold">'Grok Secret Hack'</span> untuk produksi konten <span className="text-blue-400 font-semibold">100% Unlimited</span> tanpa modal aplikasi tambahan. Ini adalah cara rahasia yang tidak banyak diketahui bahkan oleh master affiliate sekalipun.
        </p>

        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mb-12">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">Unlimited</div>
            <div className="text-sm text-gray-400">100% Unlimited Usage</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">Zero Sample</div>
            <div className="text-sm text-gray-400">Tanpa Beli Sampel</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">Lifetime</div>
            <div className="text-sm text-gray-400">Sekali Bayar Selamanya</div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3">
          <span className="text-gray-400 text-sm">Powered by</span>
          <img
            src="https://bglquvxsyilcuowohtes.supabase.co/storage/v1/object/public/affily/Gemini-&-Grok.png"
            alt="Powered by Gemini & Grok"
            className="h-12"
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
}
