/* =========================================================
   CREA HOTELS — Central Hospitality Demonstration Data
   Notice: All nightly tariffs, room inventory, capacities,
   dining menus, and guest reviews are demonstration data.
   ========================================================= */

const HOTEL_CONFIG = {
  brand: "Crea Hotels",
  tagline: "Luxury Urban Hospitality",
  phone: "+91 98765 00909 (Demo Concierge)",
  whatsapp: "919876500909",
  email: "concierge@creahotels.demo",
  address: "1 Grand Boulevard, Koregaon Park Annexe, Pune, Maharashtra 411036 (Demo Property)",
  checkinTime: "2:00 PM",
  checkoutTime: "12:00 PM"
};

const ROOMS = [
  {
    id: "standard-room",
    name: "Standard Room",
    tier: "Classic",
    size: "330 sq.ft (Demo)",
    maxAdults: 2,
    maxChildren: 1,
    capacityLabel: "Up to 2 Adults, 1 Child",
    bed: "1 Queen or Twin Beds",
    rate: 5800,
    availableDemo: 6,
    heroImg: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    shortDesc: "Warm contemporary comfort with crisp linen, ergonomic work desk, rain shower, and quiet courtyard acoustics.",
    overview: "Designed for solo executives and weekend travellers, the Standard Room balances warm wood tones, blackout drapery, high-speed Wi-Fi, and artisanal bath amenities.",
    amenities: ["High-Speed Free Wi-Fi", "50\" Smart TV", "Rain Shower", "Work Desk & USB-C", "Artisan Tea & Coffee Bar", "24×7 Room Service"]
  },
  {
    id: "deluxe-room",
    name: "Deluxe Room",
    tier: "Classic",
    size: "420 sq.ft (Demo)",
    maxAdults: 2,
    maxChildren: 2,
    capacityLabel: "Up to 2 Adults, 2 Children",
    bed: "1 King Bed",
    rate: 7600,
    availableDemo: 5,
    heroImg: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80"
    ],
    shortDesc: "Elevated skyline views, plush window seating, espresso bar, and marble vanity bathroom.",
    overview: "Our Deluxe Room offers generous living space with floor-to-ceiling city views, bespoke champagne-gold accents, a Nespresso station, and evening turndown service.",
    amenities: ["City Skyline View", "King Luxury Bedding", "Espresso Machine", "Marble Bath & Vanity", "High-Speed Wi-Fi", "Evening Turndown"]
  },
  {
    id: "premium-room",
    name: "Premium Room",
    tier: "Club",
    size: "510 sq.ft (Demo)",
    maxAdults: 3,
    maxChildren: 1,
    capacityLabel: "Up to 3 Adults, 1 Child",
    bed: "1 King Bed + Lounge Daybed",
    rate: 9800,
    availableDemo: 4,
    heroImg: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ],
    shortDesc: "Corner sunlit sanctuary with freestanding soaking tub, walk-in wardrobe, and Club Lounge privileges.",
    overview: "Set on upper floors, the Premium Room pairs panoramic corner windows with a deep soaking tub, curated pillow menu, and complimentary evening refreshments at the Club Lounge.",
    amenities: ["Club Lounge Access", "Freestanding Soaking Tub", "Walk-In Wardrobe", "Curated Pillow Menu", "55\" 4K Smart TV", "Priority Concierge"]
  },
  {
    id: "executive-suite",
    name: "Executive Suite",
    tier: "Suite",
    size: "790 sq.ft (Demo)",
    maxAdults: 3,
    maxChildren: 2,
    capacityLabel: "Up to 3 Adults, 2 Children",
    bed: "1 King Master + Private Living Salon",
    rate: 15200,
    availableDemo: 3,
    heroImg: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80"
    ],
    shortDesc: "Separate living and dining salon ideal for senior executives, private meetings, or extended family stays.",
    overview: "Featuring a dedicated living lounge, 4-seater dining table, powder room, and plush master bedroom, the Executive Suite delivers residential calm with full five-star service.",
    amenities: ["Separate Living Salon", "4-Seater Dining Table", "Club Lounge & Breakfast", "Dual Vanity & Soaking Tub", "Private Check-In", "Complimentary Pressing (2 pcs)"]
  },
  {
    id: "presidential-suite",
    name: "Presidential Suite",
    tier: "Suite",
    size: "1,720 sq.ft (Demo)",
    maxAdults: 4,
    maxChildren: 2,
    capacityLabel: "Up to 4 Adults, 2 Children",
    bed: "Master King + Guest Lounge + Private Terrace",
    rate: 29500,
    availableDemo: 1,
    heroImg: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80"
    ],
    shortDesc: "Our flagship penthouse residence with panoramic terrace, private dining room, study, and personal butler desk.",
    overview: "Crowning the top floor of Crea Hotels, the Presidential Suite offers an expansive living room, 6-seater dining suite, executive study, spa-grade bath, and dedicated butler service.",
    amenities: ["Private Panoramic Terrace", "Dedicated Butler Desk", "6-Seater Dining & Pantry", "Executive Study", "Spa-Grade Whirlpool Bath", "Chauffeur Airport Transfer (Demo)"]
  }
];

