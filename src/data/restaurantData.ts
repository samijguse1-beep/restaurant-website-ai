export type MenuCategory =
  | 'Signature Stews'
  | 'Tibs & Kitfo'
  | 'Fasting & Vegan'
  | 'Coffee & Tej';

export interface MenuItem {
  id: string;
  name: string;
  amharicName: string;
  category: MenuCategory;
  priceEtb: number;
  description: string;
  tags: string[];
  isVegan?: boolean;
  isSpicy?: boolean;
  image?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: string;
  objectPosition?: string;
  span?: 'wide' | 'tall' | 'standard';
}

export const RESTAURANT_INFO = {
  name: 'Addis Taste Restaurant',
  shortName: 'Addis Taste',
  neighborhood: 'Bole Medhanialem, Bole Road',
  city: 'Addis Ababa, Ethiopia',
  streetAddress: 'Cameroon Street, 150m East of Bole Medhanialem Cathedral, Bole Sub-City, Addis Ababa',
  phoneDisplay: '+251 11 667 8942',
  phoneHref: 'tel:+251116678942',
  whatsappNumber: '251911234567',
  whatsappDisplay: '+251 91 123 4567',
  email: 'reservations@addistaste.et',
  hoursDaily: '11:30 AM – 11:00 PM',
  coffeeCeremonyHours: '2:00 PM – 8:30 PM Daily',
  coordinates: { lat: 8.9974, lng: 38.7892 },
};

export const IMAGES = {
  heroFeast: '/src/assets/images/hero_ethiopian_feast_1796685528407.jpg',
  coffeeCeremony: '/src/assets/images/about_coffee_ceremony_1796685528309.jpg',
  doroWat: '/src/assets/images/dish_doro_wat_1796685528203.jpg',
  sheklaTibs: '/src/assets/images/dish_shekla_tibs_1796685528509.jpg',
  beyaynetu: '/src/assets/images/dish_beyaynetu_platter_1796685529561.jpg',
  diningRoom: '/src/assets/images/interior_addis_dining_1796685529624.jpg',
};

