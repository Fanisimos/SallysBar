export interface Table {
  id: string;
  name: string;
  seats: number;
  status: 'available' | 'occupied' | 'reserved';
  guests: number;
  notes: string;
}

export interface TablesData {
  indoor: Table[];
  outdoor: Table[];
  bar: Table[];
}

export const defaultTables: TablesData = {
  indoor: Array.from({ length: 8 }, (_, i) => ({
    id: `I${i + 1}`,
    name: `Τραπέζι ${i + 1}`,
    seats: i < 4 ? 4 : 6,
    status: 'available' as const,
    guests: 0,
    notes: '',
  })),
  outdoor: Array.from({ length: 6 }, (_, i) => ({
    id: `O${i + 1}`,
    name: `Βεράντα ${i + 1}`,
    seats: i < 3 ? 4 : 2,
    status: 'available' as const,
    guests: 0,
    notes: '',
  })),
  bar: Array.from({ length: 5 }, (_, i) => ({
    id: `B${i + 1}`,
    name: `Μπαρ ${i + 1}`,
    seats: 2,
    status: 'available' as const,
    guests: 0,
    notes: '',
  })),
};

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}

export interface Order {
  id: number;
  tableId: string;
  tableName: string;
  waiter: string;
  time: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'preparing' | 'served';
  notes?: string;
}
