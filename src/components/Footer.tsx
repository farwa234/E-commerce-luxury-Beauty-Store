import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useStore();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    showToast('Subscribed to Newsletter', 'First access to new arrivals and seasonal offers.', 'info');
  };

  return (
    <footer className="bg-[#172335] text-[#FAF6F0]">
      {/* Newsletter Top Band matching reference */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-10 sm:py-12 border-b border-[#FAF6F0]/10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-md">
            <h3 className="font-serif text-2xl sm:text-[1.75rem] font-normal text-[#FAF6F0]">
              Join Our <span className="italic">Newsletter</span>
            </h3>
            <p className="text-xs text-[#FAF6F0]/70">
              Be the first to know about new arrivals and exclusive seasonal offers across Pakistan.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="w-full max-w-md bg-[#FAF6F0] rounded-full p-1 flex items-center"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder="Your email address"
              aria-label="Email address for newsletter"
              className="flex-1 min-w-0 bg-transparent px-4 py-2 text-xs sm:text-sm text-[#172335] placeholder:text-[#172335]/45 focus:outline-none"
            />
            <button
              type="submit"
              className="px-6 py-2 rounded-full bg-[#E8C9AD] hover:bg-[#E8C9AD]/90 text-[#172335] text-xs font-medium transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              {subscribed ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Subscribed</span>
                </>
              ) : (
                <span>Subscribe</span>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Compact Links Row */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-[#FAF6F0]/70">
        <div className="flex items-center gap-3">
          <BrandLogo className="w-6 h-6" color="#E8C9AD" />
          <span>© {new Date().getFullYear()} Timeless Elegance Atelier · Pakistan COD</span>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5">
          <Link to="/beauty" className="hover:text-[#E8C9AD] transition-colors">
            Beauty
          </Link>
          <Link to="/skincare" className="hover:text-[#E8C9AD] transition-colors">
            Skincare
          </Link>
          <Link to="/fragrance" className="hover:text-[#E8C9AD] transition-colors">
            Fragrance
          </Link>
          <Link to="/bags" className="hover:text-[#E8C9AD] transition-colors">
            Bags
          </Link>
          <Link to="/sunglasses" className="hover:text-[#E8C9AD] transition-colors">
            Sunglasses
          </Link>
          <Link to="/jewellery" className="hover:text-[#E8C9AD] transition-colors">
            Jewellery
          </Link>
          <Link to="/shop" className="hover:text-[#E8C9AD] transition-colors">
            Shop All
          </Link>
          <Link to="/about" className="hover:text-[#E8C9AD] transition-colors">
            About
          </Link>
          <Link to="/contact" className="hover:text-[#E8C9AD] transition-colors">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
