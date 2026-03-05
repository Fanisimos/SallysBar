import { useState } from 'react';
import type { MenuItem } from '../../data/menu';
import type { Table, OrderItem } from '../../data/tables';

interface Props {
  menuItems: MenuItem[];
  allTables: Table[];
  preselectedTable?: string;
  onSubmit: (tableId: string, waiter: string, items: OrderItem[], total: number, notes?: string) => void;
  onCancel: () => void;
}

const waiters = ['Μαρία', 'Νίκος', 'Ελένη', 'Γιάννης'];

export default function OrderForm({ menuItems, allTables, preselectedTable, onSubmit, onCancel }: Props) {
  const [tableId, setTableId] = useState(preselectedTable || allTables[0]?.id || '');
  const [waiter, setWaiter] = useState(waiters[0]);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [activeCat, setActiveCat] = useState('all');
  const [notes, setNotes] = useState('');

  const categories = [...new Set(menuItems.map(i => i.category))];
  const filtered = activeCat === 'all' ? menuItems.filter(i => i.available) : menuItems.filter(i => i.category === activeCat && i.available);
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  function addToCart(item: MenuItem) {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1 }];
    });
  }

  function updateQty(id: number, delta: number) {
    setCart(prev => {
      const updated = prev.map(c => c.id === id ? { ...c, qty: c.qty + delta } : c);
      return updated.filter(c => c.qty > 0);
    });
  }

  function handleSubmit() {
    if (cart.length === 0) return;
    onSubmit(tableId, waiter, cart, total, notes.trim() || undefined);
  }

  return (
    <div className="mb-8 bg-bg-card border border-accent/20 rounded-card overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
        <h3 className="font-display text-lg">Νέα Παραγγελία</h3>
        <button onClick={onCancel} className="text-text-secondary text-2xl hover:text-text-primary leading-none">&times;</button>
      </div>

      <div className="p-6 flex flex-col gap-5">
        {/* Table + Waiter */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary mb-1.5">Τραπέζι</label>
            <select value={tableId} onChange={e => setTableId(e.target.value)} className="w-full px-3.5 py-2.5 rounded-card-sm border border-white/10 bg-white/[0.04] text-text-primary font-body text-sm focus:outline-none focus:border-accent">
              {allTables.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary mb-1.5">Σερβιτόρος</label>
            <select value={waiter} onChange={e => setWaiter(e.target.value)} className="w-full px-3.5 py-2.5 rounded-card-sm border border-white/10 bg-white/[0.04] text-text-primary font-body text-sm focus:outline-none focus:border-accent">
              {waiters.map(w => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary mb-1.5">Σημειώσεις / Ειδικά Αιτήματα</label>
          <input type="text" value={notes} onChange={e => setNotes(e.target.value)} placeholder="π.χ. χωρίς πάγο, αλλεργία σε ξηρούς καρπούς..." className="w-full px-3.5 py-2.5 rounded-card-sm border border-white/10 bg-white/[0.04] text-text-primary font-body text-sm focus:outline-none focus:border-accent" />
        </div>

        {/* Category filter */}
        <div className="flex gap-2 flex-wrap scroll-pills">
          <button onClick={() => setActiveCat('all')} className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${activeCat === 'all' ? 'bg-accent/15 border-accent text-accent' : 'bg-white/[0.04] border-white/[0.08] text-text-secondary hover:border-accent hover:text-accent'}`}>Όλα</button>
          {categories.map(c => (
            <button key={c} onClick={() => setActiveCat(c)} className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${activeCat === c ? 'bg-accent/15 border-accent text-accent' : 'bg-white/[0.04] border-white/[0.08] text-text-secondary hover:border-accent hover:text-accent'}`}>{c}</button>
          ))}
        </div>

        {/* Menu items grid */}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-2.5 max-h-60 overflow-y-auto pr-2">
          {filtered.map(item => (
            <div key={item.id} onClick={() => addToCart(item)} className="flex justify-between items-center px-3.5 py-2.5 rounded-card-sm bg-white/[0.03] border border-white/5 cursor-pointer hover:border-accent hover:bg-accent/5 transition-all">
              <span className="text-xs font-medium">{item.name}</span>
              <span className="text-xs text-accent font-semibold">€{item.price.toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* Cart */}
        <div className="bg-white/[0.02] rounded-card-sm p-4 border border-white/5">
          <h4 className="font-display text-sm mb-3">Καλάθι</h4>
          {cart.length === 0 ? (
            <div className="text-center py-6">
              <div className="text-3xl mb-2 opacity-30">🛒</div>
              <p className="text-text-secondary text-xs">Πατήστε σε ένα προϊόν για να το προσθέσετε</p>
            </div>
          ) : (
            <div className="flex flex-col gap-1.5 max-h-36 overflow-y-auto">
              {cart.map(c => (
                <div key={c.id} className="flex justify-between items-center py-1.5 text-sm border-b border-white/[0.03]">
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => updateQty(c.id, -1)} className="w-5 h-5 rounded-full border border-white/15 flex items-center justify-center text-xs hover:bg-accent hover:text-bg-dark hover:border-accent transition-all">-</button>
                      <span className="text-xs min-w-[16px] text-center">{c.qty}</span>
                      <button onClick={() => updateQty(c.id, 1)} className="w-5 h-5 rounded-full border border-white/15 flex items-center justify-center text-xs hover:bg-accent hover:text-bg-dark hover:border-accent transition-all">+</button>
                    </div>
                    <span>{c.name}</span>
                  </div>
                  <span className="text-accent font-medium">€{(c.price * c.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}
          <div className="text-right mt-3 pt-2.5 border-t border-white/[0.06] text-accent">
            Σύνολο: <strong>€{total.toFixed(2)}</strong>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 px-6 py-4 border-t border-white/[0.06]">
        <button onClick={handleSubmit} className="px-6 py-2.5 rounded-full bg-gradient-to-r from-accent to-accent-2 text-bg-dark text-sm font-medium hover:-translate-y-px hover:shadow-[0_4px_15px_rgba(212,165,116,0.3)] transition-all">Καταχώρηση</button>
        <button onClick={onCancel} className="px-6 py-2.5 rounded-full border border-white/15 text-text-primary text-sm font-medium hover:bg-white/5 hover:border-accent hover:text-accent transition-all">Ακύρωση</button>
      </div>
    </div>
  );
}
