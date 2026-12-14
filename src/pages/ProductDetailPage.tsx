import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Minus, Plus, ShoppingBag, Star, Truck, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { calculateVolumePrice, formatPKR } from '../utils/formatters';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import BrandLogo from '../components/BrandLogo';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const product = useMemo(() => PRODUCTS.find((p) => p.id === id), [id]);

  const [selectedVolume, setSelectedVolume] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVolume(product.defaultVolume);
      setQuantity(1);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-[#172335] mb-3">Product Not Found</h1>
        <p className="text-sm text-[#172335]/65 mb-6">
          The formulation you are looking for may have moved or is currently out of season.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#172335] text-[#FAF6F0] text-xs font-medium uppercase tracking-[0.16em]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Shop</span>
        </Link>
      </div>
    );
  }

  const activeVolume = selectedVolume || product.defaultVolume;
  const activePrice = calculateVolumePrice(product.price, activeVolume, product.defaultVolume);
  const activeOriginalPrice = product.originalPrice
    ? calculateVolumePrice(product.originalPrice, activeVolume, product.defaultVolume)
    : undefined;
  const discountPercent =
    activeOriginalPrice && activeOriginalPrice > activePrice
      ? Math.round(((activeOriginalPrice - activePrice) / activeOriginalPrice) * 100)
      : 0;

  const wishlisted = isInWishlist(product.id);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.featured)
  ).slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#172335]/60 mb-7">
        <Link to="/" className="hover:text-[#172335]">
          Home
        </Link>
        <span>/</span>
        <Link to={`/${product.category.toLowerCase()}`} className="hover:text-[#172335]">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-[#172335] font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 lg:sticky lg:top-24"
        >
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#E8C9AD]/35 border border-[#E8C9AD]">
            <ProductImage
              src={product.image}
              alt={product.name}
              objectPosition={product.imagePosition}
              fallbackTitle={product.name}
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-3 left-3 w-8 h-8 rounded-full bg-[#FAF6F0]/90 backdrop-blur-sm border border-[#E8C9AD] flex items-center justify-center"
            >
              <BrandLogo className="w-4 h-4" color="#172335" />
            </div>
            {product.badge && (
              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#FAF6F0]/92 text-[#172335] text-[10px] font-medium uppercase tracking-[0.08em] border border-[#E8C9AD]">
                {product.badge}
              </span>
            )}
          </div>
        </motion.div>

        <div className="lg:col-span-6 space-y-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#172335]/65 font-medium mb-1.5">
              {product.category}
              {product.skinType ? ` · ${product.skinType}` : ''}
              {product.scentFamily ? ` · ${product.scentFamily}` : ''}
            </p>
            <h1 className="font-serif text-3xl sm:text-[2.1rem] font-normal text-[#172335] leading-tight">
              {product.name}
            </h1>
            <p className="text-sm text-[#172335]/70 mt-1">{product.subtitle}</p>

            <div className="flex items-center gap-2.5 mt-3">
              <div className="flex items-center gap-0.5 text-[#172335]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-3.5 h-3.5 ${
                      star <= Math.round(product.rating) ? 'fill-current' : 'opacity-25'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-[#172335] tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-xs text-[#172335]/60 tabular-nums">
                ({product.reviewsCount} reviews)
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3 pb-5 border-b border-[#E8C9AD]">
            <span className="text-xl font-semibold text-[#172335] tabular-nums">
              {formatPKR(activePrice)}
            </span>
            {activeOriginalPrice && activeOriginalPrice > activePrice && (
              <>
                <span className="text-sm text-[#172335]/45 line-through tabular-nums">
                  {formatPKR(activeOriginalPrice)}
                </span>
                <span className="text-xs font-medium text-[#172335]">
                  Save {discountPercent}%
                </span>
              </>
            )}
          </div>

          <p className="text-sm text-[#172335]/80 leading-relaxed">
            {product.description}
          </p>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#172335]">
                {['Bags', 'Sunglasses', 'Jewellery'].includes(product.category)
                  ? 'Select Size / Variant'
                  : 'Select Volume'}
              </span>
              <span className="text-xs text-[#172335]/60">{activeVolume}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.volumes.map((vol) => {
                const isSelected = activeVolume === vol;
                return (
                  <button
                    key={vol}
                    type="button"
                    onClick={() => setSelectedVolume(vol)}
                    className={`px-4 py-2 rounded-full text-xs font-medium tracking-wider transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#172335] text-[#FAF6F0]'
                        : 'bg-[#FFFFFF] text-[#172335] border border-[#E8C9AD] hover:border-[#172335]'
                    }`}
                  >
                    {vol}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <div className="flex items-center justify-between sm:justify-start bg-[#FFFFFF] border border-[#E8C9AD] rounded-full px-1.5 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#172335] hover:bg-[#E8C9AD]/45 transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-9 text-center text-xs font-semibold text-[#172335] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#172335] hover:bg-[#E8C9AD]/45 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product, activeVolume, quantity)}
              className="flex-1 py-3 px-6 rounded-full bg-[#172335] hover:bg-[#172335]/90 text-[#FAF6F0] text-xs font-medium uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#E8C9AD]" />
              <span>Add to Bag · {formatPKR(activePrice * quantity)}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className={`py-3 px-5 rounded-full border text-xs font-medium uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                wishlisted
                  ? 'bg-[#172335] border-[#172335] text-[#FAF6F0]'
                  : 'bg-[#FFFFFF] border-[#E8C9AD] text-[#172335] hover:border-[#172335]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-current' : ''}`} />
              <span>{wishlisted ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          {product.fragranceNotes && (
            <div className="bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-4 sm:p-5 space-y-2.5">
              <h2 className="font-serif text-lg font-medium text-[#172335]">
                Olfactory Notes Architecture
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <p className="uppercase tracking-[0.15em] text-[#172335]/60 font-medium mb-1">
                    Top Notes
                  </p>
                  <p className="text-[#172335]/85 leading-relaxed">
                    {product.fragranceNotes.top.join(' · ')}
                  </p>
                </div>
                <div>
                  <p className="uppercase tracking-[0.15em] text-[#172335]/60 font-medium mb-1">
                    Heart Notes
                  </p>
                  <p className="text-[#172335]/85 leading-relaxed">
                    {product.fragranceNotes.heart.join(' · ')}
                  </p>
                </div>
                <div>
                  <p className="uppercase tracking-[0.15em] text-[#172335]/60 font-medium mb-1">
                    Base Notes
                  </p>
                  <p className="text-[#172335]/85 leading-relaxed">
                    {product.fragranceNotes.base.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-4 sm:p-5 space-y-1.5">
            <h2 className="font-serif text-lg font-medium text-[#172335]">
              {['Bags', 'Sunglasses', 'Jewellery'].includes(product.category)
                ? 'Materials & Craftsmanship'
                : 'Key Botanical Ingredients'}
            </h2>
            <p className="text-xs sm:text-[13px] text-[#172335]/70 leading-relaxed">
              {product.ingredients.join(' · ')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#172335]/80">
            <div className="flex items-center gap-2.5 bg-[#E8C9AD]/35 rounded-lg px-3.5 py-2.5 border border-[#E8C9AD]">
              <Truck className="w-4 h-4 text-[#172335] shrink-0" />
              <span>Nationwide COD · Free over Rs. 5,000</span>
            </div>
            <div className="flex items-center gap-2.5 bg-[#E8C9AD]/35 rounded-lg px-3.5 py-2.5 border border-[#E8C9AD]">
              <ShieldCheck className="w-4 h-4 text-[#172335] shrink-0" />
              <span>
                {['Bags', 'Sunglasses', 'Jewellery'].includes(product.category)
                  ? 'Quality inspected · 30-day easy returns'
                  : 'Dermatologically tested · Cruelty-free'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-14 sm:mt-16 pt-10 border-t border-[#E8C9AD]">
        <div className="flex items-center justify-between mb-7">
          <h2 className="font-serif text-2xl font-normal text-[#172335]">
            You May Also Like
          </h2>
          <Link
            to="/shop"
            className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#172335] hover:opacity-70"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {relatedProducts.map((item, idx) => (
            <ProductCard key={item.id} product={item} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
}
