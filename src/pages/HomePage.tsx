import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Droplets,
  Gem,
  Glasses,
  Headphones,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  SprayCan,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import HeroCarousel from '../components/HeroCarousel';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, STUDIO_IMAGES } from '../data/products';

const CATEGORY_ICONS = [
  { label: 'Beauty', icon: Sparkles, to: '/beauty' },
  { label: 'Skincare', icon: Droplets, to: '/skincare' },
  { label: 'Fragrance', icon: SprayCan, to: '/fragrance' },
  { label: 'Bags', icon: ShoppingBag, to: '/bags' },
  { label: 'Sunglasses', icon: Glasses, to: '/sunglasses' },
  { label: 'Jewellery', icon: Gem, to: '/jewellery' },
];

const TRUST_STRIP = [
  { icon: Truck, title: 'Free Shipping', subtitle: 'On Orders Rs. 5,000+' },
  { icon: ShieldCheck, title: 'Cash on Delivery', subtitle: '100% Nationwide COD' },
  { icon: Headphones, title: '24/7 Support', subtitle: "We're Here to Help" },
  { icon: RefreshCw, title: 'Easy Returns', subtitle: '30-Day Hassle-Free' },
];

export default function HomePage() {
  const bestSellers = PRODUCTS.filter((p) => p.featured).slice(0, 5);

  return (
    <div>
      {/* 1. Reference-Matched Animated Hero Section */}
      <HeroCarousel />

      {/* 2. Animated 6-Category Store Icon Strip */}
      <section aria-label="Browse Categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="grid grid-cols-3 sm:grid-cols-6 divide-x divide-[#E8C9AD]/70">
          {CATEGORY_ICONS.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
              >
                <Link
                  to={cat.to}
                  className="group flex flex-col items-center justify-center py-3 px-2 gap-2 text-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.12, rotate: 4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="w-11 h-11 rounded-full bg-[#E8C9AD]/45 flex items-center justify-center text-[#172335] group-hover:bg-[#E8C9AD]/90 transition-colors"
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.6} />
                  </motion.div>
                  <span className="text-xs font-medium text-[#172335] group-hover:opacity-75 transition-opacity">
                    {cat.label}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. Dual Promotional Split Banners with directional entrance & hover sheen */}
      <section aria-label="Curated Highlights" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* Left Dark Midnight Ink Watch Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="group relative rounded-xl overflow-hidden bg-[#172335] text-[#FAF6F0] min-h-[240px] sm:min-h-[260px] flex items-center shadow-sm hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={STUDIO_IMAGES.bannerWatch}
              alt="Luxury gold and midnight-navy timepiece on dark silk"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-right opacity-95 transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#172335] via-[#172335]/85 to-transparent" />

            <div className="relative z-10 p-7 sm:p-9 max-w-xs space-y-3">
              <h2 className="font-serif text-3xl font-normal leading-[1.08] text-[#FAF6F0]">
                Luxury
                <br />
                <span className="italic">in Every Detail</span>
              </h2>
              <p className="text-xs text-[#FAF6F0]/80 leading-relaxed">
                Premium Quality. Unmatched Style.
              </p>
              <div className="pt-2">
                <Link
                  to="/jewellery"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#E8C9AD] hover:bg-[#FAF6F0] text-[#172335] text-xs font-medium transition-colors"
                >
                  <span>Explore More</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Warm Sand Gift Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="group relative rounded-xl overflow-hidden bg-[#E8C9AD]/55 text-[#172335] min-h-[240px] sm:min-h-[260px] flex items-center border border-[#E8C9AD] shadow-sm hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={STUDIO_IMAGES.bannerGiftBox}
              alt="Ivory satin-ribbon luxury gift box"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#EFE3D5] via-[#EFE3D5]/88 to-transparent" />

            <div className="relative z-10 p-7 sm:p-9 max-w-xs space-y-3">
              <h2 className="font-serif text-3xl font-normal leading-[1.05] text-[#172335]">
                <span className="text-xl block">Up to</span>
                50% OFF
              </h2>
              <p className="text-xs text-[#172335]/80 leading-relaxed">
                On Selected Beauty, Bags &amp; Parfum
              </p>
              <div className="pt-2">
                <Link
                  to="/shop?badge=Sale"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#172335] hover:bg-[#172335]/90 text-[#FAF6F0] text-xs font-medium transition-colors"
                >
                  <span>Shop Sale</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E8C9AD] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Best Sellers 5-Column Section */}
      <section aria-label="Best Sellers" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex items-center gap-5 mb-7">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex-1 h-px bg-[#E8C9AD] origin-right"
          />
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="font-serif text-2xl sm:text-[1.75rem] font-normal text-[#172335] whitespace-nowrap"
          >
            Best Sellers
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex-1 h-px bg-[#E8C9AD] origin-left"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {bestSellers.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="text-center mt-8"
        >
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 px-7 py-2.5 rounded-full border border-[#172335]/30 hover:bg-[#172335] hover:text-[#FAF6F0] text-[#172335] text-xs font-medium tracking-[0.06em] transition-colors"
          >
            <span>Explore Complete Store ({PRODUCTS.length} Unique Items)</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </section>

      {/* 5. 4-Column Trust Strip with staggered reveal */}
      <section aria-label="Store Guarantees" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="rounded-xl bg-[#E8C9AD]/45 border border-[#E8C9AD] py-5 px-4 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#172335]/12"
        >
          {TRUST_STRIP.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -2 }}
                className="flex items-center justify-center gap-3 py-3 lg:py-1 px-4"
              >
                <Icon className="w-5 h-5 text-[#172335] shrink-0" strokeWidth={1.6} />
                <div>
                  <p className="text-xs font-semibold text-[#172335]">{item.title}</p>
                  <p className="text-[11px] text-[#172335]/70">{item.subtitle}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>
    </div>
  );
}
