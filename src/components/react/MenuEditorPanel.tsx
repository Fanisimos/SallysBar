import { useState } from 'react';
import type { MenuItem } from '../../data/menu';
import MenuItemForm from './MenuItemForm';
import ConfirmDialog from './ConfirmDialog';
import { showToast } from './Toast';

interface Props {
  menuItems: MenuItem[];
  categories: string[];
  onAdd: (item: Omit<MenuItem, 'id'>) => void;
  onUpdate: (id: number, updates: Partial<MenuItem>) => void;
  onDelete: (id: number) => void;
}

export default function MenuEditorPanel({ menuItems, categories, onAdd, onUpdate, onDelete }: Props) {
  const [editingItem, setEditingItem] = useState<MenuItem | null | 'new'>(null);
  const [filterCat, setFilterCat] = useState('all');
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<MenuItem | null>(null);

  let filtered = menuItems;
  if (filterCat !== 'all') filtered = filtered.filter(i => i.category === filterCat);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(i => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q));
  }

  function handleSave(data: Omit<MenuItem, 'id'>) {
    if (editingItem === 'new') {
      onAdd(data);
      showToast(`"${data.name}" προστέθηκε στο μενού`, 'success');
    } else if (editingItem) {
      onUpdate(editingItem.id, data);
      showToast(`"${data.name}" ενημερώθηκε`, 'info');
    }
    setEditingItem(null);
  }

  function confirmDelete() {
    if (deleteTarget) {
      onDelete(deleteTarget.id);
      showToast(`"${deleteTarget.name}" διαγράφηκε`, 'error');
      setDeleteTarget(null);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h2 className="font-display text-2xl font-bold">Επεξεργασία Μενού</h2>
        <div className="flex items-center gap-3">
          <span className="text-xs text-text-secondary">{menuItems.length} προϊόντα</span>
          <button onClick={() => setEditingItem('new')} className="px-5 py-2 rounded-full bg-gradient-to-r from-accent to-accent-2 text-bg-dark text-xs font-medium hover:-translate-y-px transition-all">+ Νέο Προϊόν</button>
        </div>
      </div>

      {editingItem && (
        <MenuItemForm
          item={editingItem === 'new' ? null : editingItem}
          categories={categories}
          onSave={handleSave}
          onCancel={() => setEditingItem(null)}
        />
      )}

      {/* Filters */}
      <div className="flex gap-4 mb-5 flex-wrap">
        <select value={filterCat} onChange={e => setFilterCat(e.target.value)} className="px-4 py-2.5 rounded-full border border-white/10 bg-bg-card text-text-primary font-body text-sm cursor-pointer focus:outline-none focus:border-accent">
          <option value="all">Όλες οι κατηγορίες</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Αναζήτηση..." className="flex-1 min-w-[200px] px-4 py-2.5 rounded-full border border-white/10 bg-white/[0.04] text-text-primary font-body text-sm focus:outline-none focus:border-accent" />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-card border border-white/[0.06]">
        <table className="w-full border-collapse">
          <thead className="bg-white/[0.03]">
            <tr>
              <th className="px-4 py-3.5 text-left text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary border-b border-white/[0.06]">Όνομα</th>
              <th className="px-4 py-3.5 text-left text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary border-b border-white/[0.06]">Κατηγορία</th>
              <th className="px-4 py-3.5 text-left text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary border-b border-white/[0.06] hidden md:table-cell">Περιγραφή</th>
              <th className="px-4 py-3.5 text-left text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary border-b border-white/[0.06]">Τιμή</th>
              <th className="px-4 py-3.5 text-left text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary border-b border-white/[0.06]">Διαθ.</th>
              <th className="px-4 py-3.5 text-left text-[0.7rem] font-semibold uppercase tracking-wider text-text-secondary border-b border-white/[0.06]">Ενέργειες</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-12">
                  <div className="text-3xl mb-2 opacity-30">🔍</div>
                  <p className="text-text-secondary text-sm">Δεν βρέθηκαν προϊόντα</p>
                </td>
              </tr>
            ) : filtered.map(item => (
              <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-4 py-3.5 text-sm font-semibold border-b border-white/[0.03]">{item.name}</td>
                <td className="px-4 py-3.5 border-b border-white/[0.03]">
                  <span className="inline-block px-3 py-0.5 rounded-full text-[0.7rem] font-medium bg-accent/10 text-accent">{item.category}</span>
                </td>
                <td className="px-4 py-3.5 text-sm text-text-secondary border-b border-white/[0.03] max-w-[250px] hidden md:table-cell">{item.desc}</td>
                <td className="px-4 py-3.5 text-sm text-accent font-semibold border-b border-white/[0.03]">€{item.price.toFixed(2)}</td>
                <td className="px-4 py-3.5 border-b border-white/[0.03]">
                  <span className={`inline-flex items-center gap-1 text-sm ${item.available ? 'text-green-500' : 'text-red-500'}`}>
                    <span className={`w-2 h-2 rounded-full ${item.available ? 'bg-green-500' : 'bg-red-500'}`}></span>
                    {item.available ? 'Ναι' : 'Όχι'}
                  </span>
                </td>
                <td className="px-4 py-3.5 border-b border-white/[0.03]">
                  <div className="flex gap-2">
                    <button onClick={() => setEditingItem(item)} className="px-3.5 py-1 rounded-full text-[0.7rem] font-medium border border-accent/30 text-accent hover:bg-accent/10 transition-all">Επεξ.</button>
                    <button onClick={() => setDeleteTarget(item)} className="px-3.5 py-1 rounded-full text-[0.7rem] font-medium border border-red-500/30 text-red-500 hover:bg-red-500/10 transition-all">Διαγρ.</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {deleteTarget && (
        <ConfirmDialog
          title="Διαγραφή Προϊόντος"
          message={`Θέλετε να διαγράψετε το "${deleteTarget.name}" από το μενού;`}
          confirmLabel="Διαγραφή"
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
