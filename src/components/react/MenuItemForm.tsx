import { useState, useEffect } from 'react';
import type { MenuItem } from '../../data/menu';

interface Props {
  item: MenuItem | null;
  categories: string[];
  onSave: (data: Omit<MenuItem, 'id'>) => void;
  onCancel: () => void;
}

export default function MenuItemForm({ item, categories, onSave, onCancel }: Props) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(categories[0] || '');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState('');
  const [available, setAvailable] = useState(true);
  const [newCat, setNewCat] = useState('');
  const [showNewCat, setShowNewCat] = useState(false);

  useEffect(() => {
    if (item) {
      setName(item.name);
      setCategory(item.category);
      setDesc(item.desc);
      setPrice(String(item.price));
      setAvailable(item.available);
    }
  }, [item]);

  function handleSubmit() {
    const finalCat = showNewCat ? newCat.trim() : category;
    if (!name.trim() || !finalCat || !price) {
      alert('Συμπλήρωσε όλα τα υποχρεωτικά πεδία.');
      return;
    }
    onSave({ name: name.trim(), category: finalCat, desc: desc.trim(), price: parseFloat(price), available });
  }

  return (
    <div className="mb-8 bg-bg-card border border-accent/20 rounded-card overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
        <h3 className="font-display text-lg">{item ? 'Επεξεργασία' : 'Νέο Προϊόν'}</h3>
        <button onClick={onCancel} className="text-text-secondary text-2xl hover:text-text-primary leading-none">&times;</button>
      </div>

      <div className="p-6 flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary mb-1.5">Όνομα</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="π.χ. Mojito" className="w-full px-3.5 py-2.5 rounded-card-sm border border-white/10 bg-white/[0.04] text-text-primary font-body text-sm focus:outline-none focus:border-accent" />
          </div>
          <div>
            <label className="block text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary mb-1.5">Κατηγορία</label>
            {showNewCat ? (
              <input type="text" value={newCat} onChange={e => setNewCat(e.target.value)} placeholder="Νέα κατηγορία..." className="w-full px-3.5 py-2.5 rounded-card-sm border border-white/10 bg-white/[0.04] text-text-primary font-body text-sm focus:outline-none focus:border-accent" />
            ) : (
              <select value={category} onChange={e => { if (e.target.value === '__new__') { setShowNewCat(true); } else { setCategory(e.target.value); } }} className="w-full px-3.5 py-2.5 rounded-card-sm border border-white/10 bg-white/[0.04] text-text-primary font-body text-sm focus:outline-none focus:border-accent">
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                <option value="__new__">+ Νέα κατηγορία...</option>
              </select>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary mb-1.5">Περιγραφή</label>
            <input type="text" value={desc} onChange={e => setDesc(e.target.value)} placeholder="π.χ. Ρούμι, λάιμ, μέντα..." className="w-full px-3.5 py-2.5 rounded-card-sm border border-white/10 bg-white/[0.04] text-text-primary font-body text-sm focus:outline-none focus:border-accent" />
          </div>
          <div>
            <label className="block text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary mb-1.5">Τιμή (€)</label>
            <input type="number" min={0} step={0.5} value={price} onChange={e => setPrice(e.target.value)} placeholder="8" className="w-full px-3.5 py-2.5 rounded-card-sm border border-white/10 bg-white/[0.04] text-text-primary font-body text-sm focus:outline-none focus:border-accent" />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input type="checkbox" checked={available} onChange={e => setAvailable(e.target.checked)} className="accent-accent" />
          Διαθέσιμο
        </label>
      </div>

      <div className="flex gap-3 px-6 py-4 border-t border-white/[0.06]">
        <button onClick={handleSubmit} className="px-6 py-2.5 rounded-full bg-gradient-to-r from-accent to-accent-2 text-bg-dark text-sm font-medium hover:-translate-y-px transition-all">Αποθήκευση</button>
        <button onClick={onCancel} className="px-6 py-2.5 rounded-full border border-white/15 text-text-primary text-sm font-medium hover:bg-white/5 hover:border-accent hover:text-accent transition-all">Ακύρωση</button>
      </div>
    </div>
  );
}