const AMENITIES = [
  { name: "Swimming Pool", tag: "Leisure", desc: "Temperature-controlled 25-metre infinity courtyard pool with shaded cabanas and poolside refreshment service." },
  { name: "Fine Dining Restaurant", tag: "Culinary", desc: "The Verandah & Amber Lounge serving regional Indian, Mediterranean, and global artisan menus." },
  { name: "Aura Holistic Spa", tag: "Wellness", desc: "Five serene treatment suites offering aromatherapy, deep-tissue rituals, steam, and botanical therapies." },
  { name: "24×7 Fitness Centre", tag: "Wellness", desc: "Sunlit performance studio equipped with Technogym cardio stations, free weights, and yoga mats." },
  { name: "Conference Rooms", tag: "Business", desc: "Pillarless ballroom and three executive boardrooms with 4K conferencing and dedicated event planners." },
  { name: "High-Speed Free Wi-Fi", tag: "Connectivity", desc: "Dedicated gigabit fibre Wi-Fi across all suites, lounges, pool decks, and conference halls." },
  { name: "Valet & Covered Parking", tag: "Convenience", desc: "Complimentary 24×7 valet parking with EV charging bays in our secure underground garage." },
  { name: "24×7 Concierge", tag: "Hospitality", desc: "Curated city itineraries, private chauffeur arrangements, floral requests, and dining reservations." },
  { name: "In-Room Dining (24×7)", tag: "Culinary", desc: "Round-the-clock private suite dining from breakfast in bed to late-night comfort classics." }
];

const DINING_MENU = [
  { cat: "Regional Indian", item: "Slow-Braised Saffron Dal & Truffle Kulcha (Demo)", price: "₹850", desc: "Overnight-simmered black lentils finished with artisanal butter and hand-stretched tandoori bread." },
  { cat: "Regional Indian", item: "Malabar Pepper Grilled Sea Bass (Demo)", price: "₹1,450", desc: "Line-caught sea bass seared with crushed Tellicherry pepper and curry-leaf coconut emulsion." },
  { cat: "Mediterranean", item: "Burrata & Heirloom Tomato Carpaccio (Demo)", price: "₹920", desc: "Creamy artisanal burrata, aged balsamic pearls, basil oil, and sourdough crisps." },
  { cat: "Mediterranean", item: "Herb-Crusted Wild Mushroom Risotto (Demo)", price: "₹1,150", desc: "Carnaroli rice slow-cooked with porcini broth, thyme, and 24-month aged parmesan." },
  { cat: "Artisan Patisserie", item: "Belgian Dark Chocolate & Hazelnut Entremet (Demo)", price: "₹580", desc: "70% couverture mousse layered with roasted Piedmont hazelnut praline crunch." },
  { cat: "Artisan Patisserie", item: "Saffron Cardamom Pistachio Mille-Feuille (Demo)", price: "₹540", desc: "Caramelized puff pastry with light saffron diplomat cream and toasted pistachios." }
];

