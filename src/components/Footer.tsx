import React from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#14100E] text-[#CFC6BA] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          <div>
            <p className="font-display text-2xl font-semibold text-white">
              {RESTAURANT_INFO.shortName}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A89C90]">
              Authentic Ethiopian dining, slow-simmered stews, and daily Buna coffee
              ceremonies in Bole, Addis Ababa.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white mb-3">Explore</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  Menu (ETB)
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Food Gallery
                </a>
              </li>
              <li>
                <a href="#reserve" className="hover:text-white transition-colors">
                  Table Reservations
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white mb-3">Location & Hours</p>
            <p className="text-sm text-[#A89C90]">{RESTAURANT_INFO.streetAddress}</p>
            <p className="mt-2 text-sm text-[#CFC6BA] tabular-nums">
              Daily: {RESTAURANT_INFO.hoursDaily}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white mb-3">Direct Contact</p>
            <p className="text-sm tabular-nums">
              <a href={RESTAURANT_INFO.phoneHref} className="hover:text-white transition-colors">
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </p>
            <p className="mt-1.5 text-sm">
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="hover:text-white transition-colors"
              >
                {RESTAURANT_INFO.email}
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#8E8377]">
          <p>
            © {year} {RESTAURANT_INFO.name} · {RESTAURANT_INFO.city}
          </p>
          <p>
            Interactive map powered by Google Maps Platform (subject to{' '}
            <a
              href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#CFC6BA]"
            >
              Google Maps End User Terms
            </a>
            ).
          </p>
        </div>
      </div>
    </footer>
  );
};
