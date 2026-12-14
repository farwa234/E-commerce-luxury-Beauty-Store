import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { ProductBadge, ProductCategory, SortOption } from '../types';
import { formatPKR } from '../utils/formatters';

const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Beauty',
  'Skincare',
  'Fragrance',
  'Bags',
  'Sunglasses',
  'Jewellery',
];
const BADGES: Array<'All' | ProductBadge> = ['All', 'New', 'Best Seller', 'Trending', 'Sale'];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialBadge = (searchParams.get('badge') as ProductBadge | null) || 'All';

  const [search, setSearch] = useState(initialQuery);
  const [category, setCategory] = useState<'All' | ProductCategory>('All');
  const [badge, setBadge] = useState<'All' | ProductBadge>(
    BADGES.includes(initialBadge) ? initialBadge : 'All'
  );
  const [maxPrice, setMaxPrice] = useState<number>(12000);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    const q = searchParams.get('q') || '';
    const b = (searchParams.get('badge') as ProductBadge | null) || 'All';
    setSearch(q);
    setBadge(BADGES.includes(b) ? b : 'All');
  }, [searchParams]);

  const categoryCounts = useMemo(
    () => ({
      All: PRODUCTS.length,
      Beauty: PRODUCTS.filter((p) => p.category === 'Beauty').length,
      Skincare: PRODUCTS.filter((p) => p.category === 'Skincare').length,
      Fragrance: PRODUCTS.filter((p) => p.category === 'Fragrance').length,
      Bags: PRODUCTS.filter((p) => p.category === 'Bags').length,
      Sunglasses: PRODUCTS.filter((p) => p.category === 'Sunglasses').length,
      Jewellery: PRODUCTS.filter((p) => p.category === 'Jewellery').length,
    }),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (category !== 'All' && product.category !== category) return false;
      if (badge !== 'All' && product.badge !== badge) return false;
      if (product.price > maxPrice) return false;
      if (q) {
        const hay = `${product.name} ${product.subtitle} ${product.category} ${product.ingredients.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'newest') sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    return sorted;
  }, [search, category, badge, maxPrice, sortBy]);

  const resetAll = () => {
    setSearch('');
    setCategory('All');
    setBadge('All');
    setMaxPrice(12000);
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="max-w-xl mb-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#172335]/65 font-medium mb-1.5">
          Complete Boutique Store · {PRODUCTS.length} Unique Items
        </p>
        <h1 className="font-serif text-3xl sm:text-[2.1rem] font-normal text-[#172335] tracking-[0.02em]">
          Shop All <span className="italic">Collections</span>
        </h1>
        <p className="text-sm text-[#172335]/70 mt-2">
          Curated handbags, sunglasses, jewellery, beauty, skincare, and fine fragrances—each piece one-of-a-kind and shipped nationwide across Pakistan.
        </p>
      </div>

      <div className="bg-[#FFFFFF] rounded-xl border border-[#E8C9AD] p-4 sm:p-5 mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#172335]/55 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search handbags, sunglasses, serum, oud, watch..."
              className="w-full pl-10 pr-9 py-2 rounded-full bg-[#FAF6F0] border border-[#E8C9AD] text-xs sm:text-sm text-[#172335] placeholder:text-[#172335]/45 focus:outline-none focus:border-[#172335]"
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setSearchParams({});
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#172335]/60 hover:text-[#172335]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="md:col-span-4 flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs text-[#172335]">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#172335]/60">Max Price</span>
              <span className="font-medium tabular-nums">{formatPKR(maxPrice)}</span>
            </div>
            <input
              type="range"
              min={2000}
              max={12000}
              step={250}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              aria-label="Maximum price in PKR"
              className="w-full accent-[#172335] cursor-pointer"
            />
          </div>

          <div className="md:col-span-3 flex items-center justify-end gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#172335]/60 shrink-0" />
            <select
              aria-label="Sort catalog"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full md:w-auto px-3.5 py-2 rounded-full bg-[#FAF6F0] border border-[#E8C9AD] text-xs font-medium text-[#172335] focus:outline-none focus:border-[#172335]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-3.5 border-t border-[#E8C9AD]/55">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#172335]/60 mr-1">
              Category
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-[#172335] text-[#FAF6F0]'
                    : 'bg-[#FAF6F0] text-[#172335] hover:bg-[#E8C9AD]/45'
                }`}
              >
                {cat} ({categoryCounts[cat]})
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#172335]/60 mr-1">
              Edit
            </span>
            {BADGES.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBadge(b)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  badge === b
                    ? 'bg-[#172335] text-[#FAF6F0]'
                    : 'bg-[#FAF6F0] text-[#172335] hover:bg-[#E8C9AD]/45'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6 text-xs text-[#172335]/65">
        <span>
          Showing <strong className="text-[#172335] font-medium tabular-nums">{filteredProducts.length}</strong> of{' '}
          <span className="tabular-nums">{PRODUCTS.length}</span> unique items
        </span>
        {(search || category !== 'All' || badge !== 'All' || maxPrice < 12000) && (
          <button
            type="button"
            onClick={resetAll}
            className="text-[#172335] font-medium underline underline-offset-4 cursor-pointer"
          >
            Reset all filters
          </button>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-[#FFFFFF] rounded-xl border border-[#E8C9AD] p-12 text-center">
          <h2 className="font-serif text-2xl text-[#172335] mb-2">No matching items found</h2>
          <p className="text-xs text-[#172335]/65 mb-5">
            Try raising your maximum price filter or clearing your search terms.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="px-6 py-2.5 rounded-full bg-[#172335] hover:bg-[#172335]/90 text-[#FAF6F0] text-xs font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {filteredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}
