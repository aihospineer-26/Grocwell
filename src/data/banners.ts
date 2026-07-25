export type Banner = {
  id: string;
  title: string;
  subtitle: string;
  background: string;
  gradient: readonly [string, string];
  emoji: string;
};

export const banners: Banner[] = [
  {
    id: 'b1',
    title: 'Fresh Fruits & Veggies',
    subtitle: 'Up to 30% off today',
    background: '#2E7D38',
    gradient: ['#2E7D38', '#56ab2f'],
    emoji: '🥦',
  },
  {
    id: 'b2',
    title: 'Dairy Essentials',
    subtitle: 'Daily fresh delivery',
    background: '#E07B1A',
    gradient: ['#E07B1A', '#F5A623'],
    emoji: '🥛',
  },
  {
    id: 'b3',
    title: 'Snack Attack',
    subtitle: 'Buy 1 Get 1 on select snacks',
    background: '#7B1FA2',
    gradient: ['#7B1FA2', '#AB47BC'],
    emoji: '🍟',
  },
];
