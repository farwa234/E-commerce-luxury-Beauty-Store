import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { formatPKR } from '../utils/formatters';
import ProductImage from './ProductImage';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
    setQuery('');
  }, [isSearchOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.subtitle.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.ingredients.some((i) => i.toLowerCase().includes(trimmed))
    ).slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate(`/shop${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#172335]/40 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-20 px-4"
          onClick={() => setIsSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search Products"
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl bg-[#FAF6F0] rounded-xl border border-[#E8C9AD] shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3 px-5 py-3.5 border-b border-[#E8C9AD]/70 bg-[#FFFFFF]"
            >
              <Search className="w-4 h-4 text-[#172335] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search handbags, sunglasses, serums, parfum..."
                className="w-full bg-transparent text-sm text-[#172335] placeholder:text-[#172335]/45 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs text-[#172335]/60 hover:text-[#172335] px-2 py-1"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#172335]/70 hover:text-[#172335] hover:bg-[#E8C9AD]/45 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>

            <div className="p-5 max-h-[65vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-medium tracking-[0.15em] uppercase text-[#172335]/60">
                  {query.trim() ? `Matches (${results.length})` : 'Popular Essentials'}
                </span>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#172335] hover:opacity-75 transition-opacity cursor-pointer"
                >
                  <span>View all in Shop</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {results.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-serif text-lg text-[#172335] mb-1">
                    No items matched “{query}”
                  </p>
                  <p className="text-xs text-[#172335]/65">
                    Try searching for handbag, sunglasses, saffron, or oud.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {results.map((product, idx) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.04 }}
                    >
                      <Link
                        to={`/product/${product.id}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center gap-3 p-2.5 rounded-lg bg-[#FFFFFF] hover:bg-[#E8C9AD]/30 border border-[#E8C9AD]/60 transition-colors group"
                      >
                        <div className="w-14 h-14 rounded-md overflow-hidden shrink-0 bg-[#E8C9AD]/35">
                          <ProductImage
                            src={product.image}
                            alt={product.name}
                            objectPosition={product.imagePosition}
                            fallbackTitle={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] tracking-[0.14em] uppercase text-[#172335]/55">
                            {product.category}
                          </p>
                          <h4 className="font-serif text-sm font-medium text-[#172335] truncate">
                            {product.name}
                          </h4>
                          <p className="text-xs font-semibold text-[#172335] tabular-nums">
                            {formatPKR(product.price)}
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
