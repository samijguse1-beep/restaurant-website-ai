import React, { useMemo, useState } from 'react';
import { Search, Leaf, X } from 'lucide-react';
import { MENU_ITEMS, MenuCategory } from '../data/restaurantData';
import { SmartImage } from './SmartImage';

type FilterTab = 'All Dishes' | MenuCategory;

const CATEGORIES: FilterTab[] = [
  'All Dishes',
  'Signature Stews',
  'Tibs & Kitfo',
  'Fasting & Vegan',
  'Coffee & Tej',
];

function formatEtb(amount: number): string {
  return `${amount.toLocaleString('en-US')} ETB`;
}

export const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All Dishes');
  const [veganOnly, setVeganOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const featuredItems = useMemo(
    () => MENU_ITEMS.filter((item) => Boolean(item.image)),
    []
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'All Dishes' || item.category === activeCategory;
      const matchesVegan = !veganOnly || Boolean(item.isVegan);
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.amharicName.includes(query);
      return matchesCategory && matchesVegan && matchesQuery;
    });
  }, [activeCategory, veganOnly, searchQuery]);

  return (
    <section id="menu" className="py-16 sm:py-24 bg-[#F3EFEA] border-b border-[#E7E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DED5CB]">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#9B2C1B] mb-2">
              Kitchen Ledger · Prices in Ethiopian Birr (ETB)
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#1C1714]">
              Our Authentic Ethiopian Menu
            </h2>
            <p className="mt-3 text-base text-[#544941]">
              All main dishes are served with fresh 100% highland teff injera. Prices include
              applicable VAT and service hospitality standards.
            </p>
          </div>

          <a
            href="#reserve"
            className="self-start lg:self-end inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#1C1714] bg-white border border-[#D8CEC3] hover:border-[#9B2C1B] hover:text-[#9B2C1B] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Book a Table for Dinner
          </a>
        </div>

        {/* Visual Featured Signatures */}
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {featuredItems.map((dish) => (
            <article
              key={dish.id}
              className="bg-white rounded-xl overflow-hidden border border-[#E7E0D8] flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#221A16]">
                <SmartImage
                  src={dish.image!}
                  alt={`${dish.name} — ${dish.category} at Addis Taste Restaurant`}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-[#1C1714]">
                      {dish.name}
                    </h3>
                    <span className="text-sm font-semibold text-[#9B2C1B] tabular-nums whitespace-nowrap shrink-0">
                      {formatEtb(dish.priceEtb)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#6E6257]">
                    {dish.amharicName} · {dish.tags.join(' · ')}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#544941]">
                    {dish.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Filter Controls */}
        <div className="mt-12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C1B] ${
                    active
                      ? 'bg-[#1C1714] text-white'
                      : 'bg-white text-[#544941] border border-[#E2D9CF] hover:text-[#1C1714] hover:border-[#C9BDB0]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setVeganOnly((prev) => !prev)}
              aria-pressed={veganOnly}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C1B] ${
                veganOnly
                  ? 'bg-[#2C5E3B] text-white border-[#2C5E3B]'
                  : 'bg-white text-[#4E443C] border-[#E2D9CF] hover:border-[#2C5E3B]'
              }`}
            >
              <Leaf className="w-4 h-4" />
              Fasting & Vegan Only
            </button>

            <div className="relative flex-1 sm:flex-initial min-w-[210px]">
              <Search className="w-4 h-4 text-[#7D7065] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes..."
                aria-label="Search menu dishes"
                className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-[#E2D9CF] rounded-lg text-[#1C1714] placeholder:text-[#8A7D72] focus:outline-none focus:border-[#9B2C1B]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear dish search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#7D7065] hover:text-[#1C1714]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Full Menu Ledger */}
        {filteredItems.length === 0 ? (
          <div className="mt-8 bg-white border border-[#E7E0D8] rounded-xl p-10 text-center">
            <p className="font-display text-2xl font-semibold text-[#1C1714]">
              No matching dishes found
            </p>
            <p className="mt-2 text-sm text-[#5E534A]">
              Try clearing your search or switching back to all menu categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All Dishes');
                setVeganOnly(false);
                setSearchQuery('');
              }}
              className="mt-5 px-4 py-2 text-sm font-medium text-white bg-[#9B2C1B] hover:bg-[#7F2315] rounded-lg transition-colors"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 bg-white border border-[#E7E0D8] rounded-xl divide-y divide-[#EFEAE3]">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-8"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1C1714]">
                      {item.name}
                    </h3>
                    <span className="text-xs sm:text-sm text-[#7D7065]">
                      {item.amharicName}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-[#6E6257]">
                    {item.category} · {item.tags.join(' · ')}
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#544941]">
                    {item.description}
                  </p>
                </div>

                <div className="sm:text-right shrink-0">
                  <span className="text-base sm:text-lg font-semibold text-[#9B2C1B] tabular-nums whitespace-nowrap">
                    {formatEtb(item.priceEtb)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
