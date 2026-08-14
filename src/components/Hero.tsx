import { Sparkles, ArrowRight, ShieldCheck, Clock, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-slate-950">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-amber-400 text-xs font-semibold tracking-wide uppercase mb-6 shadow-inner">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Single-Origin & Small Batch</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
              Dark roasted <br />
              <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-orange-400 bg-clip-text text-transparent">
                perfection in every cup
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 mb-10 font-normal leading-relaxed">
              Welcome to Nocturne, where rare microlot beans meet masterful dark-roast profiles. Slow-roasted in small batches to awaken deep, smoky undertones and velvety chocolate finishes.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <a 
                href="#menu" 
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-base shadow-xl shadow-amber-500/20 hover:shadow-amber-500/40 transition-all transform hover:-translate-y-0.5"
              >
                Explore Our Roasts
                <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#about" 
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold text-base transition-all"
              >
                Our Story
              </a>
            </div>

            {/* Quick badges */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-900 text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">100% Organic</div>
                  <div className="text-[11px] text-slate-400">Fair-trade certified</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Fresh Daily</div>
                  <div className="text-[11px] text-slate-400">Roasted every morning</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Downtown HQ</div>
                  <div className="text-[11px] text-slate-400">452 Velvet Street</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Glassmorphism Card Frame */}
              <div className="relative rounded-3xl p-4 bg-slate-900/60 backdrop-blur-2xl border border-slate-800 shadow-2xl overflow-hidden group">
                
                {/* Image Mockup Simulation */}
                <div className="relative h-[420px] rounded-2xl overflow-hidden bg-gradient-to-b from-slate-800 to-slate-950 flex flex-col justify-end p-6 border border-slate-800">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-transparent opacity-80 pointer-events-none" />
                  
                  {/* Decorative coffee bean graphic / abstract element */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-amber-500/10 blur-2xl" />
                  
                  {/* Badge floating */}
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700 text-amber-400 text-xs font-bold tracking-wider uppercase">
                    Signature Blend
                  </div>

                  <div className="relative z-10">
                    <span className="text-amber-400 text-xs font-semibold tracking-widest uppercase">Limited Reserve</span>
                    <h3 className="text-2xl font-bold text-white mt-1 mb-2">Midnight Velvet Dark Roast</h3>
                    <p className="text-slate-300 text-xs leading-relaxed mb-4">
                      Notes of dark cocoa, roasted macadamia nuts, and a whisper of wild blackberry with zero acidity.
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                      <div>
                        <span className="text-xs text-slate-400">Bag (340g)</span>
                        <div className="text-lg font-bold text-white">$18.50</div>
                      </div>
                      <a 
                        href="#menu" 
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shadow-md shadow-amber-500/20"
                      >
                        Order Bean
                      </a>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
