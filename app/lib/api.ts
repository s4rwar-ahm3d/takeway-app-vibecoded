import { MenuItem } from '../types';

const API_URL =
  'https://api.sheetninja.io/2a791bae40224e6faa25f02f9327d852/menu/menu';

/* Fallback emoji per category — used because the API doesn't return
   an emoji column. Keeps cards visually distinct without local data. */
const CATEGORY_EMOJI: Record<string, string> = {
  Burgers:  '🍔',
  Pizza:    '🍕',
  Sides:    '🍟',
  Drinks:   '🥤',
  Desserts: '🍦',
};

interface RawItem {
  id: number;
  name: string;
  category: string;
  price: number;
  calories?: number;
  tags?: string;        // comma-separated string e.g. "spicy, new"
  popular?: string;     // "✅" or ""
  description?: string;
  emoji?: string;
}

export async function fetchMenuItems(): Promise<MenuItem[]> {
  const res = await fetch(API_URL, {
    next: { revalidate: 60 }, // ISR — re-fetch at most every 60s
  });

  if (!res.ok) throw new Error(`Menu API error: ${res.status}`);

  const { data }: { data: RawItem[] } = await res.json();

  return data.map((item): MenuItem => ({
    id:          String(item.id),
    name:        item.name,
    category:    item.category as MenuItem['category'],
    price:       item.price,
    calories:    item.calories,
    description: item.description ?? '',
    emoji:       item.emoji ?? CATEGORY_EMOJI[item.category] ?? '🍽️',
    popular:     item.popular === '✅',
    tags:        item.tags
      ? (item.tags.split(',').map(t => t.trim()).filter(Boolean) as MenuItem['tags'])
      : undefined,
  }));
}
