import { useState, useEffect } from 'react';
import type { Table, Order } from '../../data/tables';

interface Props {
  table: Table | null;
  order: Order | undefined;
  onSave: (id: string, updates: Partial<Table>) => void;
  onNewOrder: (tableId: string) => void;
  onClose: () => void;
}

export default function TableModal({ table, order, onSave, onNewOrder, onClose }: Props) {
  const [status, setStatus] = useState<Table['status']>('available');
  const [guests, setGuests] = useState(0);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (table) {
      setStatus(table.status);
      setGuests(table.guests);
      setNotes(table.notes);
    }
  }, [table]);

  if (!table) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-6" onClick={onClose}>
      <div className="bg-bg-card border border-white/[0.08] rounded-card w-full max-w-md max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
          <h3 className="font-display text-lg">{table.name}</h3>
          <button onClick={onClose} className="text-text-secondary text-2xl hover:text-text-primary leading-none">&times;</button>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-4">
          <div>
            <label className="block text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary mb-1.5">Κατάσταση</label>
            <select value={status} onChange={e => setStatus(e.target.value as Table['status'])} className="w-full px-3.5 py-2.5 rounded-card-sm border border-white/10 bg-white/[0.04] text-text-primary font-body text-sm focus:outline-none focus:border-accent">
              <option value="available">Ελεύθερο</option>
              <option value="occupied">Κατειλημμένο</option>
              <option value="reserved">Κρατημένο</option>
            </select>
          </div>
          <div>
            <label className="block text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary mb-1.5">Αριθμός ατόμων</label>
            <input type="number" min={0} max={12} value={guests} onChange={e => setGuests(parseInt(e.target.value) || 0)} className="w-full px-3.5 py-2.5 rounded-card-sm border border-white/10 bg-white/[0.04] text-text-primary font-body text-sm focus:outline-none focus:border-accent" />
          </div>
          <div>
            <label className="block text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary mb-1.5">Σημειώσεις</label>
            <input type="text" value={notes} onChange={e => setNotes(e.target.value)} placeholder="π.χ. Γενέθλια, VIP..." className="w-full px-3.5 py-2.5 rounded-card-sm border border-white/10 bg-white/[0.04] text-text-primary font-body text-sm focus:outline-none focus:border-accent" />
          </div>

          {order && (
            <div>
              <label className="block text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary mb-1.5">Τρέχουσα παραγγελία</label>
              <div className="flex flex-col gap-1.5 max-h-36 overflow-y-auto">
                {order.items.map(i => (
                  <div key={i.id} className="flex justify-between text-sm py-1.5 border-b border-white/[0.03]">
                    <span>{i.qty}x {i.name}</span>
                    <span>€{(i.price * i.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="text-right mt-2 text-sm text-accent">Σύνολο: <strong>€{order.total.toFixed(2)}</strong></div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3 px-6 py-4 border-t border-white/[0.06]">
          <button onClick={() => { onSave(table.id, { status, guests, notes }); onClose(); }} className="px-5 py-2 rounded-full bg-gradient-to-r from-accent to-accent-2 text-bg-dark text-xs font-medium hover:-translate-y-px hover:shadow-[0_4px_15px_rgba(212,165,116,0.3)] transition-all">Αποθήκευση</button>
          <button onClick={() => { onClose(); onNewOrder(table.id); }} className="px-5 py-2 rounded-full border border-white/15 text-text-primary text-xs font-medium hover:bg-white/5 hover:border-accent hover:text-accent transition-all">Νέα Παραγγελία</button>
        </div>
      </div>
    </div>
  );
}
