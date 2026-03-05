import { useCallback, useRef } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Order } from '../../../data/tables';

export function useOrders() {
  const [orders, setOrders] = useLocalStorage<Order[]>('sallyOrders', []);
  const counterRef = useRef(orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1);

  const addOrder = useCallback((order: Omit<Order, 'id'>) => {
    const id = counterRef.current++;
    setOrders(prev => [...prev, { ...order, id }]);
    return id;
  }, [setOrders]);

  const advanceOrder = useCallback((id: number, newStatus: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
  }, [setOrders]);

  const deleteOrder = useCallback((id: number) => {
    setOrders(prev => prev.filter(o => o.id !== id));
  }, [setOrders]);

  return { orders, setOrders, addOrder, advanceOrder, deleteOrder };
}
