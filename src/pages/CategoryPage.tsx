import { useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, STUDIO_IMAGES } from '../data/products';
import { ProductCategory, ScentFamily, SkinTypeTag, SortOption } from '../types';

interface CategoryPageProps {
  category: ProductCategory;
}

const CATEGORY_META: Record<
  ProductCategory,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    bannerImage: string;
    bgClass: string;
  }
> = {
  Beauty: {
    eyebrow: 'Complexion & Luminosity · 5 Signature Pieces',
    title: 'Beauty Collection',
    subtitle:
      'Breathable silk foundations, velvet matte lip crèmes, wild honey lip oils, and neutral eye palettes.',
    bannerImage: STUDIO_IMAGES.beautyFoundation,
    bgClass: 'bg-[#E8C9AD]/35',
  },
  Skincare: {
    eyebrow: 'Cold-Pressed Botanicals · 5 Signature Pieces',
    title: 'Botanical Skincare',
    subtitle:
      'Saffron radiance serums, ceramide barrier creams, botanical cleansers, and overnight recovery balms.',
    bannerImage: STUDIO_IMAGES.skincareCreamDuo,
    bgClass: 'bg-[#E8C9AD]/45',
  },
  Fragrance: {
    eyebrow: 'Artisanal Extraits & Parfums · 5 Signature Pieces',
    title: 'Fine Fragrances',
    subtitle:
      'High-concentration Eau de Parfums anchored in warm amber, midnight oud, damask rose, and white jasmine.',
    bannerImage: STUDIO_IMAGES.fragranceMidnightOud,
    bgClass: 'bg-[#E8C9AD]/55',
  },
  Bags: {
    eyebrow: 'Full-Grain Leather & Satin · 5 Signature Pieces',
    title: 'Handbags & Clutches',
    subtitle:
      'Structured quilted top-handles, calfskin saddle crossbodies, warm-sand totes, and pleated evening clutches.',
    bannerImage: STUDIO_IMAGES.bagQuiltedHandbag,
    bgClass: 'bg-[#E8C9AD]/40',
  },
  Sunglasses: {
    eyebrow: 'Italian Acetate & Titanium · 5 Signature Pieces',
    title: 'Luxury Eyewear',
    subtitle:
      'Classic tortoiseshell aviators, sculpted midnight cat-eye frames, and featherlight UV400 wire-rim shades.',
    bannerImage: STUDIO_IMAGES.glassesClassicGold,
    bgClass: 'bg-[#E8C9AD]/35',
  },
  Jewellery: {
    eyebrow: '18k Gold Vermeil, Silk & Timepieces · 5 Signature Pieces',
    title: 'Jewellery & Accessories',
    subtitle:
      'Minimal sculpted bangles, mulberry silk scarves, freshwater pearl hoops, necklaces, and midnight-dial watches.',
    bannerImage: STUDIO_IMAGES.jewelleryWatch,
    bgClass: 'bg-[#E8C9AD]/45',
  },
};

const SKIN_FILTERS: Array<'All' | SkinTypeTag> = [
  'All',
  'Hydrating',
  'Calming',
  'Radiance',
  'All Skin Types',
];

const SCENT_FILTERS: Array<'All' | ScentFamily> = [
  'All',
  'Amber & Oud',
  'Floral',
  'Woody',
  'Fresh',
];

export default function CategoryPage({ category }: CategoryPageProps) {
  const meta = CATEGORY_META[category];
  const [skinFilter, setSkinFilter] = useState<'All' | SkinTypeTag>('All');
  const [scentFilter, setScentFilter] = useState<'All' | ScentFamily>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const items = useMemo(() => {
    let list = PRODUCTS.filter((p) => p.category === category);

    if (category === 'Skincare' && skinFilter !== 'All') {
      list = list.filter((p) => p.skinType === skinFilter);
    }

    if (category === 'Fragrance' && scentFilter !== 'All') {
      list = list.filter((p) => p.scentFamily === scentFilter);
    }

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'newest') sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    return sorted;
  }, [category, skinFilter, scentFilter, sortBy]);

  return (
    <div>
      <section className={`${meta.bgClass} border-b border-[#E8C9AD]`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#172335]/65 font-medium">
              {meta.eyebrow}
            </p>
            <h1 className="font-serif text-3xl sm:text-[2.2rem] font-normal text-[#172335] tracking-[0.02em]">
              {meta.title}
            </h1>
            <p className="text-sm text-[#172335]/75 max-w-lg leading-relaxed">
              {meta.subtitle}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#E8C9AD]">
              <img
                src={meta.bannerImage}
                alt={meta.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E8C9AD] mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {category === 'Skincare' &&
              SKIN_FILTERS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSkinFilter(tag)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    skinFilter === tag
                      ? 'bg-[#172335] text-[#FAF6F0]'
                      : 'bg-[#FFFFFF] text-[#172335] border border-[#E8C9AD] hover:border-[#172335]'
                  }`}
                >
                  {tag}
                </button>
              ))}

            {category === 'Fragrance' &&
              SCENT_FILTERS.map((family) => (
                <button
                  key={family}
                  type="button"
                  onClick={() => setScentFilter(family)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    scentFilter === family
                      ? 'bg-[#172335] text-[#FAF6F0]'
                      : 'bg-[#FFFFFF] text-[#172335] border border-[#E8C9AD] hover:border-[#172335]'
                  }`}
                >
                  {family}
                </button>
              ))}

            {category !== 'Skincare' && category !== 'Fragrance' && (
              <span className="text-xs text-[#172335]/65">
                Showing {items.length} unique curated {category.toLowerCase()} pieces
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#172335]/65 uppercase tracking-[0.14em]">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Sort</span>
            </span>
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8C9AD] text-xs font-medium text-[#172335] focus:outline-none focus:border-[#172335]"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="bg-[#FFFFFF] rounded-xl border border-[#E8C9AD] p-10 text-center">
            <p className="font-serif text-xl text-[#172335] mb-2">No products match this filter</p>
            <button
              type="button"
              onClick={() => {
                setSkinFilter('All');
                setScentFilter('All');
              }}
              className="mt-2 px-5 py-2 rounded-full bg-[#172335] text-[#FAF6F0] text-xs font-medium uppercase tracking-[0.14em]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {items.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
