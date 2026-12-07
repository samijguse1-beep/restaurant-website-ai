import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MessageCircle,
  Phone,
  Trash2,
  Users,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface ReservationRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  seating: string;
  notes: string;
  createdAt: string;
}

const STORAGE_KEY = 'addis_taste_reservations_v1';

const TIME_SLOTS = [
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
];

const SEATING_OPTIONS = [
  'Main Dining Room',
  'Traditional Mesob Corner',
  'Garden Courtyard',
  'Buna Coffee Lounge',
];

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const ReservationSection: React.FC = () => {
  const minDate = getTodayDateString();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState(minDate);
  const [time, setTime] = useState('7:00 PM');
  const [guests, setGuests] = useState('4');
  const [seating, setSeating] = useState(SEATING_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [latestBooking, setLatestBooking] = useState<ReservationRecord | null>(null);
  const [savedBookings, setSavedBookings] = useState<ReservationRecord[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ReservationRecord[];
        if (Array.isArray(parsed)) {
          setSavedBookings(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persistBookings = (items: ReservationRecord[]) => {
    setSavedBookings(items);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[+\d\s()-]{7,20}$/.test(trimmedPhone)) {
      setErrorMsg('Please enter a valid phone or WhatsApp number (e.g., +251 91 123 4567).');
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address or leave the email field empty.');
      return;
    }
    if (!date || date < minDate) {
      setErrorMsg('Please choose today or a future date for your reservation.');
      return;
    }

    const code = `AT-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: ReservationRecord = {
      id: code,
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      date,
      time,
      guests,
      seating,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    persistBookings([record, ...savedBookings].slice(0, 5));
    setLatestBooking(record);
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
  };

  const handleCancelBooking = (id: string) => {
    const next = savedBookings.filter((b) => b.id !== id);
    persistBookings(next);
    if (latestBooking?.id === id) {
      setLatestBooking(null);
    }
  };

  const buildWhatsAppLink = (booking?: ReservationRecord | null) => {
    const text = booking
      ? `Hello Addis Taste Restaurant! I would like to confirm reservation ${booking.id} for ${booking.guests} guests on ${booking.date} at ${booking.time} (${booking.seating}) under ${booking.name}.`
      : `Hello Addis Taste Restaurant! I would like to inquire about a table reservation in Bole, Addis Ababa.`;
    return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="reserve" className="py-16 sm:py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Table Reservation Form */}
          <div className="lg:col-span-7 bg-white border border-[#E7E0D8] rounded-xl p-6 sm:p-8">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#9B2C1B] mb-2">
              Table Reservations
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1714]">
              Reserve Your Mesob Table
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#544941]">
              Book instantly for lunch, evening dinner, or a traditional Buna coffee ceremony.
              No prepayment required—settle your bill comfortably in person at the restaurant.
            </p>

            {latestBooking ? (
              <div className="mt-7 rounded-xl bg-[#F6F2EC] border border-[#DFD5C8] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#2C5E3B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[#2C5E3B]">
                      Reservation Confirmed · Reference {latestBooking.id}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#1C1714] mt-1">
                      We look forward to welcoming you, {latestBooking.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#4E443C] tabular-nums">
                      {latestBooking.date} at {latestBooking.time} · {latestBooking.guests}{' '}
                      {latestBooking.guests === '1' ? 'Guest' : 'Guests'} ·{' '}
                      {latestBooking.seating}
                    </p>
                    {latestBooking.notes && (
                      <p className="mt-2 text-xs text-[#6E6257]">
                        Note: {latestBooking.notes}
                      </p>
                    )}

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppLink(latestBooking)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1D6B3F] hover:bg-[#165531] rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send Booking on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setLatestBooking(null)}
                        className="px-4 py-2.5 text-sm font-medium text-[#1C1714] bg-white border border-[#D8CEC3] hover:border-[#9B2C1B] rounded-lg transition-colors"
                      >
                        Book Another Table
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-[#FDF2F0] border border-[#E7B5AD] text-sm text-[#8F2414]"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-sm font-medium text-[#1C1714] mb-1.5"
                    >
                      Full Name <span className="text-[#9B2C1B]">*</span>
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Selamawit Tadesse"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DDD4CA] rounded-lg text-[#1C1714] focus:outline-none focus:bg-white focus:border-[#9B2C1B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-sm font-medium text-[#1C1714] mb-1.5"
                    >
                      Phone / WhatsApp <span className="text-[#9B2C1B]">*</span>
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+251 91 123 4567"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DDD4CA] rounded-lg text-[#1C1714] focus:outline-none focus:bg-white focus:border-[#9B2C1B]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-sm font-medium text-[#1C1714] mb-1.5"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#9B2C1B]" />
                        Date
                      </span>
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      required
                      min={minDate}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DDD4CA] rounded-lg text-[#1C1714] tabular-nums focus:outline-none focus:bg-white focus:border-[#9B2C1B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-sm font-medium text-[#1C1714] mb-1.5"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#9B2C1B]" />
                        Time
                      </span>
                    </label>
                    <select
                      id="res-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DDD4CA] rounded-lg text-[#1C1714] tabular-nums focus:outline-none focus:bg-white focus:border-[#9B2C1B]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-sm font-medium text-[#1C1714] mb-1.5"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#9B2C1B]" />
                        Guests
                      </span>
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DDD4CA] rounded-lg text-[#1C1714] tabular-nums focus:outline-none focus:bg-white focus:border-[#9B2C1B]"
                    >
                      {['1', '2', '3', '4', '5', '6', '8', '10', '12+'].map((count) => (
                        <option key={count} value={count}>
                          {count} {count === '1' ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="res-seating"
                      className="block text-sm font-medium text-[#1C1714] mb-1.5"
                    >
                      Seating Preference
                    </label>
                    <select
                      id="res-seating"
                      value={seating}
                      onChange={(e) => setSeating(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DDD4CA] rounded-lg text-[#1C1714] focus:outline-none focus:bg-white focus:border-[#9B2C1B]"
                    >
                      {SEATING_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-sm font-medium text-[#1C1714] mb-1.5"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DDD4CA] rounded-lg text-[#1C1714] focus:outline-none focus:bg-white focus:border-[#9B2C1B]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-notes"
                    className="block text-sm font-medium text-[#1C1714] mb-1.5"
                  >
                    Dietary Notes or Occasion
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Gluten-free 100% teff injera, fasting platter, birthday celebration, or coffee ceremony request..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DDD4CA] rounded-lg text-[#1C1714] focus:outline-none focus:bg-white focus:border-[#9B2C1B]"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#9B2C1B] hover:bg-[#7F2315] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#9B2C1B]"
                  >
                    Confirm Table Reservation
                  </button>

                  <a
                    href={buildWhatsAppLink(null)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#1D6B3F] hover:underline whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Prefer WhatsApp? Message Host Desk
                  </a>
                </div>
              </form>
            )}

            {/* Saved Reservations List */}
            {savedBookings.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[#E7E0D8]">
                <p className="text-xs font-semibold tracking-wide text-[#6E6257] mb-3">
                  Your Recent Table Bookings
                </p>
                <div className="divide-y divide-[#EFEAE3] border border-[#E7E0D8] rounded-lg">
                  {savedBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="px-4 py-3 flex items-center justify-between gap-4 text-sm"
                    >
                      <div>
                        <p className="font-medium text-[#1C1714]">
                          {booking.id} · {booking.name}
                        </p>
                        <p className="text-xs text-[#6E6257] tabular-nums">
                          {booking.date} at {booking.time} · {booking.guests}{' '}
                          {booking.guests === '1' ? 'Guest' : 'Guests'} · {booking.seating}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCancelBooking(booking.id)}
                        aria-label={`Cancel reservation ${booking.id}`}
                        className="p-2 text-[#7D7065] hover:text-[#9B2C1B] rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Contact Information & Direct WhatsApp Panel */}
          <aside
            id="contact"
            className="lg:col-span-5 bg-[#14100E] text-[#FAF8F5] rounded-xl p-6 sm:p-8"
          >
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D9A75A] mb-2">
              Contact Addis Taste
            </p>
            <h3 className="font-display text-3xl font-semibold text-white">
              Speak Directly With Our Bole Host Desk
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#CFC6BA]">
              Planning a group mesob dinner, private family celebration, or same-day table
              request? Reach our team immediately by phone or WhatsApp.
            </p>

            <div className="mt-7 divide-y divide-white/10 border-y border-white/10">
              <div className="py-4 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#D9A75A] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#A89C90]">Landline Reception</p>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="mt-0.5 inline-block text-base font-medium text-white hover:text-[#D9A75A] tabular-nums transition-colors"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <MessageCircle className="w-5 h-5 text-[#4ADE80] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#A89C90]">WhatsApp Reservations & Inquiries</p>
                  <a
                    href={buildWhatsAppLink(null)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-base font-medium text-white hover:text-[#4ADE80] tabular-nums transition-colors"
                  >
                    {RESTAURANT_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#D9A75A] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#A89C90]">Private Dining & Catering Email</p>
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="mt-0.5 inline-block text-base font-medium text-white hover:text-[#D9A75A] transition-colors"
                  >
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <a
                href={buildWhatsAppLink(null)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-white bg-[#1D6B3F] hover:bg-[#175732] rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat With Us on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
