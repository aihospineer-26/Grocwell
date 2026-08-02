export type Order = {
  id: string;
  date: string;
  itemCount: number;
  total: number;
  status: 'Delivered' | 'Cancelled' | 'Processing' | 'Out for Delivery';
};

/* Seeds order history while signed out so Orders isn't empty during preview. */
export const MOCK_ORDERS: Order[] = [
  { id: 'ORD1042', date: '20 Jun 2026', itemCount: 5, total: 312, status: 'Delivered' },
  { id: 'ORD1031', date: '14 Jun 2026', itemCount: 2, total: 98, status: 'Delivered' },
  { id: 'ORD1019', date: '02 Jun 2026', itemCount: 7, total: 540, status: 'Cancelled' },
];
