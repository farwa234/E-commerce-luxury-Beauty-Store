import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { STUDIO_IMAGES } from '../data/products';

interface HeroSlide {
  id: string;
  index: string;
  kicker: string;
  titleLine1: string;
  titleItalic: string;
  subtitle: string;
  ctaLabel: string;
  ctaTo: string;
  image: string;
  objectPosition: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'elevate-everyday',
    index: '01',
    kicker: 'TIMELESS ELEGANCE',
    titleLine1: 'Elevate Your',
    titleItalic: 'Everyday',
    subtitle: 'Discover luxury handbags, eyewear, beauty, skincare, and timeless fragrances.',
    ctaLabel: 'Shop the Collection',
    ctaTo: '/shop',
    image: '/assets/aistudio/Gemini_Generated_Image__2__f3a89477.jpeg',
    objectPosition: 'right center',
  },
  {
    id: 'luxury-leather-eyewear',
    index: '02',
    kicker: 'CURATED ACCESSORIES',
    titleLine1: 'Signature Bags',
    titleItalic: '& Eyewear',
    subtitle: 'Handcrafted leather silhouettes, UV400 frames, and 18k gold accents.',
    ctaLabel: 'Explore Bags',
    ctaTo: '/bags',
    image: STUDIO_IMAGES.bagQuiltedHandbag,
    objectPosition: 'right center',
  },
  {
    id: 'botanical-beauty-parfum',
    index: '03',
    kicker: 'ARTISANAL ESSENTIALS',
    titleLine1: 'Beauty, Glow',
    titleItalic: '& Parfum',
    subtitle: 'Cold-pressed skincare actives and long-wearing fine fragrances.',
    ctaLabel: 'Explore Skincare',
    ctaTo: '/skincare',
    image: STUDIO_IMAGES.skincareCreamDuo,
    objectPosition: 'right center',
  },
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured Editorial Showcase"
      className="relative w-full overflow-hidden bg-[#F3E7DA] border-b border-[#E8C9AD]/60 min-h-[430px] sm:min-h-[490px] lg:min-h-[530px] flex items-stretch"
    >
      {/* Full-Width Hero Background Showcase with gentle editorial breathing zoom */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <motion.img
            src={current.image}
            alt={`${current.titleLine1} ${current.titleItalic}`}
            referrerPolicy="no-referrer"
            style={{ objectPosition: current.objectPosition }}
            initial={{ scale: 1.06 }}
            animate={{ scale: [1.02, 1.06, 1.02] }}
            transition={{
              scale: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F4E7DA]/92 via-[#F4E7DA]/55 to-transparent lg:from-[#F4E7DA]/50 lg:via-transparent lg:to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Subtle floating ambient glow orb */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.18, 0.34, 0.18], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-24 top-1/4 w-72 h-72 rounded-full bg-[#E8C9AD]/40 blur-3xl"
      />

      {/* Foreground Editorial Copy matching reference */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-12 py-12 sm:py-16 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="my-auto max-w-md"
          >
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.18em' }}
              animate={{ opacity: 1, letterSpacing: '0.24em' }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="text-[11px] uppercase text-[#172335]/80 font-medium mb-3"
            >
              {current.kicker}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="font-serif text-4xl sm:text-[2.9rem] lg:text-[3.25rem] font-normal text-[#172335] leading-[1.06] tracking-[-0.01em] mb-4"
            >
              {current.titleLine1}
              <br />
              <span className="italic font-normal">{current.titleItalic}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="text-[13px] sm:text-sm text-[#172335]/80 leading-relaxed max-w-xs mb-7"
            >
              {current.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block"
            >
              <Link
                to={current.ctaTo}
                className="group inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#172335] hover:bg-[#172335]/90 text-[#FAF6F0] text-xs font-medium tracking-[0.04em] transition-colors shadow-sm whitespace-nowrap shrink-0"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E8C9AD] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom-Left Slide Index 01 02 03 ——— */}
        <div className="flex items-center gap-3 pt-8">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${slide.index}`}
                className="relative flex items-center gap-2 cursor-pointer"
              >
                <span
                  className={`text-[11px] tabular-nums transition-colors ${
                    isActive
                      ? 'font-semibold text-[#172335]'
                      : 'text-[#172335]/45 hover:text-[#172335]/85'
                  }`}
                >
                  {slide.index}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="heroActiveLine"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="w-8 h-px bg-[#172335]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
