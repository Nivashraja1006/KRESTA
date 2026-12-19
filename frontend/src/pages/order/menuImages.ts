import type { SyntheticEvent } from 'react';
import type { MenuItem } from '../../types';

type MenuImageItem = Pick<MenuItem, 'name' | 'image_url' | 'category'>;

// Curated, verified, high-resolution food photography URLs
const DISH_EXACT_PHOTOS: Record<string, string> = {
  // Biryanis
  'royal dum dum chicken biryani': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
  'shahi paneer tikka biryani': 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&auto=format&fit=crop&q=80',
  'seafood tiger prawn biryani': 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&auto=format&fit=crop&q=80',

  // Curries & Main Course
  'velvet butter chicken': 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&auto=format&fit=crop&q=80',
  'palak paneer supreme': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
  'kashmiri rogan josh': 'https://images.unsplash.com/photo-1545247181-516773cae754?w=800&auto=format&fit=crop&q=80',

  // Starters
  'crispy saffron paneer bites': 'https://images.unsplash.com/photo-1567184109411-b28f2bafb975?w=800&auto=format&fit=crop&q=80',
  'tandoori chicken skewers': 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&auto=format&fit=crop&q=80',
  'golden garlic jumbo prawns': 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&auto=format&fit=crop&q=80',

  // Artisan Breads
  'garlic & cilantro butter naan': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
  'artisan truffle naan': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80',
  'tandoori roti': 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800&auto=format&fit=crop&q=80',

  // Wood-Fired Pizzas
  'truffle burrata & wild mushroom pizza': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80',
  'smoked chicken tikka pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=80',
  'margherita rustica di bufala': 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=800&auto=format&fit=crop&q=80',

  // Gourmet Burgers
  'royal saffron wagyu burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80',
  'crispy spiced paneer brioche burger': 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80',

  // Desserts
  'saffron scented gulab jamun': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
  'belgian dark chocolate molten lava': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80',

  // Handcrafted Beverages
  'kesar mango lassi': 'https://images.unsplash.com/photo-1546173159-315724a31696?w=800&auto=format&fit=crop&q=80',
  'masala chai latte': 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&auto=format&fit=crop&q=80',
  'rose & cardamom cold brew latte': 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=800&auto=format&fit=crop&q=80',
};

// Category fallback photographs
const CATEGORY_PHOTOS: Record<string, string> = {
  biryani: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
  pizza: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80',
  burgers: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80',
  starters: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&auto=format&fit=crop&q=80',
  'main course': 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&auto=format&fit=crop&q=80',
  'artisan breads': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80',
  desserts: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80',
  beverages: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=800&auto=format&fit=crop&q=80',
};

// Safe, clean inline SVG placeholder as absolute emergency fallback (0 bytes network, never 404s)
const INLINE_SVG_FALLBACK = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300" fill="%230c101d"><rect width="400" height="300" fill="%230c101d"/><circle cx="200" cy="150" r="50" fill="%23d4af37" opacity="0.15"/><path d="M185 150h30M200 135v30" stroke="%23d4af37" stroke-width="2" stroke-linecap="round"/></svg>`;

const normalizeName = (name: string): string => name.trim().toLowerCase();

export const getCategoryFallbackImage = (item: MenuImageItem): string => {
  const normName = normalizeName(item.name || '');
  const catName = normalizeName(item.category?.name || '');

  // 1. Direct dish match
  if (DISH_EXACT_PHOTOS[normName]) {
    return DISH_EXACT_PHOTOS[normName];
  }

  // 2. Keyword match in name
  if (/\b(biryani|dum)\b/.test(normName)) return CATEGORY_PHOTOS.biryani;
  if (/\b(pizza|margherita|burrata)\b/.test(normName)) return CATEGORY_PHOTOS.pizza;
  if (/\b(burger|brioche|slider)\b/.test(normName)) return CATEGORY_PHOTOS.burgers;
  if (/\b(naan|roti|bread|paratha|kulcha)\b/.test(normName)) return CATEGORY_PHOTOS['artisan breads'];
  if (/\b(lassi|chai|tea|coffee|latte|brew|drink|beverage|cooler)\b/.test(normName)) return CATEGORY_PHOTOS.beverages;
  if (/\b(jamun|gulab|halwa|kheer|lava|cake|dessert|sweet|ice cream)\b/.test(normName)) return CATEGORY_PHOTOS.desserts;
  if (/\b(tikka|paneer|chicken|prawn|rogan josh|curry|butter chicken|dal)\b/.test(normName)) return CATEGORY_PHOTOS['main course'];
  if (/\b(skewer|samosa|pakora|appetizer|starter|bite)\b/.test(normName)) return CATEGORY_PHOTOS.starters;

  // 3. Category match
  for (const [key, photoUrl] of Object.entries(CATEGORY_PHOTOS)) {
    if (catName.includes(key)) {
      return photoUrl;
    }
  }

  return CATEGORY_PHOTOS.biryani;
};

export const getMenuImageUrl = (item: MenuImageItem): string => {
  const normName = normalizeName(item.name || '');

  // 1. Always prioritize dish-specific photography over any generic or shared legacy placeholder
  if (DISH_EXACT_PHOTOS[normName]) {
    return DISH_EXACT_PHOTOS[normName];
  }

  const imageUrl = item.image_url?.trim();
  const isLegacySharedBiryani = imageUrl?.includes('photo-1589302168068-964664d93dc0');
  const isStaticFallbackSvg = imageUrl?.startsWith('/static/menu-fallbacks');

  // If no image, or if it's the broken relative SVG or the old shared biryani, use category photograph
  if (!imageUrl || isLegacySharedBiryani || isStaticFallbackSvg) {
    return getCategoryFallbackImage(item);
  }

  // If valid absolute URL, use it directly
  if (/^(https?:|data:|blob:)/i.test(imageUrl)) {
    return imageUrl;
  }

  // If relative path from Vite public, prepend base origin
  const relativePath = imageUrl.replace(/^\/+/, '');
  const backendOrigin = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '');
  return backendOrigin ? `${backendOrigin}/${relativePath}` : `/${relativePath}`;
};

export const handleMenuImageError = (
  event: SyntheticEvent<HTMLImageElement>,
  item: MenuImageItem
): void => {
  const target = event.currentTarget;
  const fallbackUrl = getCategoryFallbackImage(item);

  // If already at the fallback URL, try the inline SVG data URI as absolute safety net
  if (target.src === fallbackUrl || target.dataset.triedFallback === 'true') {
    target.src = INLINE_SVG_FALLBACK;
  } else {
    target.dataset.triedFallback = 'true';
    target.src = fallbackUrl;
  }
};
