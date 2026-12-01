// Soluciones (semilla: src/data/sol_items.json). Icono = IC[clave] ya resuelto en el JSON (`icon` = /_blob/…).
import items from '@/data/sol_items.json';
export type SolItem = { id: string; g: number; name: string; iso?: string; icon?: string; brief: string; ready: boolean; path: string };
export const SOL_ITEMS = items as SolItem[];
export const solById = (id: string) => SOL_ITEMS.find((s) => s.id === id);
