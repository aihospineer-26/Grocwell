export type Festival = {
  id: string;
  name: string;
  emoji: string;
  date: string;
  offerText: string;
  background: string;
  accent: string;
};

export const festivals: Festival[] = [
  {
    id: 'raksha-bandhan-2026',
    name: 'Raksha Bandhan',
    emoji: '🧵',
    date: '2026-08-27',
    offerText: 'Sweets & gifting essentials up to 25% off',
    background: '#FFF3E0',
    accent: '#E65100',
  },
  {
    id: 'janmashtami-2026',
    name: 'Janmashtami',
    emoji: '🪈',
    date: '2026-09-03',
    offerText: 'Dairy & makhana specials up to 20% off',
    background: '#E8EAF6',
    accent: '#3949AB',
  },
  {
    id: 'ganesh-chaturthi-2026',
    name: 'Ganesh Chaturthi',
    emoji: '🐘',
    date: '2026-09-14',
    offerText: 'Modak ingredients & festive snacks on sale',
    background: '#FBE9E7',
    accent: '#D84315',
  },
  {
    id: 'dussehra-2026',
    name: 'Dussehra',
    emoji: '🏹',
    date: '2026-10-20',
    offerText: 'Navratri fasting essentials up to 30% off',
    background: '#FCE4EC',
    accent: '#AD1457',
  },
  {
    id: 'diwali-2026',
    name: 'Diwali',
    emoji: '🪔',
    date: '2026-11-08',
    offerText: 'Biggest festive sale — up to 40% off',
    background: '#FFF8E1',
    accent: '#B71C1C',
  },
];
