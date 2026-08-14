import { useState } from 'react';
import { Coffee, Flame, Sparkles } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  category: 'espresso' | 'filter' | 'signature' | 'beans';
  description: string;
  price: string;
  badge?: string;
  origin?: string;
  roastLevel?: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Midnight Velvet Espresso',
    category: 'espresso',
    description: 'Our flagship double shot pulled with extreme precision. Dense crema and heavy body.',
    price: '$4.25',
    badge: 'Bestseller',
    origin: 'Ethiopia & Sumatra',
    roastLevel: 'Dark'
  },
  {
    id: '2',
    name: 'Obsidian Cortado',
    category: 'espresso',
    description: 'Equal parts dark espresso and velvety textured microfoam in a classic glass.',
    price: '$4.80',
    origin: 'Guatemala',
    roastLevel: 'Dark-Medium'
  },
  {
    id: '3',
    name: 'Vapor Pour-Over (Geisha)',
    category: 'filter',
    description: 'Hand-poured single origin featuring sparkling floral notes and bergamot finish.',
    price: '$7.50',
    badge: 'Rare Microlot',
    origin: 'Panama Boquete',
    roastLevel: 'Light-Medium'
  },
  {
    id: '4',
    name: 'Cold Brew Nitro Cascade',
    category: 'filter',
    description: 'Steeped for 24 hours and infused with nitrogen for a silky, Guinness-like stout cascade.',
    price: '$5.50',
    badge: 'Refreshing',
    origin: 'Colombia Huila',
    roastLevel: 'Medium-Dark'
  },
  {
    id: '5',
    name: 'Smoked Vanilla Cardamom Latte',
    category: 'signature',
    description: 'House-infused organic Madagascar vanilla bean syrup, fresh cardamom pod extract, and oat milk.',
    price: '$6.75',
    badge: 'Chef Choice',
    origin: 'House Signature'
  },
  {
    id: '6',
    name: 'Truffle Mocha Noir',
    category: 'signature',
    description: '72% single-origin Venezuelan dark chocolate melted directly into double espresso and steamed milk.',
    price: '$7.00',
    origin: 'Venezuela Cacao'
  },
  {
    id: '7',
    name: 'Sumatra Kerinci Dark Whole Bean (340g)',
    category: 'beans',
    description: 'Earthy, low acidity, notes of cedar, damp forest floor and baker\'s chocolate.',
    price: '$19.00',
    badge: 'Freshly Roasted',
    origin: 'Kerinci, Sumatra'
  },
  {
    id: '8',
    name: 'Ethiopia Yirgacheffe Natural Bean (340g)',
    category: 'beans',
    description: 'Wild blueberry jam aromatics with a winey body and sparkling citrus finish.',
    price: '$21.50',
    origin: 'Yirgacheffe, Ethiopia'
  }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'espresso' | 'filter' | 'signature' | 'beans'>('all');

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-28 bg-slate-900/50 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-amber-400 text-xs font-semibold tracking-wide uppercase mb-4">
            <Flame className="w-3.5 h-3.5" />
            <span>Curated Menu & Whole Beans</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Crafted for the true <span className="text-amber-400">coffee connoisseur</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            From meticulously pulled espresso shots to take-home whole bean bags roasted in small batches weekly.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-16">
          {[
            { id: 'all', label: 'All Offerings' },
            { id: 'espresso', label: 'Espresso Bar' },
            { id: 'filter', label: 'Pour-Over & Cold' },
            { id: 'signature', label: 'Signatures' },
            { id: 'beans', label: 'Whole Bean Bags' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeCategory === tab.id
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 scale-105'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
          {filteredItems.map(item => (
            <div 
              key={item.id}
              className="group relative rounded-3xl p-6 sm:p-8 bg-slate-900/80 hover:bg-slate-900 border border-slate-800/80 hover:border-amber-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    {item.origin && (
                      <span className="text-[11px] font-semibold text-amber-400/90 tracking-wider uppercase block mb-1">
                        {item.origin} {item.roastLevel ? `• ${item.roastLevel} Roast` : ''}
                      </span>
                    )}
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      {item.name}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xl font-extrabold text-amber-400">{item.price}</span>
                  </div>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800/80">
                <div className="flex items-center gap-2">
                  {item.badge ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium">
                      <Sparkles className="w-3 h-3" />
                      {item.badge}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">
                      <Coffee className="w-3 h-3 text-amber-400" />
                      Artisanal Brew
                    </span>
                  )}
                </div>
                
                <a 
                  href="#contact"
                  className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors"
                >
                  Order Now &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