const EVENT_SPACES = [
  { name: "The Grand Ballroom", type: "Weddings & Galas", area: "4,800 sq.ft", theatre: "400 Guests", banquet: "280 Guests", desc: "Pillarless chandelier ballroom with private pre-function foyer and bridal lounge." },
  { name: "Courtyard Pavilion Lawn", type: "Weddings & Private Events", area: "6,200 sq.ft", theatre: "450 Guests", banquet: "320 Guests", desc: "Landscaped open-air garden venue framed by warm lantern lighting for evening receptions." },
  { name: "Summit Conference Hall", type: "Corporate Meetings", area: "2,200 sq.ft", theatre: "160 Delegates", banquet: "100 Delegates", desc: "Acoustically engineered conference hall with dual 4K projection and breakout terrace." },
  { name: "Executive Boardrooms (I, II & III)", type: "Corporate Meetings", area: "580 sq.ft each", theatre: "18 Delegates", banquet: "14 Boardroom", desc: "Leather-appointed private boardrooms with video conferencing and dedicated espresso butler." }
];

const OFFERS = [
  { badge: "Weekend Escape", title: "The Ivory Staycation", rateNote: "From ₹7,200 / night (Demo)", desc: "Includes buffet breakfast for two, ₹1,500 Aura Spa credit (demo), and complimentary late check-out until 2:00 PM." },
  { badge: "Business", title: "Executive Work & Dine", rateNote: "From ₹9,400 / night (Demo)", desc: "Club Lounge access, complimentary pressing of two garments, high-speed Wi-Fi, and set dinner at The Verandah." },
  { badge: "Extended Stay", title: "Stay 3 Nights, Enjoy 15% Off", rateNote: "15% Sample Savings", desc: "Book three or more consecutive nights in any Deluxe, Premium, or Suite category for preferential demo tariffs." },
  { badge: "Celebration", title: "Anniversary Suite Retreat", rateNote: "From ₹16,500 / night (Demo)", desc: "Executive Suite stay with artisan welcome cake, lantern-lit private dinner setup, and couples spa ritual." }
];

const EXPERIENCES = [
  { title: "Sunset Poolside High Tea", desc: "Tiered artisanal scones, savouries, and single-estate Darjeeling teas served beside our illuminated courtyard pool." },
  { title: "Chef's Table Tasting Menu", desc: "An intimate 6-course seasonal dining journey curated personally by our Executive Chef for up to 8 guests." },
  { title: "Botanical Evening Spa Ritual", desc: "90-minute signature warm sandalwood and lavender massage followed by herbal infusion in our quiet lounge." },
  { title: "Curated Heritage & Art Walk", desc: "Private chauffeur-guided morning tour of historic architecture, galleries, and local artisan studios." }
];

const GALLERY_ITEMS = [
  { cat: "Property", title: "Crea Hotels Grand Facade & Arrival Court", img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80" },
  { cat: "Rooms", title: "Presidential Suite Living Salon", img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80" },
  { cat: "Rooms", title: "Executive Suite Master Bedroom", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80" },
  { cat: "Rooms", title: "Deluxe Room Skyline Retreat", img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80" },
  { cat: "Dining", title: "The Verandah Fine Dining Room", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80" },
  { cat: "Wellness", title: "Infinity Courtyard Swimming Pool", img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80" },
  { cat: "Wellness", title: "Aura Holistic Spa Sanctuary", img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80" },
  { cat: "Events", title: "Grand Ballroom & Banquet Setup", img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80" },
  { cat: "Property", title: "Marble Lobby & Concierge Lounge", img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80" }
];

const REVIEWS = [
  { name: "Vikramaditya R. (Sample Guest)", stay: "Executive Suite • Business Stay", quote: "Understated luxury from arrival to departure. The acoustic calm of the Executive Suite and the attentive concierge team made a packed work week feel effortless." },
  { name: "Meera & Siddharth K. (Sample Guests)", stay: "Premium Room • Anniversary", quote: "Every detail—from the handwritten welcome note to dinner at The Verandah and our morning swim—felt genuinely bespoke rather than scripted." },
  { name: "Rhea Menon (Sample Event Host)", stay: "Summit Conference Hall", quote: "We hosted our 80-delegate annual leadership summit at Crea Hotels. The AV setup, boardroom coffee breaks, and banquet service were seamless." },
  { name: "Arjun Deshmukh (Sample Guest)", stay: "Deluxe Room • Weekend Escape", quote: "Spotless warm interiors, one of the best hotel breakfasts in the city, and a serene spa. Easily my preferred stay whenever I visit." }
];
