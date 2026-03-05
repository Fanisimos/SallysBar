import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { defaultMenu, type MenuItem } from '../../../data/menu';

export function useMenu() {
  const [menuItems, setMenuItems] = useLocalStorage<MenuItem[]>('sallyMenu', defaultMenu);

  const nextId = menuItems.length > 0 ? Math.max(...menuItems.map(i => i.id)) + 1 : 1;

  const addItem = useCallback((item: Omit<MenuItem, 'id'>) => {
    setMenuItems(prev => [...prev, { ...item, id: Math.max(...prev.map(i => i.id), 0) + 1 }]);
  }, [setMenuItems]);

  const updateItem = useCallback((id: number, updates: Partial<MenuItem>) => {
    setMenuItems(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item));
  }, [setMenuItems]);

  const deleteItem = useCallback((id: number) => {
    setMenuItems(prev => prev.filter(item => item.id !== id));
  }, [setMenuItems]);

  const getCategories = useCallback(() => {
    return [...new Set(menuItems.map(i => i.category))];
  }, [menuItems]);

  return { menuItems, addItem, updateItem, deleteItem, getCategories, nextId };
}
