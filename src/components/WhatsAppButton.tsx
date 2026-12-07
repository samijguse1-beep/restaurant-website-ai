import React from 'react';
import { MessageCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const WhatsAppButton: React.FC = () => {
  const href = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Addis Taste Restaurant! I would like to inquire about dining or reserving a table.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Addis Taste Restaurant on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 h-12 px-4 sm:px-5 rounded-full bg-[#1D6B3F] hover:bg-[#165531] text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D6B3F]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="text-sm font-semibold whitespace-nowrap hidden sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
};
