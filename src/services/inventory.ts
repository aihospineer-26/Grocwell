import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabase';

const LOCAL_STOCK_KEY = 'local_stock_overrides';

export const LOW_STOCK_THRESHOLD = 10;

type StockOverrides = Record<string, number>;

async function hasSession(): Promise<boolean> {
  const { data } = await supabase.auth.getSession();
  return Boolean(data.session);
}

async function readOverrides(): Promise<StockOverrides> {
  const raw = await AsyncStorage.getItem(LOCAL_STOCK_KEY);
  if (raw == null) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as StockOverrides) : {};
  } catch {
    await AsyncStorage.removeItem(LOCAL_STOCK_KEY);
    return {};
  }
}

function normalize(stock: number): number {
  return Math.max(0, Math.round(stock));
}

/* Preview mode has no session, so RLS rejects writes to products. Keeping edits
   in a local overlay means the same screens and call sites work either side of
   sign-in, and a signed-in staff member always reads the real table. */
export async function fetchStockOverrides(): Promise<StockOverrides> {
  if (await hasSession()) return {};
  return readOverrides();
}

export async function updateStock(productId: string, stock: number): Promise<void> {
  const next = normalize(stock);

  if (await hasSession()) {
    const { error } = await supabase.from('products').update({ stock: next }).eq('id', productId);
    if (error) throw error;
    return;
  }

  const overrides = await readOverrides();
  overrides[productId] = next;
  await AsyncStorage.setItem(LOCAL_STOCK_KEY, JSON.stringify(overrides));
}

export async function clearStockOverrides(): Promise<void> {
  await AsyncStorage.removeItem(LOCAL_STOCK_KEY);
}

/* The server's place_order decrements stock inside the same transaction as the
   insert. Preview mode has no such transaction, so the overlay has to be
   decremented by hand or the inventory screen would report stock the store has
   already sold. Signed-in callers must not use this — they would double-count. */
export async function decrementLocalStock(
  items: { productId: string; qty: number }[],
): Promise<void> {
  if (items.length === 0) return;

  const overrides = await readOverrides();
  const unknown = items.filter((i) => overrides[i.productId] === undefined).map((i) => i.productId);

  /* Products edited in the dashboard already have an overlay value; the rest
     still need their baseline read from the catalogue. */
  if (unknown.length > 0) {
    const { data } = await supabase.from('products').select('id, stock').in('id', unknown);
    (data as { id: string; stock: number }[] | null)?.forEach((row) => {
      overrides[row.id] = row.stock;
    });
  }

  items.forEach((item) => {
    const current = overrides[item.productId];
    if (current === undefined) return;
    overrides[item.productId] = Math.max(0, current - item.qty);
  });

  await AsyncStorage.setItem(LOCAL_STOCK_KEY, JSON.stringify(overrides));
}
