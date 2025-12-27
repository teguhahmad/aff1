import { Sparkles } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-blue-950/30 to-black"></div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]">
        <div className="absolute inset-0 bg-blue-600/30 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute inset-0 bg-purple-600/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-8 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span className="text-sm text-blue-300">Limited Time Offer</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          <span className="text-white">Berhenti Jadi Penonton,</span>
          <br />
          <span className="text-white">Mulailah Mendominasi Affiliate</span>
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">Secara 'Underground'</span>
        </h2>

        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Tinggalkan cara lama yang melelahkan. Gunakan sistem cerdas untuk scale bisnis affiliate Anda di tengah kompetisi yang brutal. Berhenti kerja rodi, mulai kerja cerdas.
        </p>

        <div className="flex flex-wrap justify-center gap-8 text-base text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>One-time Payment (Tanpa Biaya Langganan)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Akses Lifetime (Satu Kali Bayar Selamanya)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Secret Strategy Update (Update Teknik Terbaru Gratis)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Priority Support (Pendampingan Member VIP)</span>
          </div>
        </div>

      </div>

      <footer className="relative mt-20 text-center text-gray-600 text-sm">
        <p>&copy; 2025 Affily. All rights reserved.</p>
      </footer>
    </section>
  );
}
