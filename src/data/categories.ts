function commonsImage(filename: string) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=200`;
}

export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: 'fruits', name: 'Fruits', image: commonsImage('Red Apple.jpg') },
  { id: 'vegetables', name: 'Vegetables', image: commonsImage('Carrots of many colors.jpg') },
  { id: 'dairy', name: 'Dairy', image: commonsImage('Dg milk containers.jpg') },
  { id: 'bakery', name: 'Bakery', image: commonsImage('Vegan Nine Grain Whole Wheat Bread.jpg') },
  { id: 'snacks', name: 'Snacks', image: commonsImage('Potato-Chips.jpg') },
  { id: 'beverages', name: 'Beverages', image: commonsImage('Orange juice 1 edit1.jpg') },
  { id: 'grains', name: 'Grains', image: commonsImage('Basmati Rice.jpg') },
  { id: 'spices', name: 'Spices', image: commonsImage('Anchochilipowder.JPG') },
];
