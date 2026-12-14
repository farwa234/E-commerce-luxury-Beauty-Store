import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, X, Gift } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import BrandLogo from './BrandLogo';
import { useStore } from '../context/StoreContext';

const LEFT_NAV_ITEMS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Beauty', to: '/beauty' },
  { label: 'Skincare', to: '/skincare' },
  { label: 'Fragrance', to: '/fragrance' },
  { label: 'Bags', to: '/bags' },
  { label: 'Sunglasses', to: '/sunglasses' },
  { label: 'Jewellery', to: '/jewellery' },
];

export default function Navbar() {
  const { cartCount, wishlistCount, setIsSearchOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      {/* Top Midnight Ink Announcement Bar */}
      <div className="bg-[#172335] text-[#FAF6F0] text-[11px] px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between">
        <div className="hidden md:block w-36" />
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-center gap-2 mx-auto md:mx-0 truncate"
        >
          <Gift className="w-3.5 h-3.5 text-[#E8C9AD] shrink-0" strokeWidth={1.6} />
          <span className="truncate tracking-[0.02em]">
            Free Shipping on Orders Above Rs. 5,000 <span className="opacity-45 mx-1.5">|</span> 30 Days Easy Returns
          </span>
        </motion.div>
        <div className="hidden md:flex items-center gap-3 text-[11px] text-[#FAF6F0]/85 shrink-0">
          <Link to="/checkout" className="hover:text-[#E8C9AD] transition-colors whitespace-nowrap">
            Track Order
          </Link>
          <span className="opacity-40">|</span>
          <Link to="/contact" className="hover:text-[#E8C9AD] transition-colors whitespace-nowrap">
            Contact
          </Link>
        </div>
      </div>

      {/* Main Porcelain Header */}
      <div className="bg-[#FAF6F0]/95 backdrop-blur-md text-[#172335] border-b border-[#E8C9AD]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-5 flex-1"
          >
            {LEFT_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 text-xs font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#172335] font-semibold'
                      : 'text-[#172335]/75 hover:text-[#172335]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navActiveUnderline"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#172335]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full text-[#172335] hover:bg-[#E8C9AD]/40 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Center Brand Logo */}
          <Link
            to="/"
            aria-label="Timeless Elegance Home"
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172335] rounded px-2 py-1"
          >
            <span className="hidden sm:block w-10 h-px bg-[#172335]/20" />
            <motion.div
              whileHover={{ rotate: 45, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            >
              <BrandLogo className="w-7 h-7" color="#172335" />
            </motion.div>
            <span className="hidden sm:block w-10 h-px bg-[#172335]/20" />
          </Link>

          {/* Right Action Icons */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-2 flex-1">
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open product search"
              className="w-9 h-9 flex items-center justify-center rounded-full text-[#172335]/85 hover:text-[#172335] hover:bg-[#E8C9AD]/40 transition-colors cursor-pointer"
            >
              <Search className="w-[17px] h-[17px]" strokeWidth={1.65} />
            </motion.button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount} saved items)`}
              className="relative w-9 h-9 flex items-center justify-center rounded-full text-[#172335]/85 hover:text-[#172335] hover:bg-[#E8C9AD]/40 transition-colors"
            >
              <Heart className="w-[17px] h-[17px]" strokeWidth={1.65} />
              <AnimatePresence>
                {wishlistCount > 0 && (
                  <motion.span
                    key={wishlistCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                    className="absolute top-1 right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#172335] text-[#FAF6F0] text-[9px] font-medium flex items-center justify-center tabular-nums leading-none"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            <Link
              to="/cart"
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative w-9 h-9 flex items-center justify-center rounded-full text-[#172335]/85 hover:text-[#172335] hover:bg-[#E8C9AD]/40 transition-colors"
            >
              <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={1.65} />
              <motion.span
                key={cartCount}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 18 }}
                className="absolute top-1 right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#172335] text-[#FAF6F0] text-[9px] font-medium flex items-center justify-center tabular-nums leading-none"
              >
                {cartCount}
              </motion.span>
            </Link>
          </div>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-[#FAF6F0] border-b border-[#E8C9AD]"
          >
            <div className="px-6 py-4 space-y-1">
              {[...LEFT_NAV_ITEMS, { label: 'About', to: '/about' }, { label: 'Contact', to: '/contact' }].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-2.5 text-xs font-medium tracking-[0.06em] border-b border-[#E8C9AD]/45 last:border-b-0 ${
                      isActive ? 'text-[#172335] font-semibold' : 'text-[#172335]/75'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
