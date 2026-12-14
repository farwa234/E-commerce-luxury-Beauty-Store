import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Banknote,
  Building2,
  CheckCircle2,
  MailCheck,
  PackageCheck,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PAKISTAN_CITIES } from '../data/products';
import { sendOrderConfirmationEmail } from '../services/emailService';
import { CustomerDetails, OrderDetails, PaymentMethod } from '../types';
import {
  formatPakistanPhone,
  formatPKR,
  generateOrderId,
  validatePakistanPhone,
} from '../utils/formatters';
import ProductImage from '../components/ProductImage';

export default function CheckoutPage() {
  const { cart, cartSubtotal, shippingFee, cartTotal, recordOrder, showToast } = useStore();

  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    email: '',
    phone: '',
    city: 'Lahore',
    address: '',
    landmark: '',
    orderNotes: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerDetails, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderDetails | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof CustomerDetails, string>> = {};
    if (!customer.fullName.trim() || customer.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!customer.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      nextErrors.email = 'Please enter a valid email address for your order receipt.';
    }
    if (!validatePakistanPhone(customer.phone)) {
      nextErrors.phone = 'Enter a valid Pakistan mobile number (e.g. 0300-1234567).';
    }
    if (!customer.city.trim()) {
      nextErrors.city = 'Please select your delivery city.';
    }
    if (!customer.address.trim() || customer.address.trim().length < 8) {
      nextErrors.address = 'Please enter your complete street address & house/flat number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!validate()) {
      showToast('Please check your delivery details', 'Highlight missing fields below.', 'error');
      return;
    }

    setSubmitting(true);
    const orderId = generateOrderId();

    const draftOrder: OrderDetails = {
      orderId,
      createdAt: new Date().toISOString(),
      customer: {
        ...customer,
        fullName: customer.fullName.trim(),
        email: customer.email.trim(),
        phone: formatPakistanPhone(customer.phone.trim()),
        address: customer.address.trim(),
        landmark: customer.landmark?.trim(),
        orderNotes: customer.orderNotes?.trim(),
      },
      paymentMethod,
      items: [...cart],
      subtotal: cartSubtotal,
      shippingFee,
      total: cartTotal,
      emailDispatched: false,
      emailMode: 'simulated',
    };

    const emailResult = await sendOrderConfirmationEmail(draftOrder);

    const finalizedOrder: OrderDetails = {
      ...draftOrder,
      emailDispatched: emailResult.success,
      emailMode: emailResult.mode,
    };

    recordOrder(finalizedOrder);
    setConfirmedOrder(finalizedOrder);
    setSubmitting(false);
    showToast(`Order ${orderId} Confirmed`, emailResult.message, 'cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-6 sm:p-9 space-y-6">
          <div className="text-center space-y-2 pb-5 border-b border-[#E8C9AD]/60">
            <div className="w-11 h-11 rounded-full bg-[#E8C9AD]/45 text-[#172335] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" strokeWidth={1.75} />
            </div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#172335]/65 font-medium">
              Order Confirmed — Preparing Shipment
            </p>
            <h1 className="font-serif text-3xl font-normal text-[#172335]">
              Thank You, {confirmedOrder.customer.fullName}
            </h1>
            <p className="text-xs text-[#172335]/65">
              Order Reference:{' '}
              <strong className="text-[#172335] font-semibold tabular-nums">
                {confirmedOrder.orderId}
              </strong>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-lg bg-[#FAF6F0] border border-[#E8C9AD] p-4 flex items-start gap-3">
              <MailCheck className="w-4 h-4 text-[#172335] shrink-0 mt-0.5" />
              <div className="text-xs space-y-0.5">
                <p className="font-medium text-[#172335]">Order Email Dispatched</p>
                <p className="text-[#172335]/65 leading-relaxed">
                  Receipt sent to <strong>{confirmedOrder.customer.email}</strong>
                  {confirmedOrder.emailMode === 'simulated' ? ' (confirmation preview logged).' : '.'}
                </p>
              </div>
            </div>
            <div className="rounded-lg bg-[#FAF6F0] border border-[#E8C9AD] p-4 flex items-start gap-3">
              <Truck className="w-4 h-4 text-[#172335] shrink-0 mt-0.5" />
              <div className="text-xs space-y-0.5">
                <p className="font-medium text-[#172335]">Estimated Delivery: 2–4 Working Days</p>
                <p className="text-[#172335]/65 leading-relaxed">
                  Dispatching to {confirmedOrder.customer.city} ·{' '}
                  {confirmedOrder.paymentMethod === 'COD'
                    ? 'Cash on Delivery'
                    : 'Bank Transfer / Raast'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-[13px]">
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#172335]/60 font-medium">
                Delivery Destination
              </p>
              <p className="font-medium text-[#172335]">{confirmedOrder.customer.fullName}</p>
              <p className="text-[#172335]/80">{confirmedOrder.customer.phone}</p>
              <p className="text-[#172335]/80 leading-relaxed">
                {confirmedOrder.customer.address}
                {confirmedOrder.customer.landmark ? `, ${confirmedOrder.customer.landmark}` : ''}
                , {confirmedOrder.customer.city}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#172335]/60 font-medium">
                Payment Method
              </p>
              <p className="font-medium text-[#172335]">
                {confirmedOrder.paymentMethod === 'COD'
                  ? 'Cash on Delivery (COD)'
                  : 'Bank Transfer / Raast / EasyPaisa'}
              </p>
              <p className="text-xs text-[#172335]/65 leading-relaxed">
                {confirmedOrder.paymentMethod === 'COD'
                  ? `Please keep ${formatPKR(confirmedOrder.total)} ready in cash upon rider arrival.`
                  : `Reference ${confirmedOrder.orderId} when sending transfer confirmation.`}
              </p>
            </div>
          </div>

          <div className="border-t border-[#E8C9AD]/60 pt-4 space-y-2.5">
            <h2 className="font-serif text-lg font-medium text-[#172335]">Order Receipt</h2>
            <div className="divide-y divide-[#E8C9AD]/50">
              {confirmedOrder.items.map((item) => (
                <div
                  key={`${item.productId}-${item.volume}`}
                  className="py-2.5 flex items-center justify-between gap-4 text-xs sm:text-[13px]"
                >
                  <div>
                    <p className="font-medium text-[#172335]">{item.product.name}</p>
                    <p className="text-[11px] text-[#172335]/60">
                      {item.volume} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-medium text-[#172335] tabular-nums">
                    {formatPKR(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2.5 border-t border-[#E8C9AD]/60 space-y-1.5 text-xs sm:text-[13px]">
              <div className="flex justify-between text-[#172335]/65">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPKR(confirmedOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#172335]/65">
                <span>Shipping</span>
                <span className="tabular-nums">
                  {confirmedOrder.shippingFee === 0 ? 'FREE' : formatPKR(confirmedOrder.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#172335] pt-2 border-t border-[#E8C9AD]/60">
                <span>Grand Total</span>
                <span className="tabular-nums">{formatPKR(confirmedOrder.total)}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/shop"
              className="px-6 py-2.5 rounded-full bg-[#172335] hover:bg-[#172335]/90 text-[#FAF6F0] text-[11px] font-medium uppercase tracking-[0.16em] transition-colors"
            >
              Continue Shopping
            </Link>
            <Link
              to="/"
              className="px-6 py-2.5 rounded-full border border-[#E8C9AD] hover:border-[#172335] text-[#172335] text-[11px] font-medium uppercase tracking-[0.16em] transition-colors"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <PackageCheck className="w-8 h-8 text-[#172335] mx-auto mb-3" />
        <h1 className="font-serif text-3xl text-[#172335] mb-2">Nothing in your bag yet</h1>
        <p className="text-xs sm:text-sm text-[#172335]/65 mb-6">
          Add skincare or fragrance essentials to your bag before checking out.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#172335] text-[#FAF6F0] text-[11px] font-medium uppercase tracking-[0.16em]"
        >
          <span>Shop Collection</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <Link
        to="/cart"
        className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#172335]/65 hover:text-[#172335] mb-5"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Bag</span>
      </Link>

      <h1 className="font-serif text-3xl sm:text-[2.1rem] font-normal text-[#172335] mb-7">
        Checkout &amp; Delivery
      </h1>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <section className="bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-5 sm:p-7 space-y-4">
            <h2 className="font-serif text-xl font-medium text-[#172335]">
              01. Recipient &amp; Delivery Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#172335] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  placeholder="Ayesha Siddiqui"
                  className="w-full px-3.5 py-2 rounded-md bg-[#FAF6F0] border border-[#E8C9AD] text-sm text-[#172335] focus:outline-none focus:border-[#172335]"
                />
                {errors.fullName && (
                  <p className="text-xs text-[#172335] mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#172335] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  placeholder="ayesha@example.com"
                  className="w-full px-3.5 py-2 rounded-md bg-[#FAF6F0] border border-[#E8C9AD] text-sm text-[#172335] focus:outline-none focus:border-[#172335]"
                />
                {errors.email && <p className="text-xs text-[#172335] mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#172335] mb-1.5">
                  Mobile / WhatsApp *
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={customer.phone}
                  onChange={(e) =>
                    setCustomer({ ...customer, phone: formatPakistanPhone(e.target.value) })
                  }
                  placeholder="0300-1234567"
                  className="w-full px-3.5 py-2 rounded-md bg-[#FAF6F0] border border-[#E8C9AD] text-sm text-[#172335] tabular-nums focus:outline-none focus:border-[#172335]"
                />
                {errors.phone && <p className="text-xs text-[#172335] mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="city" className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#172335] mb-1.5">
                  City *
                </label>
                <select
                  id="city"
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-md bg-[#FAF6F0] border border-[#E8C9AD] text-sm text-[#172335] focus:outline-none focus:border-[#172335]"
                >
                  {PAKISTAN_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                {errors.city && <p className="text-xs text-[#172335] mt-1">{errors.city}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="address" className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#172335] mb-1.5">
                Complete Street Address *
              </label>
              <input
                id="address"
                type="text"
                required
                value={customer.address}
                onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                placeholder="House 14-B, Street 7, Phase 5, DHA"
                className="w-full px-3.5 py-2 rounded-md bg-[#FAF6F0] border border-[#E8C9AD] text-sm text-[#172335] focus:outline-none focus:border-[#172335]"
              />
              {errors.address && <p className="text-xs text-[#172335] mt-1">{errors.address}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="landmark" className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#172335] mb-1.5">
                  Nearest Landmark (Optional)
                </label>
                <input
                  id="landmark"
                  type="text"
                  value={customer.landmark}
                  onChange={(e) => setCustomer({ ...customer, landmark: e.target.value })}
                  placeholder="Opposite Central Park"
                  className="w-full px-3.5 py-2 rounded-md bg-[#FAF6F0] border border-[#E8C9AD] text-sm text-[#172335] focus:outline-none focus:border-[#172335]"
                />
              </div>

              <div>
                <label htmlFor="orderNotes" className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#172335] mb-1.5">
                  Order Notes (Optional)
                </label>
                <input
                  id="orderNotes"
                  type="text"
                  value={customer.orderNotes}
                  onChange={(e) => setCustomer({ ...customer, orderNotes: e.target.value })}
                  placeholder="Call before delivery / Gift wrap"
                  className="w-full px-3.5 py-2 rounded-md bg-[#FAF6F0] border border-[#E8C9AD] text-sm text-[#172335] focus:outline-none focus:border-[#172335]"
                />
              </div>
            </div>
          </section>

          <section className="bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-5 sm:p-7 space-y-4">
            <h2 className="font-serif text-xl font-medium text-[#172335]">
              02. Payment Method
            </h2>

            <div className="space-y-3">
              <label
                className={`flex items-start gap-3.5 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                  paymentMethod === 'COD'
                    ? 'bg-[#E8C9AD]/25 border-[#172335]'
                    : 'bg-[#FAF6F0]/60 border-[#E8C9AD] hover:border-[#172335]/60'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'COD'}
                  onChange={() => setPaymentMethod('COD')}
                  className="mt-1 accent-[#172335]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-2 font-medium text-[13px] text-[#172335]">
                      <Banknote className="w-4 h-4 text-[#172335]" />
                      <span>Cash on Delivery (COD)</span>
                    </span>
                    <span className="text-[11px] text-[#172335]/70">
                      Pay cash upon delivery at your doorstep
                    </span>
                  </div>
                  <p className="text-xs text-[#172335]/65 mt-1">
                    No advance charges. Verify parcel seal and settle total amount in PKR with the courier.
                  </p>
                </div>
              </label>

              <label
                className={`flex items-start gap-3.5 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                  paymentMethod === 'Bank Transfer'
                    ? 'bg-[#E8C9AD]/25 border-[#172335]'
                    : 'bg-[#FAF6F0]/60 border-[#E8C9AD] hover:border-[#172335]/60'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'Bank Transfer'}
                  onChange={() => setPaymentMethod('Bank Transfer')}
                  className="mt-1 accent-[#172335]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 font-medium text-[13px] text-[#172335]">
                    <Building2 className="w-4 h-4 text-[#172335]" />
                    <span>Bank Transfer / Raast / EasyPaisa</span>
                  </div>
                  <p className="text-xs text-[#172335]/65 mt-1">
                    Instant settlement via IBAN, Raast ID, or mobile wallet.
                  </p>
                </div>
              </label>
            </div>

            {paymentMethod === 'Bank Transfer' && (
              <div className="rounded-lg bg-[#E8C9AD]/35 text-[#172335] border border-[#E8C9AD] p-4 space-y-2 text-xs">
                <p className="uppercase tracking-[0.16em] text-[#172335] font-semibold">
                  Transfer Account Details
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <p className="text-[#172335]/65">Bank &amp; Account Title</p>
                    <p className="font-medium text-[13px]">Meezan Bank · Botanical Atelier</p>
                  </div>
                  <div>
                    <p className="text-[#172335]/65">IBAN / Raast ID</p>
                    <p className="font-medium text-[13px] tabular-nums">PK42 MEZN 0002 1801 0492 8810</p>
                  </div>
                  <div>
                    <p className="text-[#172335]/65">EasyPaisa Wallet</p>
                    <p className="font-medium text-[13px] tabular-nums">0300-8451920</p>
                  </div>
                  <div>
                    <p className="text-[#172335]/65">Verification</p>
                    <p className="text-[#172335]/85">Include your Order ID in transfer remarks.</p>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>

        <aside className="lg:col-span-5 bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-5 sm:p-7 space-y-4 lg:sticky lg:top-24">
          <h2 className="font-serif text-xl font-medium text-[#172335] pb-2.5 border-b border-[#E8C9AD]/60">
            Order Review ({cart.reduce((s, i) => s + i.quantity, 0)} items)
          </h2>

          <div className="divide-y divide-[#E8C9AD]/45 max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.volume}`}
                className="py-2.5 flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-md overflow-hidden bg-[#E8C9AD]/35 shrink-0">
                  <ProductImage
                    src={item.product.image}
                    alt={item.product.name}
                    objectPosition={item.product.imagePosition}
                    fallbackTitle={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-[15px] font-medium text-[#172335] truncate">
                    {item.product.name}
                  </p>
                  <p className="text-[11px] text-[#172335]/60">
                    {item.volume} · Qty {item.quantity}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#172335] tabular-nums">
                  {formatPKR(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E8C9AD]/60 space-y-2 text-xs sm:text-[13px]">
            <div className="flex justify-between">
              <span className="text-[#172335]/65">Subtotal</span>
              <span className="font-medium text-[#172335] tabular-nums">
                {formatPKR(cartSubtotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#172335]/65">Nationwide Delivery</span>
              <span className="font-medium text-[#172335] tabular-nums">
                {shippingFee === 0 ? 'FREE' : formatPKR(shippingFee)}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-2.5 border-t border-[#E8C9AD]/60">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#172335]">
                Grand Total
              </span>
              <span className="text-lg font-semibold text-[#172335] tabular-nums">
                {formatPKR(cartTotal)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 px-6 rounded-full bg-[#172335] hover:bg-[#172335]/90 disabled:opacity-65 text-[#FAF6F0] text-[11px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer"
          >
            {submitting ? 'Confirming Order...' : `Place Order · ${formatPKR(cartTotal)}`}
          </button>

          <p className="text-[11px] text-center text-[#172335]/60 leading-relaxed">
            Upon placing your order, an automated confirmation receipt with your Order ID will be
            sent directly to your email address.
          </p>
        </aside>
      </form>
    </div>
  );
}
