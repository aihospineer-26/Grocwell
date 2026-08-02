import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOCK_ORDERS, Order } from '../data/orders';
import { supabase } from './supabase';

type OrderRow = {
  id: string;
  total: number;
  item_count: number;
  status: string;
  created_at: string;
};

const LOCAL_ORDERS_KEY = 'local_orders';

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/* Preview mode has no authenticated session, so RLS rejects the real
   `orders` table. Local orders are stored so checkout is testable without login. */
async function readLocalOrders(): Promise<Order[]> {
  const raw = await AsyncStorage.getItem(LOCAL_ORDERS_KEY);
  if (raw == null) return MOCK_ORDERS;
  try {
    return JSON.parse(raw) as Order[];
  } catch {
    return MOCK_ORDERS;
  }
}

async function writeLocalOrders(orders: Order[]): Promise<void> {
  await AsyncStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
}

export async function placeOrder(
  items: { productId: string; qty: number }[],
  summary: { itemCount: number; total: number },
): Promise<string> {
  const { data: sessionData } = await supabase.auth.getSession();

  if (!sessionData.session) {
    const id = `ORD${Math.floor(1000 + Math.random() * 8999)}`;
    const newOrder: Order = {
      id,
      date: formatDate(new Date().toISOString()),
      itemCount: summary.itemCount,
      total: summary.total,
      status: 'Processing',
    };
    const existing = await readLocalOrders();
    await writeLocalOrders([newOrder, ...existing]);
    return id;
  }

  const { data, error } = await supabase.rpc('place_order', {
    items: items.map((item) => ({ product_id: item.productId, qty: item.qty })),
  });
  if (error) throw error;
  return data as string;
}

export async function fetchOrders(): Promise<Order[]> {
  const { data: sessionData } = await supabase.auth.getSession();
  if (!sessionData.session) {
    return readLocalOrders();
  }

  const { data, error } = await supabase
    .from('orders')
    .select('id, total, item_count, status, created_at')
    .order('created_at', { ascending: false });
  if (error) throw error;

  return (data as OrderRow[]).map((row) => ({
    id: row.id,
    date: formatDate(row.created_at),
    itemCount: row.item_count,
    total: row.total,
    status: row.status as Order['status'],
  }));
}