export const MENU_ITEMS: MenuItem[] = [
  // Signature Stews
  {
    id: 'doro-wat',
    name: 'Royal Doro Wat',
    amharicName: 'ዶሮ ወጥ',
    category: 'Signature Stews',
    priceEtb: 980,
    description:
      'Free-range chicken drumstick and braised egg slow-simmered for six hours with caramelized red onions, house berbere, and spiced niter kibbeh over 100% white teff injera.',
    tags: ['House Signature', 'Medium-Spicy', 'Served with Ayib'],
    isSpicy: true,
    image: IMAGES.doroWat,
  },
  {
    id: 'key-wat',
    name: 'Kay Sega Wat',
    amharicName: 'ቀይ ስጋ ወጥ',
    category: 'Signature Stews',
    priceEtb: 840,
    description:
      'Tender highland beef simmered in sun-dried berbere chili paste, korarima black cardamom, and clarified herb butter.',
    tags: ['Traditional Stew', 'Spicy'],
    isSpicy: true,
  },
  {
    id: 'alicha-beg',
    name: 'Yebeg Alicha Wat',
    amharicName: 'የበግ አልጫ ወጥ',
    category: 'Signature Stews',
    priceEtb: 890,
    description:
      'Mild, aromatic highland lamb stew gently cooked with fresh turmeric, ginger root, garlic, and sweet green peppers.',
    tags: ['Mild & Aromatic', 'Lamb'],
  },
  {
    id: 'addis-mahberawi',
    name: 'Addis Taste Grand Mahberawi',
    amharicName: 'ማህበራዊ ገበታ',
    category: 'Signature Stews',
    priceEtb: 1950,
    description:
      'A communal mesob feast for two to three guests: Doro Wat, Kitfo, Derek Tibs, Ayib cottage cheese, Gomen, and Misir Wot on double teff injera.',
    tags: ['For Sharing (2–3)', 'House Signature'],
    isSpicy: true,
  },

  // Tibs & Kitfo
  {
    id: 'shekla-tibs',
    name: 'Sizzling Shekla Tibs',
    amharicName: 'ሸክላ ጥብስ',
    category: 'Tibs & Kitfo',
    priceEtb: 1120,
    description:
      'Prime cubed beef tenderloin seared over glowing charcoal in a clay vessel with fresh rosemary, red onions, garlic, and green chili.',
    tags: ['Tabletop Clay Pot', 'Chef Choice'],
    isSpicy: true,
    image: IMAGES.sheklaTibs,
  },
  {
    id: 'special-kitfo',
    name: 'Special Kitfo Leb-Leb',
    amharicName: 'ልዩ ክትፎ',
    category: 'Tibs & Kitfo',
    priceEtb: 1050,
    description:
      'Hand-minced lean beef warmed gently with spiced niter kibbeh and fiery mitmita, accompanied by fresh ayib cheese and braised gomen.',
    tags: ['Served Mild, Medium or Raw', 'With Ayib & Kocho'],
    isSpicy: true,
  },
  {
    id: 'derek-tibs',
    name: 'Bole Crispy Derek Tibs',
    amharicName: 'ደረቅ ጥብስ',
    category: 'Tibs & Kitfo',
    priceEtb: 990,
    description:
      'High-heat seared strips of beef browned crisp with shallot, black pepper, and awaze dipping sauce on the side.',
    tags: ['Crisp Sear', 'Awaze Sauce'],
  },
  {
    id: 'gored-gored',
    name: 'Gored Gored',
    amharicName: 'ጎረድ ጎረድ',
    category: 'Tibs & Kitfo',
    priceEtb: 1020,
    description:
      'Tender cubes of prime beef lightly coated in spiced niter kibbeh and aromatic awaze chili reduction.',
    tags: ['Traditional', 'Spicy'],
    isSpicy: true,
  },

  // Fasting & Vegan
  {
    id: 'beyaynetu-feast',
    name: 'Yetsom Beyaynetu Platter',
    amharicName: 'የጾም በያይነቱ',
    category: 'Fasting & Vegan',
    priceEtb: 680,
    description:
      'Seven-dish plant-based tasting platter: Misir Wot red lentils, Kik Alicha yellow split peas, Gomen collard greens, Azifa lentil salad, beet key sir, cabbage atkilt, and shiro.',
    tags: ['100% Vegan', 'Fasting Friendly', 'Gluten-Free Teff Available'],
    isVegan: true,
    image: IMAGES.beyaynetu,
  },
  {
    id: 'bozena-shiro-vegan',
    name: 'Tegamino Clay-Pot Shiro',
    amharicName: 'ተጋሚኖ ሽሮ',
    category: 'Fasting & Vegan',
    priceEtb: 540,
    description:
      'Velvety roasted chickpea flour simmered with garlic, shallots, and berbere spices, served bubbling in a seasoned clay tegamino pot.',
    tags: ['100% Vegan', 'Comfort Classic'],
    isVegan: true,
  },
  {
    id: 'misir-gomen-duo',
    name: 'Misir & Gomen Harvest Duo',
    amharicName: 'ምስርና ጎመን',
    category: 'Fasting & Vegan',
    priceEtb: 580,
    description:
      'Spiced split red lentils paired with garlic-sautéed Ethiopian collard greens, served with fresh tomato-jalapeño timatim fitfit.',
    tags: ['100% Vegan', 'Medium-Spicy'],
    isVegan: true,
    isSpicy: true,
  },

  // Coffee & Tej
  {
    id: 'buna-ceremony',
    name: 'Traditional Jebena Buna Ceremony',
    amharicName: 'የቡና ሥነ ሥርዓት',
    category: 'Coffee & Tej',
    priceEtb: 420,
    description:
      'Green Yirgacheffe beans washed and pan-roasted tableside with frankincense, brewed in a black clay jebena and poured across Abol, Tona, and Bereka rounds with toasted kolo barley.',
    tags: ['Serves 2–4 Guests', 'Yirgacheffe Single-Origin'],
    isVegan: true,
  },
  {
    id: 'aged-honey-tej',
    name: 'House-Aged Tigray Honey Tej',
    amharicName: 'ጠጅ',
    category: 'Coffee & Tej',
    priceEtb: 390,
    description:
      'Golden wildflower honey wine fermented slowly with wild gesho leaves and served in traditional long-necked berele glass flasks.',
    tags: ['Berele Flask (500ml)', 'House Brewed'],
    isVegan: true,
  },
  {
    id: 'spiced-tea-kolo',
    name: 'Spiced Korerima Tea & Kolo',
    amharicName: 'ቅመም ሻይና ቆሎ',
    category: 'Coffee & Tej',
    priceEtb: 240,
    description:
      'Warm black tea infused with Ethiopian cardamom, cinnamon bark, and cloves, served alongside roasted spiced barley and chickpeas.',
    tags: ['100% Vegan', 'Caffeine Light'],
    isVegan: true,
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-feast',
    src: IMAGES.heroFeast,
    title: 'The Royal Mesob Feast',
    caption: 'Communal sharing over freshly fermented white and red teff injera.',
    category: 'Communal Dining',
    span: 'wide',
  },
  {
    id: 'gal-doro',
    src: IMAGES.doroWat,
    title: 'Slow-Simmered Doro Wat',
    caption: 'Six-hour berbere chicken stew finished with spiced niter kibbeh.',
    category: 'Signature Stews',
    span: 'standard',
  },
  {
    id: 'gal-tibs',
    src: IMAGES.sheklaTibs,
    title: 'Charcoal Shekla Tibs',
    caption: 'Served piping hot in a seasoned clay brazier with fresh rosemary.',
    category: 'From the Grill',
    span: 'standard',
  },
  {
    id: 'gal-beyaynetu',
    src: IMAGES.beyaynetu,
    title: 'Yetsom Beyaynetu',
    caption: 'Vibrant plant-based fasting platter crafted fresh each morning.',
    category: 'Fasting & Vegan',
    span: 'standard',
  },
  {
    id: 'gal-coffee',
    src: IMAGES.coffeeCeremony,
    title: 'Jebena Buna Ceremony',
    caption: 'Three ceremonial rounds of freshly roasted Yirgacheffe coffee.',
    category: 'Coffee Tradition',
    span: 'standard',
  },
  {
    id: 'gal-interior',
    src: IMAGES.diningRoom,
    title: 'Evening Light in Bole',
    caption: 'Handwoven Ethiopian cotton textiles, warm brass lanterns, and quiet tables.',
    category: 'Atmosphere',
    objectPosition: '15% center',
    span: 'wide',
  },
];
