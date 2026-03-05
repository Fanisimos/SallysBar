import { useState } from 'react';
import type { Order, Table, OrderItem } from '../../data/tables';
import type { MenuItem } from '../../data/menu';
import OrderForm from './OrderForm';
import ConfirmDialog from './ConfirmDialog';
import ReceiptModal from './ReceiptModal';
import { showToast } from './Toast';

interface Props {
  orders: Order[];
  menuItems: MenuItem[];
  allTables: Table[];
  preselectedTable: string | null;
  onAdvance: (id: number, status: Order['status']) => void;
  onDelete: (id: number) => void;
  onAddOrder: (tableId: string, waiter: string, items: OrderItem[], total: number, notes?: string) => void;
  onClearPreselect: () => void;
}

const columns: { key: Order['status']; label: string; dotColor: string; emptyIcon: string; emptyText: string }[] = [
  { key: 'pending', label: 'Σε αναμονή', dotColor: 'bg-yellow-500', emptyIcon: '⏳', emptyText: 'Καμία παραγγελία σε αναμονή' },
  { key: 'preparing', label: 'Ετοιμάζονται', dotColor: 'bg-blue-500', emptyIcon: '👨‍🍳', emptyText: 'Τίποτα στην ετοιμασία' },
  { key: 'served', label: 'Σερβιρισμένα', dotColor: 'bg-green-500', emptyIcon: '✅', emptyText: 'Κανένα σερβιρισμένο' },
];

export default function OrdersPanel({ orders, menuItems, allTables, preselectedTable, onAdvance, onDelete, onAddOrder, onClearPreselect }: Props) {
  const [showForm, setShowForm] = useState(!!preselectedTable);
  const [deleteTarget, setDeleteTarget] = useState<Order | null>(null);
  const [receiptOrder, setReceiptOrder] = useState<Order | null>(null);

  function openForm() {
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    onClearPreselect();
  }

  function handleSubmit(tableId: string, waiter: string, items: OrderItem[], total: number, notes?: string) {
    onAddOrder(tableId, waiter, items, total, notes);
    closeForm();
    showToast('Η παραγγελία καταχωρήθηκε!', 'success');
  }

  function handleAdvance(o: Order, newStatus: Order['status']) {
    onAdvance(o.id, newStatus);
    showToast(
      newStatus === 'preparing' ? `${o.tableName}: Ετοιμασία ξεκίνησε` : `${o.tableName}: Σερβιρίστηκε`,
      'info'
    );
  }

  function confirmDelete() {
    if (deleteTarget) {
      onDelete(deleteTarget.id);
      showToast('Η παραγγελία διαγράφηκε', 'error');
      setDeleteTarget(null);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h2 className="font-display text-2xl font-bold">Παραγγελίες Σερβιτόρων</h2>
        <button onClick={openForm} className="px-5 py-2 rounded-full bg-gradient-to-r from-accent to-accent-2 text-bg-dark text-xs font-medium hover:-translate-y-px transition-all">+ Νέα Παραγγελία</button>
      </div>

      {showForm && (
        <OrderForm
          menuItems={menuItems}
          allTables={allTables}
          preselectedTable={preselectedTable || undefined}
          onSubmit={handleSubmit}
          onCancel={closeForm}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {columns.map(col => {
          const colOrders = orders.filter(o => o.status === col.key);
          return (
            <div key={col.key} className="rounded-card bg-bg-card border border-white/5 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider">
                  <span className={`w-2.5 h-2.5 rounded-full ${col.dotColor}`}></span>
                  {col.label}
                </div>
                <span className="text-[0.65rem] bg-white/10 px-2 py-0.5 rounded-full text-text-secondary">{colOrders.length}</span>
              </div>
              <div className="p-3 flex flex-col gap-3 min-h-[200px]">
                {colOrders.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className="text-3xl mb-2 opacity-30">{col.emptyIcon}</div>
                    <p className="text-text-secondary text-xs">{col.emptyText}</p>
                  </div>
                ) : colOrders.map(o => (
                  <div key={o.id} className="p-4 rounded-card-sm bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all">
                    <div className="flex justify-between items-center mb-2.5">
                      <span className="font-display text-sm font-bold text-accent">{o.tableName}</span>
                      <span className="text-[0.7rem] text-text-secondary">{o.time}</span>
                    </div>
                    <div className="text-[0.7rem] text-text-secondary mb-2">Σερβιτόρος: {o.waiter}</div>
                    {o.notes && (
                      <div className="text-[0.7rem] text-yellow-400/80 bg-yellow-500/10 px-2.5 py-1 rounded-md mb-2 italic">
                        📝 {o.notes}
                      </div>
                    )}
                    <div className="flex flex-col gap-1 mb-2.5">
                      {o.items.map(i => (
                        <div key={i.id} className="flex justify-between text-xs">
                          <span className="text-text-secondary">{i.qty}x {i.name}</span>
                          <span>€{(i.price * i.qty).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="text-right text-sm font-semibold text-accent pt-2 border-t border-white/5">€{o.total.toFixed(2)}</div>
                    <div className="flex gap-2 mt-2.5">
                      {o.status === 'pending' && (
                        <button onClick={() => handleAdvance(o, 'preparing')} className="flex-1 py-1.5 px-3 rounded-full bg-gradient-to-r from-accent to-accent-2 text-bg-dark text-[0.7rem] font-medium hover:-translate-y-px transition-all">Ετοιμασία</button>
                      )}
                      {o.status === 'preparing' && (
                        <button onClick={() => handleAdvance(o, 'served')} className="flex-1 py-1.5 px-3 rounded-full bg-gradient-to-r from-accent to-accent-2 text-bg-dark text-[0.7rem] font-medium hover:-translate-y-px transition-all">Σερβίρισμα</button>
                      )}
                      {o.status === 'served' && (
                        <button onClick={() => setReceiptOrder(o)} className="flex-1 py-1.5 px-3 rounded-full border border-accent/30 text-accent text-[0.7rem] font-medium hover:bg-accent/10 transition-all">Απόδειξη</button>
                      )}
                      <button onClick={() => setDeleteTarget(o)} className="flex-1 py-1.5 px-3 rounded-full border border-red-500/30 text-red-500 text-[0.7rem] font-medium hover:bg-red-500/10 transition-all">Διαγραφή</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {deleteTarget && (
        <ConfirmDialog
          title="Διαγραφή Παραγγελίας"
          message={`Θέλετε να διαγράψετε την παραγγελία του ${deleteTarget.tableName};`}
          confirmLabel="Διαγραφή"
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      {receiptOrder && (
        <ReceiptModal order={receiptOrder} onClose={() => setReceiptOrder(null)} />
      )}
    </div>
  );
}
