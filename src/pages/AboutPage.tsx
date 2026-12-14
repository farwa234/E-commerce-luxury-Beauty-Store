import { Link } from 'react-router-dom';
import { ArrowRight, Droplets, Leaf, Sparkles } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/products';

const PILLARS = [
  {
    icon: Droplets,
    number: '01.',
    title: 'Slow Botanical Extraction',
    body: 'We cold-press wild rosehip, Kashmiri saffron, and white lotus hydrosols in measured small batches so active antioxidants remain intact without synthetic stabilizers.',
  },
  {
    icon: Leaf,
    number: '02.',
    title: 'Apothecary Glass Vessels',
    body: 'Every serum elixir and Eau de Parfum is housed in recyclable heavy glass rather than single-use plastic, preserving potency under warm sunlit shelves.',
  },
  {
    icon: Sparkles,
    number: '03.',
    title: 'Cruelty-Free & Transparent',
    body: 'Dermatologically tested across humid coastal and dry northern climates in Pakistan. Zero parabens, zero mineral oil fillers, and zero animal testing.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-[#E8C9AD]/35 border-b border-[#E8C9AD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#172335]/65 font-medium">
              Our Philosophy
            </p>
            <h1 className="font-serif text-3xl sm:text-[2.25rem] font-normal text-[#172335] leading-snug">
              Quiet Rituals in Warm Sand &amp; Botanical Glass
            </h1>
            <p className="text-sm text-[#172335]/75 leading-relaxed max-w-lg">
              Born from an appreciation for unhurried apothecary craftsmanship, our atelier pairs
              time-honored South Asian botanicals—saffron, damask rose, sandalwood, and khus
              vetiver—with modern dermatological lipid science.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-lg overflow-hidden border border-[#E8C9AD]">
              <img
                src={STUDIO_IMAGES.skincareBodyBalm}
                alt="Editorial botanical skincare essence and midnight ceramic balm on travertine marble"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="max-w-xl mb-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#172335]/65 font-medium mb-1.5">
            Formulation Ethos
          </p>
          <h2 className="font-serif text-2xl sm:text-[1.75rem] font-normal text-[#172335]">
            Measured Ingredients, Honest Vessels
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                className="bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-full bg-[#E8C9AD]/45 flex items-center justify-center text-[#172335]">
                  <Icon className="w-4 h-4" strokeWidth={1.65} />
                </div>
                <h3 className="font-serif text-xl font-medium text-[#172335]">
                  {pillar.number} {pillar.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#172335]/70 leading-relaxed">{pillar.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#E8C9AD]/35 border-t border-[#E8C9AD] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 aspect-[4/3] rounded-lg overflow-hidden border border-[#E8C9AD]">
            <img
              src={STUDIO_IMAGES.skincareCreamDuo}
              alt="Porcelain botanical cleanser and cream jar on travertine block"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#172335]/65 font-medium">
              Crafted for Pakistan
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#172335]">
              From Our Studio to Every Doorstep Nationwide
            </h2>
            <p className="text-sm text-[#172335]/75 leading-relaxed max-w-lg">
              Whether you are in Karachi, Lahore, Islamabad, Multan, or Peshawar, every parcel is
              insulated in corrugated craft board and dispatched within 24 hours—with seamless Cash
              on Delivery and dedicated human support.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#172335] hover:bg-[#172335]/90 text-[#FAF6F0] text-[11px] font-medium uppercase tracking-[0.16em] transition-colors"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E8C9AD]" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#172335]/30 hover:border-[#172335] text-[#172335] text-[11px] font-medium uppercase tracking-[0.16em] transition-colors"
              >
                <span>Contact Concierge</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
