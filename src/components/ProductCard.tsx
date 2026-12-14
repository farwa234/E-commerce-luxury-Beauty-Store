import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart, ShoppingCart, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { formatPKR } from '../utils/formatters';
import { useStore } from '../context/StoreContext';
import ProductImage from './ProductImage';
import BrandLogo from './BrandLogo';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const wishlisted = isInWishlist(product.id);

  const handleAdd = () => {
    addToCart(product, product.defaultVolume, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: Math.min((index % 5) * 0.06, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -5 }}
      className="group bg-[#FAF6F0] rounded-xl border border-[#E8C9AD]/75 p-2.5 flex flex-col transition-shadow duration-300 hover:shadow-[0_14px_28px_-14px_rgba(23,35,53,0.22)]"
    >
      {/* Clean Studio Image Frame */}
      <div className="relative aspect-[4/3] rounded-lg bg-[#E8C9AD]/25 overflow-hidden">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <ProductImage
            src={product.image}
            alt={product.name}
            objectPosition={product.imagePosition}
            fallbackTitle={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
          />
        </Link>

        {/* Subtle Brand Monogram Stamp */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2 w-6 h-6 rounded-full bg-[#FAF6F0]/88 backdrop-blur-sm border border-[#E8C9AD]/70 flex items-center justify-center pointer-events-none transition-transform duration-300 group-hover:scale-110"
        >
          <BrandLogo className="w-3.5 h-3.5" color="#172335" />
        </div>

        {/* Single Sale/New Tag (if present) */}
        {product.badge && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#FAF6F0]/90 text-[#172335] text-[10px] font-medium tracking-wide pointer-events-none border border-[#E8C9AD]/70">
            {product.badge}
          </span>
        )}

        {/* Top-Right Heart Toggle */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.82 }}
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            wishlisted
              ? 'bg-[#172335] text-[#FAF6F0]'
              : 'bg-[#FAF6F0]/85 text-[#172335]/75 hover:bg-[#FAF6F0] hover:text-[#172335]'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-current' : ''}`} strokeWidth={1.7} />
        </motion.button>
      </div>

      {/* Centered Boutique Details */}
      <div className="pt-3 pb-1 px-1 flex-1 flex flex-col items-center text-center justify-between gap-2">
        <div className="w-full">
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="text-[13px] font-medium text-[#172335] leading-snug line-clamp-1 group-hover:opacity-75 transition-opacity">
              {product.name}
            </h3>
          </Link>

          <div className="flex items-baseline justify-center gap-1.5 mt-1">
            <span className="text-[13px] font-semibold text-[#172335] tabular-nums">
              {formatPKR(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[11px] text-[#172335]/45 line-through tabular-nums">
                {formatPKR(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center justify-center gap-1 mt-1 text-[11px] text-[#172335]/75 tabular-nums">
            <Star className="w-3 h-3 fill-[#172335] text-[#172335]" />
            <span className="font-medium">{product.rating.toFixed(1)}</span>
            <span className="text-[#172335]/50">({product.reviewsCount})</span>
          </div>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleAdd}
          className="w-full mt-1 py-2 px-3 rounded-full bg-[#172335] hover:bg-[#172335]/90 text-[#FAF6F0] text-[11px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          {justAdded ? (
            <>
              <Check className="w-3 h-3 text-[#E8C9AD]" strokeWidth={2.2} />
              <span>Added to Cart</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-3 h-3 text-[#E8C9AD]" strokeWidth={1.8} />
              <span>Add to Cart</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.article>
  );
}
