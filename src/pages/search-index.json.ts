import type { APIRoute } from 'astro';
import { PRODUCTS } from '../data/products';

export const GET: APIRoute = async () => {
  const index = PRODUCTS.map((p) => {
    const cylinder = p.specifications['Cylinder Validity'] || p.specifications['Cylinder System'] || '';
    const year = p.specifications['Manufacturing Year'] || '';
    const trigger = p.specifications['Trigger System'] || p.specifications['Trigger'] || '';

    return {
      id: p.id,
      slug: p.slug,
      title: p.title,
      brand: p.brand,
      category: p.category,
      categoryLabel: p.categoryLabel,
      subcategoryLabel: p.subcategoryLabel,
      isPreOwned: p.isPreOwned,
      priceDisplay: p.priceDisplay,
      originalPriceDisplay: p.originalPriceDisplay || null,
      discountBadge: p.discountBadge || null,
      badge: p.badge,
      image: p.images[0],
      keywords: [
        p.title,
        p.brand,
        p.categoryLabel,
        p.subcategoryLabel,
        p.conditionGrade,
        year,
        cylinder,
        trigger,
        p.shortDescription
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
    };
  });

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8'
    }
  });
};
