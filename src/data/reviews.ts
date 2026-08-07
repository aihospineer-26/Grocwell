export type Review = {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
};

/* Seeded reviews for a subset of products — enough to show both a populated
   and an empty state without hand-writing all 24 products. */
export const MOCK_REVIEWS: Review[] = [
  { id: 'r1', productId: 'p1', author: 'Priya S.', rating: 5, comment: 'Super fresh, arrived within 10 minutes as promised!', date: '28 Jul 2026' },
  { id: 'r2', productId: 'p1', author: 'Rohit K.', rating: 4, comment: 'Good quality, a couple were slightly overripe.', date: '22 Jul 2026' },
  { id: 'r3', productId: 'p2', author: 'Ananya M.', rating: 5, comment: 'Perfectly ripe, great for smoothies.', date: '30 Jul 2026' },
  { id: 'r4', productId: 'p3', author: 'Vikram J.', rating: 4, comment: 'Crisp and sweet, good value for the price.', date: '25 Jul 2026' },
  { id: 'r5', productId: 'p3', author: 'Neha T.', rating: 3, comment: 'Decent, but I have had better from the local market.', date: '18 Jul 2026' },
  { id: 'r6', productId: 'p5', author: 'Suresh P.', rating: 5, comment: 'Always fresh, never an issue with delivery timing.', date: '29 Jul 2026' },
  { id: 'r7', productId: 'p6', author: 'Kavya R.', rating: 4, comment: 'Soft and tasty, stays fresh for a few days.', date: '20 Jul 2026' },
  { id: 'r8', productId: 'p8', author: 'Arjun D.', rating: 5, comment: "Tastes like fresh squeezed, not from concentrate!", date: '27 Jul 2026' },
  { id: 'r9', productId: 'p8', author: 'Meera S.', rating: 2, comment: 'Bottle arrived slightly leaking.', date: '15 Jul 2026' },
  { id: 'r10', productId: 'p14', author: 'Rahul V.', rating: 5, comment: 'Soft texture, perfect for paneer butter masala.', date: '26 Jul 2026' },
];
