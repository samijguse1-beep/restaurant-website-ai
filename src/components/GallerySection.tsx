import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/restaurantData';
import { SmartImage } from './SmartImage';

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#E7E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E7E0D8]">
          <div>
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#9B2C1B] mb-2">
              Food & Atmosphere Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#1C1714]">
              From the Mesob to Our Bole Dining Room
            </h2>
          </div>
          <p className="text-sm text-[#5E534A] max-w-sm">
            Select any photograph to inspect dishes, traditional pottery vessels, and evening
            dining scenes up close.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {GALLERY_PHOTOS.map((photo, index) => {
            const colSpan =
              photo.span === 'wide' ? 'md:col-span-2 lg:col-span-2' : 'lg:col-span-1';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${photo.title} in lightbox`}
                className={`group relative text-left rounded-xl overflow-hidden bg-[#221A16] border border-[#E7E0D8] h-72 sm:h-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C1B] ${colSpan}`}
              >
                <SmartImage
                  src={photo.src}
                  alt={photo.title}
                  objectPosition={photo.objectPosition}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#14100E]/85 via-[#14100E]/20 to-transparent"
                />
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg bg-[#14100E]/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                  <Expand className="w-4 h-4" />
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xs font-medium text-[#D9A75A]">{photo.category}</p>
                  <p className="font-display text-xl font-semibold text-white">
                    {photo.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#14100E]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#1D1714] border border-white/10 rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <p className="text-xs text-[#D9A75A]">{activePhoto.category}</p>
                <h3 className="font-display text-xl font-semibold text-white">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo viewer"
                className="w-10 h-10 rounded-lg text-[#D8CFC4] hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black aspect-[16/10] max-h-[70vh] flex items-center justify-center overflow-hidden">
              <SmartImage
                src={activePhoto.src}
                alt={activePhoto.title}
                objectPosition={activePhoto.objectPosition}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                  )
                }
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#14100E]/80 text-white hover:bg-[#9B2C1B] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length)
                }
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#14100E]/80 text-white hover:bg-[#9B2C1B] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm text-[#D8CFC4]">
              <p>{activePhoto.caption}</p>
              <span className="text-xs text-[#9E9286] tabular-nums shrink-0">
                {selectedIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
