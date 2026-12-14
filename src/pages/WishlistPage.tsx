import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../utils/formatters';
import ProductImage from '../components/ProductImage';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, moveWishlistToCart } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E8C9AD] mb-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#172335]/60 font-medium mb-1">
            Personal Edit
          </p>
          <h1 className="font-serif text-3xl sm:text-[2.1rem] font-normal text-[#172335]">
            Saved Wishlist
          </h1>
        </div>
        <p className="text-xs text-[#172335]/65 tabular-nums">
          {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-12 text-center max-w-xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-[#E8C9AD]/45 flex items-center justify-center mx-auto mb-4 text-[#172335]">
            <Heart className="w-5 h-5" strokeWidth={1.6} />
          </div>
          <h2 className="font-serif text-2xl text-[#172335] mb-2">Your wishlist is currently empty</h2>
          <p className="text-xs sm:text-sm text-[#172335]/65 mb-6 max-w-md mx-auto">
            Tap the heart icon on any serum, tint, or fragrance to keep your favorites close at hand.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#172335] hover:bg-[#172335]/90 text-[#FAF6F0] text-xs font-medium uppercase tracking-[0.16em] transition-colors"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E8C9AD]" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <article key={product.id} className="flex flex-col">
              <Link
                to={`/product/${product.id}`}
                className="aspect-[4/3] rounded-lg bg-[#E8C9AD]/35 border border-[#E8C9AD] overflow-hidden block"
              >
                <ProductImage
                  src={product.image}
                  alt={product.name}
                  objectPosition={product.imagePosition}
                  fallbackTitle={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <div className="pt-3.5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-[#172335]/60">
                    {product.category} · {product.defaultVolume}
                  </p>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-serif text-[17px] font-medium text-[#172335] mt-0.5 hover:opacity-75 transition-opacity">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-[13px] font-semibold text-[#172335] mt-1.5 tabular-nums">
                    {formatPKR(product.price)}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => moveWishlistToCart(product)}
                    className="flex-1 py-2 px-4 rounded-full bg-[#172335] hover:bg-[#172335]/90 text-[#FAF6F0] text-[11px] font-medium uppercase tracking-[0.12em] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-[#E8C9AD]" />
                    <span>Move to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="w-9 h-9 rounded-full border border-[#E8C9AD] hover:border-[#172335] text-[#172335]/65 hover:text-[#172335] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
