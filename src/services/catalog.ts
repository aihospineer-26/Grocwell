import { Category } from '../data/categories';
import { Product } from '../data/products';
import { supabase } from './supabase';

type ProductRow = {
  id: string;
  name: string;
  unit: string;
  price: number;
  mrp: number | null;
  image: string;
  category_id: string;
  description: string;
  stock: number;
};

type CategoryRow = {
  id: string;
  name: string;
  image: string;
};

export type ProductWithStock = Product & { stock: number };

function mapProduct(row: ProductRow): ProductWithStock {
  return {
    id: row.id,
    name: row.name,
    unit: row.unit,
    price: row.price,
    mrp: row.mrp ?? undefined,
    image: row.image,
    categoryId: row.category_id,
    description: row.description,
    stock: row.stock,
  };
}

export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase.from('categories').select('id, name, image');
  if (error) throw error;
  return (data as CategoryRow[]).map((row) => ({ id: row.id, name: row.name, image: row.image }));
}

export async function fetchProducts(): Promise<ProductWithStock[]> {
  const { data, error } = await supabase
    .from('products')
    .select('id, name, unit, price, mrp, image, category_id, description, stock');
  if (error) throw error;
  return (data as ProductRow[]).map(mapProduct);
}
