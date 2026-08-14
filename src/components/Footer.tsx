import { Coffee, Instagram, Twitter, Facebook, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-slate-900">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-md">
                <Coffee className="w-4 h-4 text-slate-950 stroke-[2.5]" />
              </div>
              <span className="font-bold text-lg tracking-wider text-white uppercase">Nocturne</span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Artisanal dark roast coffee and rare microlot single origins roasted weekly in small batches in the heart of the arts district.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-500/50 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-500/50 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-500/50 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#menu" className="hover:text-amber-400 transition-colors">Menu & Roasts</a></li>
              <li><a href="#about" className="hover:text-amber-400 transition-colors">Our Philosophy</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Reserve a Table</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Wholesale Inquiry</a></li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Join the Roast Club</h4>
            <p className="text-xs text-slate-400">
              Subscribe to receive updates on limited microlot bean drops and brewing masterclasses.
            </p>
            <form onSubmit={e => e.preventDefault()} className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 flex-1"
              />
              <button 
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            &copy; {new Date().getFullYear()} Nocturne Roastery LLC. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            Crafted with <Heart className="w-3 h-3 text-amber-500 fill-amber-500" /> for dark roast lovers
          </div>
        </div>
      </div>
    </footer>
  );
}
