import { useState, useEffect, useRef } from 'react';
import { useMenu } from './hooks/useMenu';
import { useTables } from './hooks/useTables';
import { useOrders } from './hooks/useOrders';
import TablesPanel from './TablesPanel';
import OrdersPanel from './OrdersPanel';
import MenuEditorPanel from './MenuEditorPanel';
import ToastContainer from './Toast';
import type { OrderItem } from '../../data/tables';

type Tab = 'tables' | 'orders' | 'menu-edit';

const tabs: { key: Tab; label: string; icon: string }[] = [
  { key: 'tables', label: 'Τραπέζια', icon: '📋' },
  { key: 'orders', label: 'Παραγγελίες', icon: '📝' },
  { key: 'menu-edit', label: 'Μενού', icon: '✏' },
];

export default function DashboardShell() {
  const [activeTab, setActiveTab] = useState<Tab>('tables');
  const [clock, setClock] = useState('');
  const [preselectedTable, setPreselectedTable] = useState<string | null>(null);
  const seeded = useRef(false);

  const { menuItems, addItem, updateItem, deleteItem, getCategories } = useMenu();
  const { tables, findTable, getAllTables, updateTable } = useTables();
  const { orders, setOrders, addOrder, advanceOrder, deleteOrder } = useOrders();

  // Clock
  useEffect(() => {
    function update() {
      setClock(new Date().toLocaleTimeString('el-GR', { hour: '2-digit', minute: '2-digit' }));
    }
    update();
    const interval = setInterval(update, 30000);
    return () => clearInterval(interval);
  }, []);

  // Seed demo data on first load
  useEffect(() => {
    if (seeded.current || orders.length > 0) return;
    seeded.current = true;

    updateTable('I1', { status: 'occupied', guests: 4 });
    updateTable('O3', { status: 'occupied', guests: 2 });
    updateTable('B2', { status: 'occupied', guests: 1 });
    updateTable('O1', { status: 'reserved', notes: 'Κράτηση 22:00 — Παπαδόπουλος' });

    setOrders([
      {
        id: 1, tableId: 'I1', tableName: 'Τραπέζι 1', waiter: 'Μαρία',
        time: '21:15', status: 'pending', notes: 'Χωρίς πάγο στα cocktails',
        items: [{ id: 1, name: "Skala's Passion", price: 9, qty: 2 }, { id: 21, name: "Heineken", price: 5, qty: 3 }],
        total: 33,
      },
      {
        id: 2, tableId: 'O3', tableName: 'Βεράντα 3', waiter: 'Νίκος',
        time: '21:30', status: 'preparing',
        items: [{ id: 10, name: "Aperol Spritz", price: 8, qty: 2 }, { id: 37, name: "Nachos Supreme", price: 8, qty: 1 }],
        total: 24,
      },
      {
        id: 3, tableId: 'B2', tableName: 'Μπαρ 2', waiter: 'Ελένη',
        time: '20:45', status: 'served',
        items: [{ id: 11, name: "Espresso Martini", price: 9, qty: 1 }, { id: 19, name: "Jägermeister Shot", price: 4, qty: 2 }],
        total: 17,
      },
    ]);
  }, []);

  // Revenue stats
  const todayRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const activeOrders = orders.filter(o => o.status !== 'served').length;
  const servedOrders = orders.filter(o => o.status === 'served').length;
  const allTables = getAllTables();
  const occupiedTables = allTables.filter(t => t.status === 'occupied').length;

  // Navigate to orders tab with pre-selected table
  function handleNewOrderFromTable(tableId: string) {
    setPreselectedTable(tableId);
    setActiveTab('orders');
  }

  function handleAddOrder(tableId: string, waiter: string, items: OrderItem[], total: number, notes?: string) {
    const table = findTable(tableId);
    const now = new Date();
    addOrder({
      tableId,
      tableName: table?.name || tableId,
      waiter,
      time: now.toLocaleTimeString('el-GR', { hour: '2-digit', minute: '2-digit' }),
      items,
      total,
      status: 'pending',
      notes,
    });
    if (table?.status === 'available') {
      updateTable(tableId, { status: 'occupied' });
    }
  }

  function handleMenuAdd(data: Omit<typeof menuItems[0], 'id'>) {
    addItem(data);
  }

  return (
    <div>
      <ToastContainer />

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-bg-dark/95 backdrop-blur-xl border-b border-white/[0.06] py-3.5">
        <div className="max-w-dash mx-auto px-6 flex items-center justify-between">
          <a href="/" className="font-display text-2xl font-bold text-gradient">Sally's</a>
          <span className="font-body text-xs font-semibold uppercase tracking-[3px] text-text-secondary hidden sm:block">Dashboard</span>
          <div className="flex items-center gap-4">
            <span className="text-sm text-text-secondary tabular-nums">{clock}</span>
            <a href="/" className="px-5 py-2 rounded-full border border-white/15 text-text-primary text-xs font-medium hover:bg-white/5 hover:border-accent hover:text-accent transition-all">Πίσω στο site</a>
          </div>
        </div>
      </nav>

      {/* Revenue Stats Bar */}
      <div className="bg-bg-card/50 border-b border-white/[0.04]">
        <div className="max-w-dash mx-auto px-6 py-3 flex items-center gap-8 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-fit">
            <span className="text-lg">💰</span>
            <div>
              <div className="text-[0.65rem] text-text-secondary uppercase tracking-wider">Έσοδα</div>
              <div className="text-sm font-semibold text-accent tabular-nums">€{todayRevenue.toFixed(2)}</div>
            </div>
          </div>
          <div className="w-px h-8 bg-white/[0.06]"></div>
          <div className="flex items-center gap-2 min-w-fit">
            <span className="text-lg">📦</span>
            <div>
              <div className="text-[0.65rem] text-text-secondary uppercase tracking-wider">Ενεργές</div>
              <div className="text-sm font-semibold tabular-nums">{activeOrders}</div>
            </div>
          </div>
          <div className="w-px h-8 bg-white/[0.06]"></div>
          <div className="flex items-center gap-2 min-w-fit">
            <span className="text-lg">✅</span>
            <div>
              <div className="text-[0.65rem] text-text-secondary uppercase tracking-wider">Σερβιρισμένες</div>
              <div className="text-sm font-semibold tabular-nums">{servedOrders}</div>
            </div>
          </div>
          <div className="w-px h-8 bg-white/[0.06]"></div>
          <div className="flex items-center gap-2 min-w-fit">
            <span className="text-lg">🪑</span>
            <div>
              <div className="text-[0.65rem] text-text-secondary uppercase tracking-wider">Κατειλ. Τραπέζια</div>
              <div className="text-sm font-semibold tabular-nums">{occupiedTables}/{allTables.length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex max-w-dash mx-auto px-6 border-b border-white/[0.06]">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-7 py-4 text-sm font-medium border-b-2 transition-all ${
              activeTab === tab.key
                ? 'text-accent border-accent'
                : 'text-text-secondary border-transparent hover:text-text-primary hover:bg-white/[0.02]'
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            {tab.label}
            {tab.key === 'orders' && activeOrders > 0 && (
              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-accent/20 text-accent text-[0.6rem] font-bold">{activeOrders}</span>
            )}
          </button>
        ))}
      </div>

      {/* Panels */}
      <div className="max-w-dash mx-auto px-6 py-8">
        {activeTab === 'tables' && (
          <TablesPanel
            tables={tables}
            orders={orders}
            onUpdateTable={updateTable}
            onNewOrder={handleNewOrderFromTable}
          />
        )}
        {activeTab === 'orders' && (
          <OrdersPanel
            orders={orders}
            menuItems={menuItems}
            allTables={getAllTables()}
            preselectedTable={preselectedTable}
            onAdvance={advanceOrder}
            onDelete={deleteOrder}
            onAddOrder={handleAddOrder}
            onClearPreselect={() => setPreselectedTable(null)}
          />
        )}
        {activeTab === 'menu-edit' && (
          <MenuEditorPanel
            menuItems={menuItems}
            categories={getCategories()}
            onAdd={handleMenuAdd}
            onUpdate={updateItem}
            onDelete={deleteItem}
          />
        )}
      </div>
    </div>
  );
}
