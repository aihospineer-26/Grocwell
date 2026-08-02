export type Coupon = {
  code: string;
  discount: string;
  /** `discount` is the display label; these drive the actual calculation */
  type: 'flat' | 'percent' | 'freeship';
  value: number;
  maxDiscount?: number;
  description: string;
  minOrder: number;
  validTill: string;
  color: string;
};

export type DealBanner = {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  discount: string;
  bg: string;
  textColor: string;
};

export type FlashDeal = {
  id: string;
  name: string;
  emoji: string;
  originalPrice: number;
  salePrice: number;
};

export const COUPONS: Coupon[] = [
  { code: 'FRESH50', discount: '₹50 OFF', type: 'flat', value: 50, description: 'Min. order ₹299', minOrder: 299, validTill: '31 Aug', color: '#1A9E55' },
  { code: 'NEWUSER', discount: '20% OFF', type: 'percent', value: 20, maxDiscount: 150, description: 'First order only, any amount', minOrder: 0, validTill: '30 Sep', color: '#F07A1C' },
  { code: 'FREESHIP', discount: 'FREE DELIVERY', type: 'freeship', value: 0, description: 'No minimum order required', minOrder: 0, validTill: '15 Aug', color: '#2563EB' },
  { code: 'SAVE100', discount: '₹100 OFF', type: 'flat', value: 100, description: 'Min. order ₹599', minOrder: 599, validTill: '10 Aug', color: '#7C3AED' },
];

export function findCoupon(code: string): Coupon | undefined {
  const normalized = code.trim().toUpperCase();
  return COUPONS.find(c => c.code === normalized);
}

export function calculateDiscount(coupon: Coupon, subtotal: number): number {
  if (coupon.type === 'flat') return Math.min(coupon.value, subtotal);
  if (coupon.type === 'percent') {
    const raw = Math.round((subtotal * coupon.value) / 100);
    return coupon.maxDiscount ? Math.min(raw, coupon.maxDiscount) : raw;
  }
  return 0;
}

export const DEAL_BANNERS: DealBanner[] = [
  { id: '1', emoji: '🥦', title: 'Fresh Veggies', subtitle: 'Farm to door in 10 mins', discount: 'Up to 40% OFF', bg: '#E8F5E9', textColor: '#1A5C36' },
  { id: '2', emoji: '🥛', title: 'Dairy & Eggs', subtitle: 'Daily essentials delivered', discount: 'Up to 20% OFF', bg: '#E3F2FD', textColor: '#1A3A6B' },
  { id: '3', emoji: '🍌', title: 'Seasonal Fruits', subtitle: 'Freshly sourced daily', discount: 'Up to 30% OFF', bg: '#FFF8E1', textColor: '#7A4F00' },
  { id: '4', emoji: '🧃', title: 'Beverages', subtitle: 'Cool & refreshing picks', discount: 'Up to 15% OFF', bg: '#FCE4EC', textColor: '#7A0B2E' },
  { id: '5', emoji: '🫙', title: 'Pantry Staples', subtitle: 'Stock up and save big', discount: 'Up to 25% OFF', bg: '#F3E8FF', textColor: '#4A1A7A' },
];

export const FLASH_DEALS: FlashDeal[] = [
  { id: 'f1', name: 'Tomato 1kg', emoji: '🍅', originalPrice: 60, salePrice: 35 },
  { id: 'f2', name: 'Banana 12pc', emoji: '🍌', originalPrice: 80, salePrice: 49 },
  { id: 'f3', name: 'Spinach 500g', emoji: '🥬', originalPrice: 45, salePrice: 28 },
  { id: 'f4', name: 'Curd 500ml', emoji: '🫙', originalPrice: 55, salePrice: 40 },
  { id: 'f5', name: 'Onion 1kg', emoji: '🧅', originalPrice: 50, salePrice: 30 },
  { id: 'f6', name: 'Eggs 12pc', emoji: '🥚', originalPrice: 90, salePrice: 72 },
];
