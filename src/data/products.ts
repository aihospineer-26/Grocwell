function commonsImage(filename: string) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=300`;
}

export type Product = {
  id: string;
  name: string;
  unit: string;
  price: number;
  mrp?: number;
  image: string;
  categoryId: string;
  description: string;
};

export const products: Product[] = [
  { id: 'p1', name: 'Fresh Tomatoes', unit: '500g', price: 35, mrp: 45, image: commonsImage('Tomato je.jpg'), categoryId: 'vegetables', description: 'Juicy, vine-ripened tomatoes, handpicked for freshness. Great for salads, curries, and sauces.' },
  { id: 'p2', name: 'Bananas', unit: '6 pcs', price: 40, image: commonsImage('Bananas on black background 02.jpg'), categoryId: 'fruits', description: 'Naturally ripened bananas, rich in potassium and a quick energy boost any time of day.' },
  { id: 'p3', name: 'Red Apples', unit: '1kg', price: 120, mrp: 140, image: commonsImage('Red Apple.jpg'), categoryId: 'fruits', description: 'Crisp, sweet red apples sourced from the hills. A healthy snack or salad addition.' },
  { id: 'p4', name: 'Broccoli', unit: '250g', price: 55, image: commonsImage('Broccoli and cross section edit.jpg'), categoryId: 'vegetables', description: 'Fresh green broccoli florets, packed with fiber and vitamins. Best steamed or stir-fried.' },
  { id: 'p5', name: 'Toned Milk', unit: '1L', price: 58, image: commonsImage('Dg milk containers.jpg'), categoryId: 'dairy', description: 'Pasteurized toned milk, a daily essential for tea, coffee, and cooking.' },
  { id: 'p6', name: 'Brown Bread', unit: '400g', price: 45, mrp: 50, image: commonsImage('Vegan Nine Grain Whole Wheat Bread.jpg'), categoryId: 'bakery', description: 'Soft multigrain brown bread, baked fresh daily with whole wheat goodness.' },
  { id: 'p7', name: 'Potato Chips', unit: '90g', price: 20, image: commonsImage('Potato-Chips.jpg'), categoryId: 'snacks', description: 'Crunchy, lightly salted potato chips — the perfect anytime snack.' },
  { id: 'p8', name: 'Orange Juice', unit: '1L', price: 110, image: commonsImage('Orange juice 1 edit1.jpg'), categoryId: 'beverages', description: 'Freshly squeezed orange juice with no added preservatives. Rich in Vitamin C.' },
  { id: 'p9', name: 'Basmati Rice', unit: '1kg', price: 95, image: commonsImage('Basmati Rice.jpg'), categoryId: 'grains', description: 'Long-grain aromatic basmati rice, perfect for biryanis and everyday meals.' },
  { id: 'p10', name: 'Red Chilli Powder', unit: '200g', price: 60, mrp: 70, image: commonsImage('Anchochilipowder.JPG'), categoryId: 'spices', description: 'Vibrant, finely ground red chilli powder for that authentic spicy kick.' },
  { id: 'p11', name: 'Carrots', unit: '500g', price: 30, image: commonsImage('Carrots of many colors.jpg'), categoryId: 'vegetables', description: 'Crunchy, farm-fresh carrots — great raw, juiced, or cooked into your favorite dishes.' },
  { id: 'p12', name: 'Oranges', unit: '1kg', price: 90, image: commonsImage('Oranges - whole-halved-segment.jpg'), categoryId: 'fruits', description: 'Sweet and tangy oranges, bursting with juice and Vitamin C.' },
  { id: 'p13', name: 'Fresh Curd', unit: '400g', price: 35, image: commonsImage('Curd in steel bowl.jpg'), categoryId: 'dairy', description: 'Thick, creamy curd set fresh daily. A staple for meals and raitas.' },
  { id: 'p14', name: 'Paneer', unit: '200g', price: 80, mrp: 90, image: commonsImage('Homemade Paneer cottage cheese cut into cubes.JPG'), categoryId: 'dairy', description: 'Soft, fresh paneer cubes — ideal for curries, grilling, or snacking.' },
  { id: 'p15', name: 'Soft Dinner Rolls', unit: '6 pcs', price: 38, image: commonsImage('Hawaiian sweet bread rolls.jpg'), categoryId: 'bakery', description: 'Fluffy, lightly sweet dinner rolls, perfect for breakfast or sliders.' },
  { id: 'p16', name: 'Chocolate Chip Cookies', unit: '200g', price: 65, mrp: 75, image: commonsImage('Chocolate chip cookies on cutting board.jpg'), categoryId: 'bakery', description: 'Freshly baked cookies loaded with real chocolate chips.' },
  { id: 'p17', name: 'Salted Popcorn', unit: '80g', price: 30, image: commonsImage('Popcorn in a bowl.jpg'), categoryId: 'snacks', description: 'Light, airy popcorn with just the right amount of salt.' },
  { id: 'p18', name: 'Samosa (Frozen Pack)', unit: '4 pcs', price: 50, image: commonsImage('Samosa-Indian-popular-snack.jpg'), categoryId: 'snacks', description: 'Crispy, spiced potato-filled samosas — ready to fry or air-fry at home.' },
  { id: 'p19', name: 'Cola Soft Drink', unit: '2L', price: 85, image: commonsImage('Big-Cola-3L.jpg'), categoryId: 'beverages', description: 'Chilled, fizzy cola — great for parties and get-togethers.' },
  { id: 'p20', name: 'Black Tea', unit: '250g', price: 95, mrp: 110, image: commonsImage('Cup of black tea.JPG'), categoryId: 'beverages', description: 'Strong, aromatic black tea leaves for the perfect daily brew.' },
  { id: 'p21', name: 'Wheat Flour (Atta)', unit: '5kg', price: 220, image: commonsImage('Atta flour.jpg'), categoryId: 'grains', description: 'Stone-ground whole wheat flour for soft rotis and chapatis every day.' },
  { id: 'p22', name: 'Rolled Oats', unit: '500g', price: 110, mrp: 130, image: commonsImage('Rolled oats in bowl 2.jpg'), categoryId: 'grains', description: 'Wholesome rolled oats, a fibre-rich way to start your morning.' },
  { id: 'p23', name: 'Turmeric Powder', unit: '200g', price: 45, image: commonsImage('Kunyit Bubuk.jpg'), categoryId: 'spices', description: 'Pure, vibrant turmeric powder with earthy flavor and color for everyday cooking.' },
  { id: 'p24', name: 'Garam Masala', unit: '100g', price: 55, mrp: 65, image: commonsImage('Garam masala mix.jpg'), categoryId: 'spices', description: 'A warm, aromatic blend of ground spices to elevate any curry.' },
];
