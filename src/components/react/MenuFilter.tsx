import { useState } from 'react';
import type { MenuItem } from '../../data/menu';

interface Props {
  items: MenuItem[];
  categories: { number: string; name: string }[];
}

export default function MenuFilter({ items, categories }: Props) {
  const [activeCat, setActiveCat] = useState('all');
  const [search, setSearch] = useState('');

  let filtered = items;
  if (activeCat !== 'all') filtered = filtered.filter(i => i.category === activeCat);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(i => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q));
  }

  const grouped = categories
    .filter(cat => activeCat === 'all' || cat.name === activeCat)
    .map(cat => ({
      ...cat,
      items: filtered.filter(i => i.category === cat.name),
    }))
    .filter(g => g.items.length > 0);

  return (
    <div>
      {/* Search & Filter */}
      <div className="sticky top-[60px] z-30 bg-bg-dark/95 backdrop-blur-xl py-4 mb-8 border-b border-white/5">
        <div className="max-w-container mx-auto px-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Αναζήτηση στο μενού..."
              className="flex-1 px-5 py-3 rounded-full border border-white/10 bg-white/[0.04] text-text-primary font-body text-sm focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <div className="flex gap-2 mt-3 flex-wrap scroll-pills">
            <button
              onClick={() => setActiveCat('all')}
              className={`px-5 py-2 rounded-full text-xs font-medium border transition-all ${
                activeCat === 'all'
                  ? 'bg-accent/15 border-accent text-accent'
                  : 'bg-white/[0.04] border-white/[0.08] text-text-secondary hover:border-accent hover:text-accent'
              }`}
            >
              Όλα
            </button>
            {categories.map(cat => (
              <button
                key={cat.name}
                onClick={() => setActiveCat(cat.name)}
                className={`px-5 py-2 rounded-full text-xs font-medium border transition-all ${
                  activeCat === cat.name
                    ? 'bg-accent/15 border-accent text-accent'
                    : 'bg-white/[0.04] border-white/[0.08] text-text-secondary hover:border-accent hover:text-accent'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {grouped.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4 opacity-30">🔍</div>
          <p className="text-text-secondary text-lg mb-2">Δεν βρέθηκαν αποτελέσματα</p>
          <p className="text-text-secondary text-sm">Δοκίμασε διαφορετική αναζήτηση</p>
        </div>
      ) : (
        <div className="flex flex-col gap-16">
          {grouped.map(group => (
            <div key={group.name}>
              <div className="flex items-baseline gap-4 mb-8">
                <span className="font-display text-5xl font-bold text-white/[0.05]">{group.number}</span>
                <h2 className="font-display text-2xl font-bold">{group.name}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.items.map(item => (
                  <div
                    key={item.id}
                    className="group flex justify-between items-start gap-4 p-5 rounded-card bg-bg-card border border-white/5 hover:border-accent/20 hover:bg-bg-card-hover transition-all cursor-default"
                  >
                    <div className="flex-1">
                      <h3 className="font-display text-base font-bold mb-1 group-hover:text-accent transition-colors">{item.name}</h3>
                      <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                    </div>
                    <span className="text-accent font-display text-lg font-bold whitespace-nowrap">€{item.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
