import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  formatPKR,
  FREE_SHIPPING_THRESHOLD,
} from '../utils/formatters';
import ProductImage from '../components/ProductImage';

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    shippingFee,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  const amountRemainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const freeShippingProgress = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E8C9AD] mb-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#172335]/60 font-medium mb-1">
            Your Selection
          </p>
          <h1 className="font-serif text-3xl sm:text-[2.1rem] font-normal text-[#172335]">
            Shopping Bag
          </h1>
        </div>
        <p className="text-xs text-[#172335]/65 tabular-nums">
          {cartCount} {cartCount === 1 ? 'item' : 'items'}
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-12 text-center max-w-xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-[#E8C9AD]/45 flex items-center justify-center mx-auto mb-4 text-[#172335]">
            <ShoppingBag className="w-5 h-5" strokeWidth={1.6} />
          </div>
          <h2 className="font-serif text-2xl text-[#172335] mb-2">Your shopping bag is empty</h2>
          <p className="text-xs sm:text-sm text-[#172335]/65 mb-6 max-w-md mx-auto">
            Discover our cold-pressed botanical serums, luminous tints, and small-batch fragrances
            with nationwide Cash on Delivery across Pakistan.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#172335] hover:bg-[#172335]/90 text-[#FAF6F0] text-xs font-medium uppercase tracking-[0.16em] transition-colors"
          >
            <span>Browse Collection</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E8C9AD]" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-4 sm:p-5">
              <div className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#172335] mb-2">
                <Truck className="w-4 h-4 text-[#172335] shrink-0" />
                {amountRemainingForFreeShipping > 0 ? (
                  <span>
                    Add <strong className="font-semibold tabular-nums">{formatPKR(amountRemainingForFreeShipping)}</strong> more for{' '}
                    <strong className="font-semibold">Free Nationwide Delivery</strong>
                  </span>
                ) : (
                  <span className="font-medium text-[#172335]">
                    Your order qualifies for Free Nationwide Delivery across Pakistan.
                  </span>
                )}
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#E8C9AD]/45 overflow-hidden">
                <div
                  className="h-full bg-[#172335] transition-all duration-300"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.volume}`}
                className="bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"
              >
                <Link
                  to={`/product/${item.product.id}`}
                  className="w-full sm:w-24 aspect-[4/3] sm:aspect-square rounded-md overflow-hidden bg-[#E8C9AD]/35 shrink-0"
                >
                  <ProductImage
                    src={item.product.image}
                    alt={item.product.name}
                    objectPosition={item.product.imagePosition}
                    fallbackTitle={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.15em] text-[#172335]/60">
                    {item.product.category} · {item.volume}
                  </p>
                  <Link to={`/product/${item.product.id}`}>
                    <h3 className="font-serif text-lg font-medium text-[#172335] hover:opacity-75 transition-opacity">
                      {item.product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-[#172335]/65 mt-0.5">{item.product.subtitle}</p>
                  <p className="text-xs font-medium text-[#172335] mt-1.5 tabular-nums">
                    {formatPKR(item.unitPrice)} each
                  </p>
                </div>

                <div className="flex items-center justify-between w-full sm:w-auto sm:flex-col sm:items-end gap-3">
                  <div className="flex items-center bg-[#FAF6F0] border border-[#E8C9AD] rounded-full px-1 py-0.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.productId, item.volume, item.quantity - 1)
                      }
                      aria-label={`Decrease ${item.product.name} quantity`}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-[#172335] hover:bg-[#E8C9AD]/45 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-7 text-center text-xs font-semibold text-[#172335] tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.productId, item.volume, item.quantity + 1)
                      }
                      aria-label={`Increase ${item.product.name} quantity`}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-[#172335] hover:bg-[#E8C9AD]/45 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-semibold text-[#172335] tabular-nums">
                      {formatPKR(item.unitPrice * item.quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.volume)}
                      aria-label={`Remove ${item.product.name}`}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-[#172335]/55 hover:text-[#172335] hover:bg-[#E8C9AD]/45 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4 bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-5 sm:p-6 space-y-4 lg:sticky lg:top-24">
            <h2 className="font-serif text-xl font-medium text-[#172335] pb-2.5 border-b border-[#E8C9AD]/60">
              Order Summary
            </h2>

            <div className="space-y-2.5 text-xs sm:text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[#172335]/65">Subtotal</span>
                <span className="font-medium text-[#172335] tabular-nums">
                  {formatPKR(cartSubtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#172335]/65">Nationwide Delivery</span>
                <span className="font-medium text-[#172335] tabular-nums">
                  {shippingFee === 0 ? 'FREE' : formatPKR(shippingFee)}
                </span>
              </div>
              <p className="text-[11px] text-[#172335]/60">
                Standard delivery Rs. 250 · Free on orders above Rs. 5,000.
              </p>
            </div>

            <div className="pt-3 border-t border-[#E8C9AD]/60 flex items-baseline justify-between">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#172335]">
                Estimated Total
              </span>
              <span className="text-lg font-semibold text-[#172335] tabular-nums">
                {formatPKR(cartTotal)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="w-full py-3 px-5 rounded-full bg-[#172335] hover:bg-[#172335]/90 text-[#FAF6F0] text-[11px] font-medium uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#E8C9AD]" />
            </Link>

            <Link
              to="/shop"
              className="block text-center text-xs text-[#172335]/65 hover:text-[#172335] underline underline-offset-4"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
