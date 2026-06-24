export type Banner = {
  id: string;
  title: string;
  subtitle: string;
  background: string;
};

export const banners: Banner[] = [
  { id: 'b1', title: 'Fresh Fruits & Veggies', subtitle: 'Up to 30% off', background: '#E6F4E0' },
  { id: 'b2', title: 'Dairy Essentials', subtitle: 'Daily fresh delivery', background: '#FFEFD6' },
  { id: 'b3', title: 'Snack Time', subtitle: 'Buy 1 Get 1 on select snacks', background: '#E6F4E0' },
];
