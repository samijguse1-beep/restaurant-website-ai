import React from 'react';
import { IMAGES } from '../data/restaurantData';
import { SmartImage } from './SmartImage';

const PILLARS = [
  {
    index: '01.',
    title: 'Heirloom Teff & Three-Day Fermentation',
    body: 'Every morning begins before dawn baking lacy, tangy injera from stone-milled Ada’a white and red teff, fermented naturally for 72 hours.',
  },
  {
    index: '02.',
    title: 'House-Roasted Berbere & Aged Niter Kibbeh',
    body: 'Our spice room sun-dries Mareko Fana chilies, korarima black cardamom, rue, and fenugreek before simmering clarified butter with wild highland herbs.',
  },
  {
    index: '03.',
    title: 'The Three-Round Jebena Buna Ceremony',
    body: 'After your meal, green Yirgacheffe beans are pan-roasted tableside over embers and poured across Abol, Tona, and Bereka rounds with warm frankincense.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#E7E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Documentary Editorial Image */}
          <div className="lg:col-span-6 relative rounded-xl overflow-hidden bg-[#EFEAE3] min-h-[320px] lg:min-h-[540px]">
            <SmartImage
              src={IMAGES.coffeeCeremony}
              alt="Traditional Ethiopian Buna coffee ceremony poured from a clay jebena pot at Addis Taste Restaurant"
              className="w-full h-full object-cover lg:h-full"
            />
          </div>

          {/* Story & Culinary Craft */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#9B2C1B] mb-3">
                Our Story · Est. in Bole, Addis Ababa
              </p>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] tracking-tight text-[#1C1714]">
                A Table Built Around Gursha and Highland Hospitality
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#4E443C]">
                Founded by Chef Tigist Alemu and her family in Bole Medhanialem, Addis Taste
                Restaurant honors the unhurried rhythm of Ethiopian dining. Here, meals are
                meant to be shared from one woven mesob—tearing warm injera together and
                celebrating the seasons of the Ethiopian highlands.
              </p>

              <div className="mt-8 divide-y divide-[#E7E0D8] border-y border-[#E7E0D8]">
                {PILLARS.map((pillar) => (
                  <div key={pillar.index} className="py-5">
                    <h3 className="font-sans text-base font-semibold text-[#1C1714]">
                      <span className="text-[#9B2C1B] mr-2 tabular-nums">{pillar.index}</span>
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#574D44]">
                      {pillar.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Attributable Local Guest Proof */}
            <figure className="mt-8 pt-6">
              <blockquote className="text-sm sm:text-base italic leading-relaxed text-[#3B322C]">
                “Before discovering Addis Taste, we struggled to find a Bole dining room that
                treated fasting dishes and slow-cooked Doro Wat with equal care. Now it is our
                first stop whenever colleagues fly into Addis Ababa.”
              </blockquote>
              <figcaption className="mt-2.5 text-xs sm:text-sm text-[#6E6257]">
                Dawit Bekele · Architectural Director, Horizon Addis Studio
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
