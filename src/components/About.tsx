import { Flame, ShieldCheck, Heart, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-28 bg-slate-950 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image / Graphic Grid */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden h-64 bg-slate-900 border border-slate-800 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent z-10" />
                  <div className="absolute inset-0 flex items-center justify-center p-6 text-center z-20">
                    <div>
                      <Flame className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                      <div className="text-white font-bold text-base">Probat Roasters</div>
                      <div className="text-slate-400 text-xs">Vintage cast iron mastery</div>
                    </div>
                  </div>
                </div>
                <div className="rounded-3xl overflow-hidden h-48 bg-amber-500/10 border border-amber-500/20 p-6 flex flex-col justify-between">
                  <Award className="w-8 h-8 text-amber-400" />
                  <div>
                    <div className="text-2xl font-black text-white">12+ Years</div>
                    <div className="text-xs text-amber-400/90 font-medium">Master Roasting Experience</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-3xl overflow-hidden h-48 bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between">
                  <ShieldCheck className="w-8 h-8 text-amber-400" />
                  <div>
                    <div className="text-2xl font-black text-white">Direct Trade</div>
                    <div className="text-xs text-slate-400">Ethical farmer partnerships</div>
                  </div>
                </div>
                <div className="rounded-3xl overflow-hidden h-64 bg-slate-900 border border-slate-800 relative p-6 flex flex-col justify-end">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent" />
                  <div className="relative z-10">
                    <Heart className="w-6 h-6 text-amber-400 mb-2" />
                    <div className="text-white font-bold text-sm">Handcrafted with Passion</div>
                    <div className="text-slate-400 text-xs mt-1">Every batch cupped and scored by our Q-grader.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-amber-400 text-xs font-semibold tracking-wide uppercase mb-6">
              <span>Our Craft & Philosophy</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              We believe great coffee is an art of <span className="text-amber-400">patience and heat</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
              Founded in 2012 in the heart of the downtown arts district, Nocturne was born out of an obsessive dedication to dark roast profiles that do not sacrifice nuance. While light roasts have dominated specialty coffee, we perfected the delicate art of caramelizing bean sugars without baking away origin character.
            </p>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
              We partner exclusively with shade-grown, high-altitude farms across Sumatra, Ethiopia, and Central America, paying wages that average 40% above Fair Trade minimums. Every roast curve is individually tailored to the moisture and density of the harvest.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-900">
              <div>
                <div className="text-3xl font-black text-white mb-1">1,400+</div>
                <div className="text-sm text-slate-400">Batches roasted annually</div>
              </div>
              <div>
                <div className="text-3xl font-black text-white mb-1">18 Farms</div>
                <div className="text-sm text-slate-400">Exclusive direct-trade growers</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
