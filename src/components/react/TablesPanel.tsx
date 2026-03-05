import { useState } from 'react';
import type { Table, Order, TablesData } from '../../data/tables';
import TableModal from './TableModal';
import { showToast } from './Toast';

interface Props {
  tables: TablesData;
  orders: Order[];
  onUpdateTable: (id: string, updates: Partial<Table>) => void;
  onNewOrder: (tableId: string) => void;
}

const statusColors: Record<Table['status'], string> = {
  available: 'border-green-500/40',
  occupied: 'border-red-500/40 bg-red-500/5',
  reserved: 'border-yellow-500/40 bg-yellow-500/5',
};

const statusLabels: Record<Table['status'], string> = {
  available: 'Ελεύθερο',
  occupied: 'Κατειλημμένο',
  reserved: 'Κρατημένο',
};

function TableCard({ table, onClick }: { table: Table; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={`${table.name} — ${statusLabels[table.status]}, ${table.seats} θέσεις${table.guests > 0 ? `, ${table.guests} άτομα` : ''}`}
      className={`aspect-square rounded-card bg-bg-card border-2 flex flex-col items-center justify-center cursor-pointer hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)] transition-all relative ${statusColors[table.status]}`}
    >
      {table.guests > 0 && (
        <span className="absolute top-2 right-2 text-[0.65rem] bg-white/10 px-2 py-0.5 rounded-full text-text-secondary">{table.guests} ατ.</span>
      )}
      {table.notes && (
        <span className="absolute top-2 left-2 text-[0.65rem]" title={table.notes}>📌</span>
      )}
      <span className="font-display text-xl font-bold">{table.name.split(' ').pop()}</span>
      <span className="text-[0.7rem] text-text-secondary mt-1">{table.seats} θέσεις</span>
      <span className={`text-[0.6rem] mt-1 font-medium ${
        table.status === 'available' ? 'text-green-400' : table.status === 'occupied' ? 'text-red-400' : 'text-yellow-400'
      }`}>{statusLabels[table.status]}</span>
    </button>
  );
}

function BarSeat({ table, onClick }: { table: Table; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={`${table.name} — ${statusLabels[table.status]}, ${table.seats} θέσεις`}
      className={`p-4 rounded-card bg-bg-card border-2 flex items-center gap-3 cursor-pointer hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)] transition-all w-full text-left ${statusColors[table.status]}`}
    >
      <span className="font-display font-bold">{table.name.split(' ').pop()}</span>
      <span className="text-[0.7rem] text-text-secondary">{table.seats} θέσεις</span>
      <span className={`text-[0.6rem] font-medium ${
        table.status === 'available' ? 'text-green-400' : table.status === 'occupied' ? 'text-red-400' : 'text-yellow-400'
      }`}>{statusLabels[table.status]}</span>
      {table.guests > 0 && (
        <span className="text-[0.65rem] bg-white/10 px-2 py-0.5 rounded-full text-text-secondary ml-auto">{table.guests} ατ.</span>
      )}
    </button>
  );
}

export default function TablesPanel({ tables, orders, onUpdateTable, onNewOrder }: Props) {
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);

  const selectedTable = selectedTableId
    ? [...tables.indoor, ...tables.outdoor, ...tables.bar].find(t => t.id === selectedTableId) || null
    : null;

  const activeOrder = selectedTableId
    ? orders.find(o => o.tableId === selectedTableId && o.status !== 'served')
    : undefined;

  function handleSave(id: string, updates: Partial<Table>) {
    onUpdateTable(id, updates);
    showToast('Το τραπέζι ενημερώθηκε', 'success');
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h2 className="font-display text-2xl font-bold">Διαχείριση Τραπεζιών</h2>
        <div className="flex gap-5">
          <span className="flex items-center gap-2 text-xs text-text-secondary"><span className="w-3 h-3 rounded-full bg-green-500" aria-hidden="true"></span> Ελεύθερο</span>
          <span className="flex items-center gap-2 text-xs text-text-secondary"><span className="w-3 h-3 rounded-full bg-red-500" aria-hidden="true"></span> Κατειλημμένο</span>
          <span className="flex items-center gap-2 text-xs text-text-secondary"><span className="w-3 h-3 rounded-full bg-yellow-500" aria-hidden="true"></span> Κρατημένο</span>
        </div>
      </div>

      {/* Floor sections */}
      <div className="flex flex-col gap-10">
        <div>
          <h3 className="font-display text-lg text-text-secondary mb-4 pb-2 border-b border-white/5">Εσωτερικός Χώρος</h3>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4">
            {tables.indoor.map(t => <TableCard key={t.id} table={t} onClick={() => setSelectedTableId(t.id)} />)}
          </div>
        </div>
        <div>
          <h3 className="font-display text-lg text-text-secondary mb-4 pb-2 border-b border-white/5">Βεράντα</h3>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4">
            {tables.outdoor.map(t => <TableCard key={t.id} table={t} onClick={() => setSelectedTableId(t.id)} />)}
          </div>
        </div>
        <div>
          <h3 className="font-display text-lg text-text-secondary mb-4 pb-2 border-b border-white/5">Μπαρ</h3>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
            {tables.bar.map(t => <BarSeat key={t.id} table={t} onClick={() => setSelectedTableId(t.id)} />)}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedTable && (
        <TableModal
          table={selectedTable}
          order={activeOrder}
          onSave={handleSave}
          onNewOrder={(id) => { setSelectedTableId(null); onNewOrder(id); }}
          onClose={() => setSelectedTableId(null)}
        />
      )}
    </div>
  );
}
