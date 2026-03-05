import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { defaultTables, type TablesData, type Table } from '../../../data/tables';

export function useTables() {
  const [tables, setTables] = useLocalStorage<TablesData>('sallyTables', defaultTables);

  const findTable = useCallback((id: string): Table | undefined => {
    for (const zone of Object.values(tables)) {
      const t = zone.find((t: Table) => t.id === id);
      if (t) return t;
    }
    return undefined;
  }, [tables]);

  const getAllTables = useCallback((): Table[] => {
    return [...tables.indoor, ...tables.outdoor, ...tables.bar];
  }, [tables]);

  const updateTable = useCallback((id: string, updates: Partial<Table>) => {
    setTables(prev => {
      const next = { ...prev };
      for (const zone of ['indoor', 'outdoor', 'bar'] as const) {
        next[zone] = prev[zone].map(t => t.id === id ? { ...t, ...updates } : t);
      }
      return next;
    });
  }, [setTables]);

  return { tables, findTable, getAllTables, updateTable, setTables };
}
