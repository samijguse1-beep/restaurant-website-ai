import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { SmartImage } from './SmartImage';

const HIGHLIGHTS = [
  { label: '100% Highland Teff', detail: '72-hour natural fermentation daily' },
  { label: 'Buna Coffee Ritual', detail: 'Fresh Yirgacheffe roasted tableside' },
  { label: '24+ Heritage Recipes', detail: 'Stews, sizzling tibs & vegan platters' },
  { label: 'Bole, Addis Ababa', detail: `Open daily ${RESTAURANT_INFO.hoursDaily}` },
];

export const HeroSection: React.FC = () => {
  return (
    <section id="top" className="bg-[#14100E] text-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D9A75A] mb-4">
                Bole Medhanialem · Addis Ababa, Ethiopia
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#FAF8F5] max-w-xl">
                The Warmth of Addis Ababa at One Shared Table
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#D8CFC4] max-w-lg">
                Slow-simmered berbere stews, charcoal-seared shekla tibs, vibrant fasting
                platters, and freshly roasted Yirgacheffe coffee—crafted each morning in the
                heart of Bole.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#reserve"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#9B2C1B] hover:bg-[#B23421] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A75A]"
                >
                  Reserve a Table
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#menu"
                  className="inline-flex items-center gap-1.5 py-2.5 text-sm font-medium text-[#FAF8F5] hover:text-[#D9A75A] underline underline-offset-4 decoration-[#D9A75A]/60 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Explore Menu & ETB Prices
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#BDB2A6]">
              <span>Serving Lunch & Dinner Daily</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{RESTAURANT_INFO.hoursDaily}</span>
            </div>
          </div>

          {/* Dominant 16:9 Visual Focal Carrier */}
          <div className="lg:col-span-7 relative rounded-xl overflow-hidden bg-[#221A16] min-h-[280px] sm:min-h-[380px] lg:min-h-[460px]">
            <SmartImage
              src={IMAGES.heroFeast}
              alt="Traditional Ethiopian feast on teff injera inside a woven mesob basket at Addis Taste Restaurant"
              className="w-full h-full object-cover lg:h-full"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#14100E]/85 via-[#14100E]/20 to-transparent pointer-events-none"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#D9A75A]">
                  Communal Mesob Experience
                </p>
                <p className="font-display text-xl sm:text-2xl font-semibold text-white">
                  Royal Doro Wat, Kitfo & Seasonal Fasting Platters
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Hospitality Strip Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-sm font-semibold text-[#FAF8F5]">{item.label}</p>
              <p className="text-sm text-[#B7ABA0]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
