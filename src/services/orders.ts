import { Order } from '../data/orders';
import { supabase } from './supabase';

type OrderRow = {
  id: string;
  total: number;
  item_count: number;
  status: string;
  created_at: string;
};

export async function placeOrder(items: { productId: string; qty: number }[]): Promise<string> {
  const { data, error } = await supabase.rpc('place_order', {
    items: items.map((item) => ({ product_id: item.productId, qty: item.qty })),
  });
  if (error) throw error;
  return data as string;
}

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export async function fetchOrders(): Promise<Order[]> {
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
