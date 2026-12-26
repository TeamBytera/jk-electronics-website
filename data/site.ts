import {
  Lightbulb,
  Zap,
  Sparkles,
  Volume2,
  Car,
  Wrench,
  type LucideIcon
} from 'lucide-react'

export interface Service {
  title: string
  description: string
  image: string
  imageAlt: string
  icon: LucideIcon
}

export interface ProductModel {
  name: string
  availability: 'In Stock' | 'Limited' | 'Pre-Order' | 'Out of Stock'
}

export interface Product {
  slug: string
  name: string
  description: string
  longDescription?: string
  category: string
  availability: string
  image: string
  additionalImages?: string[]
  features?: string[]
  models?: ProductModel[]
}

export const BUSINESS = {
  name: 'JK Electronics',
  address: '473/D High Level Rd, Nugegoda 10250',
  // The same address in parts, for search engines (lib/seo.ts).
  street: '473/D High Level Rd, Wijerama',
  city: 'Nugegoda',
  postalCode: '10250',
  addressNote: 'In front of Wijerama DSI',
  phoneDisplay: '077 038 3637',
  phoneCall: '+94770383637',
  email: 'jkled20@gmail.com'
}

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' }
]

// Confirmed by the shop on 2026-12-15. Must match the booking hours in the API.
// Shown on the site (HOURS) and given to search engines (lib/seo.ts).
export const OPENING_HOURS = [
  {
    label: 'Monday – Saturday',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:30',
    closes: '18:00'
  },
  { label: 'Sunday', days: ['Sunday'], opens: '12:30', closes: '18:00' }
]

/** '09:30' -> '9:30 AM' */
function clock(time: string): string {
  const [h = 0, m = 0] = time.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

export const HOURS = OPENING_HOURS.map((h) => ({
  day: h.label,
  time: `${clock(h.opens)} – ${clock(h.closes)}`
}))

export const WHATSAPP_LINK = process.env.NEXT_PUBLIC_WHATSAPP_URL 
export const MAPS_DIRECTIONS_URL = process.env.NEXT_PUBLIC_MAPS_DIRECTIONS_URL 
export const MAPS_EMBED_URL = process.env.NEXT_PUBLIC_MAPS_EMBED_URL 
export const FACEBOOK_LINK = process.env.NEXT_PUBLIC_FACEBOOK_URL
export const TIKTOK_LINK = process.env.NEXT_PUBLIC_TIKTOK_URL
export const YOUTUBE_LINK = process.env.NEXT_PUBLIC_YOUTUBE_URL

export const TEL_LINK = `tel:${BUSINESS.phoneCall}`
export const MAIL_LINK = `mailto:${BUSINESS.email}`

export const IMAGES = {
  hero: '/images/hero-scene-1920.webp',
  heroLight: '/images/hero-scene-light-1920.webp',
  taillight: '/images/taillight.png',
  bulbs: '/images/bulbs.png',
  projector: '/images/projector.png',
  drl: '/images/drl.png',
  garage: '/images/garage.png',
  carAbout: '/images/car_about.png',
  horns: '/images/horns.png',
  foglamps: '/images/foglamps.png',
  tiktokIcon: '/images/icons8-tiktok-48.png',
  service1: '/images/services/headlight-bulb-replacement.webp',
  service2: '/images/services/led-projector-upgrade.webp',
  service3: '/images/services/drl-custom-headlight.webp',
  service4: '/images/services/horn-installation.webp',
  service5: '/images/services/fog-lamp-fitting.webp',
  service6: '/images/services/spoiler-tail-light-repair.webp',
  before: '/images/before and after/before.jpeg',
  after: '/images/before and after/after.jpeg'
}

export const SERVICES: Service[] = [
  {
    title: 'HEADLIGHT BULB REPLACEMENT',
    description: 'Genuine Philips & premium bulb replacements for crisp, road-legal brightness. Same-day fitting for most vehicles.',
    image: IMAGES.service1,
    imageAlt: 'Technician holding a new headlight bulb beside the open bonnet of a white car',
    icon: Lightbulb
  },
  {
    title: 'LED / PROJECTOR UPGRADES',
    description: 'High-power LED conversion kits and projector retrofits that transform night visibility and give your car a sharp modern look.',
    image: IMAGES.service2,
    imageAlt: 'Technician checking a lit LED projector headlight on a dark grey car',
    icon: Zap
  },
  {
    title: 'DRL & CUSTOM HEADLIGHT DESIGN',
    description: 'Daytime running lights, angel eyes and fully custom headlight styling built to make your ride stand out.',
    image: IMAGES.service3,
    imageAlt: 'Technician fitting a daytime running light strip to a headlight with a glowing halo ring',
    icon: Sparkles
  },
  {
    title: 'HORN UPGRADES & INSTALLATION',
    description: 'Loud, reliable dual-tone and air horn systems professionally wired and mounted for a commanding presence.',
    image: IMAGES.service4,
    imageAlt: 'Technician tightening two red horns in front of a car radiator',
    icon: Volume2
  },
  {
    title: 'FOG LAMP REPAIR & FITTING',
    description: 'Fog lamp repairs, replacements and new installs for safer driving through rain, mist and low-light roads.',
    image: IMAGES.service5,
    imageAlt: 'Technician fitting a lit fog lamp in the front bumper of a silver SUV',
    icon: Car
  },
  {
    title: 'SPOILER & TAIL LIGHT REPAIR',
    description: 'Spoiler light and all-vehicle tail light diagnosis, repair and custom LED upgrades with a clean OEM finish.',
    image: IMAGES.service6,
    imageAlt: 'Technician fitting a red LED tail light to a white hatchback',
    icon: Wrench
  }
]

export const PRODUCTS: Product[] = [
  {
    slug: 'm8-pro-led-headlight-1',
    name: 'M8 Pro LED Headlight',
    description: 'Ultra-bright 60,000LM LED headlight with a super focused beam and built-in cooling fan.',
    longDescription: 'Light up the night like never before. The M8 Pro packs Cree LED chips into a compact, heat-resistant aluminum body — giving you a blinding-white, razor-focused beam with zero dark spots. Brighter roads. Safer nights. Better drives.',
    category: 'HEADLIGHTS',
    availability: 'In Stock',
    image: '/images/M8 Pro Headlight/HL001_IMG1.png',
    additionalImages: [
      '/images/M8 Pro Headlight/HL001_IMG1.png',
      '/images/M8 Pro Headlight/HL001_IMG2.png',
      '/images/M8 Pro Headlight/HL001_IMG3.png',
      '/images/M8 Pro Headlight/HL001_IMG4.png',
      '/images/M8 Pro Headlight/HL001_IMG5.png',
      '/images/M8 Pro Headlight/HL001_IMG6.png'
    ],
    features: [
      '60,000LM ultra-bright output',
      'Multiple Socket Options — H1, H3, H4, H7, H11, 9005, 9006 — plug-and-play, no modification needed',
      'Dual beam, super-focused for maximum visibility',
      'Built-in cooling fan — stays cool, lasts long (30,000 hrs)',
      'IP65 weatherproof rating',
      '5-minute install, no tools headache'
    ],
    models: [
      { name: 'H1', availability: 'In Stock' },
      { name: 'H3', availability: 'In Stock' },
      { name: 'H4', availability: 'In Stock' },
      { name: 'H7', availability: 'Limited' },
      { name: 'H11', availability: 'In Stock' },
      { name: '9005', availability: 'Pre-Order' },
      { name: '9006', availability: 'In Stock' }
    ]
  },
  {
    slug: 'philips-xenon-standard-1',
    name: 'Philips Xenon Standard',
    description: 'Genuine Philips Xenon HID bulb delivering crisp, factory-fit white light.',
    longDescription: 'Upgrade your ride with the brilliance of Xenon-white light. The Philips Xenon Standard delivers crisp, powerful illumination with a clean, factory-fit look - built for drivers who want reliable performance without the hassle. Trusted brand. Brighter roads. Reliable performance.',
    category: 'BULBS',
    availability: 'In Stock',
    image: '/images/Philips Xenon standard headlight/HL002_IMG1.png',
    additionalImages: [
      '/images/Philips Xenon standard headlight/HL002_IMG1.png',
      '/images/Philips Xenon standard headlight/HL002_IMG2.png',
      '/images/Philips Xenon standard headlight/HL002_IMG3.png'
    ],
    features: [
      'High-Intensity Xenon-white output',
      'Multiple Socket Options — D1S/R, D2S/R, D3S/R, D4S/R, D5S, D8S — plug-and-play, no modification needed',
      'Precise Beam Pattern for sharp visibility without glaring other drivers',
      'Compact, Heat-Resistant Design — built to last',
      'Weatherproof & Durable — engineered for all-condition reliability',
      'Quick, Easy Install — no tools headache'
    ],
    models: [
      { name: 'D1S/R', availability: 'In Stock' },
      { name: 'D2S/R', availability: 'In Stock' },
      { name: 'D3S/R', availability: 'Limited' },
      { name: 'D4S/R', availability: 'In Stock' },
      { name: 'D5S', availability: 'Pre-Order' },
      { name: 'D8S', availability: 'Out of Stock' }
    ]
  },
  {
    slug: 'kaier-halogen-lamp-1',
    name: 'Kaier Halogen Lamp',
    description: 'Reliable, affordable halogen bulb with steady warm-white output.',
    longDescription: 'Simple, dependable lighting you can count on. The Kaier Halogen Lamp delivers steady, warm-white illumination with classic reliability — a trusted choice for drivers who want proven performance at an affordable price. Classic performance. Dependable brightness. Trusted every mile.',
    category: 'BULBS',
    availability: 'In Stock',
    image: '/images/Kaier/HL003_IMG1.jpg',
    additionalImages: [
      '/images/Kaier/HL003_IMG1.jpg',
      '/images/Kaier/HL003_IMG2.jpg',
      '/images/Kaier/HL003_IMG3.jpg'
    ],
    features: [
      'Consistent, Bright Output for clear visibility on the road',
      'Multiple Socket Options — H1, H3, H4, H7, H11, 9006 — easy, direct replacement, no modification needed',
      'Balanced Beam Pattern for smooth, even road coverage',
      'Durable Glass & Filament Design — built for everyday use',
      'Weather-Resistant Construction — reliable in all conditions',
      'Quick, Easy Install — no tools headache'
    ],
    models: [
      { name: 'H1', availability: 'In Stock' },
      { name: 'H3', availability: 'In Stock' },
      { name: 'H4', availability: 'In Stock' },
      { name: 'H7', availability: 'In Stock' },
      { name: 'H11', availability: 'Limited' },
      { name: '9006', availability: 'In Stock' }
    ]
  },
  {
    slug: 'd-series-led-headlight-1',
    name: 'D Series LED Headlight',
    description: 'LED headlight upgrade engineered as a direct replacement for factory HID systems.',
    longDescription: 'Experience next-level brightness with the D Series LED Headlight. Engineered as a direct upgrade for factory HID systems, it delivers crisp, powerful white light with instant startup and zero flicker — combining LED efficiency with true plug-and-play convenience. Brighter light. Instant power. Effortless upgrade.',
    category: 'HEADLIGHTS',
    availability: 'In Stock',
    image: '/images/D Series LED Headlight/Gemini_Generated_Image_6pgime6pgime6pgi.png',
    additionalImages: [
      '/images/D Series LED Headlight/Gemini_Generated_Image_6pgime6pgime6pgi.png',
      '/images/D Series LED Headlight/Gemini_Generated_Image_852ofl852ofl852o.png',
      '/images/D Series LED Headlight/Gemini_Generated_Image_d6oy0zd6oy0zd6oy.png',
      '/images/D Series LED Headlight/Gemini_Generated_Image_dx1tizdx1tizdx1t.png'
    ],
    features: [
      'Ultra-Bright LED Output — sharper, whiter light than stock HID',
      'Multiple Socket Options — D1S/R, D2S/R, D3S/R, D4S/R, D5S, D8S — plug-and-play, no modification needed',
      'Focused Beam Pattern for maximum clarity without scattering light',
      'Compact, Heat-Resistant Build — built-in cooling for stable performance',
      'Weatherproof & Durable — engineered for all-condition reliability',
      'Quick, Easy Install — no ballast changes, no tools headache'
    ],
    models: [
      { name: 'D1S/R', availability: 'In Stock' },
      { name: 'D2S/R', availability: 'In Stock' },
      { name: 'D3S/R', availability: 'Limited' },
      { name: 'D4S/R', availability: 'In Stock' },
      { name: 'D5S', availability: 'Pre-Order' },
      { name: 'D8S', availability: 'Out of Stock' }
    ]
  },
  {
    slug: 'kaier-stop-and-turn-lamp-1',
    name: 'Kaier Stop and Turn Lamp',
    description: 'Bright, instant-response bulb for brake and turn signal lighting.',
    longDescription: 'Stay visible and stay safe. The Kaier Stop and Turn Lamp delivers bright, instant signaling so drivers behind you always know your next move — a reliable upgrade for brake and turn signal performance. Signal clearly. Drive safely. Every time.',
    category: 'LIGHTING',
    availability: 'In Stock',
    image: '/images/Kaier Stop and Turn Lamp/71dm-mgdilL.jpg',
    additionalImages: [
      '/images/Kaier Stop and Turn Lamp/71dm-mgdilL.jpg',
      '/images/Kaier Stop and Turn Lamp/Gemini_Generated_Image_ndc4lendc4lendc4.png',
      '/images/Kaier Stop and Turn Lamp/Hdd3f89de91224e22bcbce93e90e355dfB.avif',
      '/images/Kaier Stop and Turn Lamp/images.jpg'
    ],
    features: [
      'Bright, Instant Illumination for clear brake & turn signals',
      'S25 Socket Fitment — easy, direct replacement, no modification needed',
      'Wide Visibility Angle for better rear recognition',
      'Durable, Heat-Resistant Build — made for continuous use',
      'Weather-Resistant Construction — reliable in all conditions',
      'Quick, Easy Install — no tools headache'
    ],
    models: [
      { name: 'S25', availability: 'In Stock' }
    ]
  },
  {
    slug: 'extreme-led-lighting-1',
    name: 'Extreme LED Lighting',
    description: 'High-output LED headlight series built for maximum brightness across multiple fitments.',
    longDescription: 'Push your visibility to the extreme. The Extreme LED Lighting series delivers powerful, ultra-white illumination across a wide range of fitments — built for drivers who demand serious brightness and dependable performance. Extreme brightness. Extreme reliability.',
    category: 'LIGHTING',
    availability: 'In Stock',
    image: '/images/Extreme LED Light/IMG_4292.jpg',
    additionalImages: [
      '/images/Extreme LED Light/IMG_4292.jpg',
      '/images/Extreme LED Light/IMG_4291.webp'
    ],
    features: [
      'High-Output LED Brightness for maximum road visibility',
      'Multiple Socket Options — H4 H/L, H7, H8, H9, H11, 9005 — plug-and-play, no modification needed',
      'Focused Beam Pattern with zero dark spots',
      'Advanced Cooling System — stays cool under heavy use',
      'Weatherproof & Durable — engineered for all-condition reliability',
      'Quick, Easy Install — no tools headache'
    ],
    models: [
      { name: 'H4 H/L', availability: 'In Stock' },
      { name: 'H7', availability: 'In Stock' },
      { name: 'H8', availability: 'In Stock' },
      { name: 'H9', availability: 'Limited' },
      { name: 'H11', availability: 'In Stock' },
      { name: '9005', availability: 'Pre-Order' }
    ]
  },
  {
    slug: 'ai-led-headlight-1',
    name: 'AI LED Headlight',
    description: 'Compact, efficient LED headlight for strong, consistent everyday brightness.',
    longDescription: 'Smart lighting for smarter driving. The AI LED Headlight combines advanced LED technology with a compact, efficient design to deliver strong, consistent brightness for everyday driving. Smarter light. Safer drives.',
    category: 'HEADLIGHTS',
    availability: 'In Stock',
    image: '/images/AI LED Headlight/ai-300w-tricolor-car-headlight-bulb.jpg',
    additionalImages: [
      '/images/AI LED Headlight/ai-300w-tricolor-car-headlight-bulb.jpg',
      '/images/AI LED Headlight/575588564_18087774854299045_8385981499139593366_n.jpg',
      '/images/AI LED Headlight/580066352_18087774845299045_7894183139343839828_n.jpg',
      '/images/AI LED Headlight/581043931_18087774863299045_1693870791092174635_n.jpg'
    ],
    features: [
      'Powerful LED Output for enhanced night visibility',
      'H4 Socket Compatibility — plug-and-play, no modification needed',
      'Focused Beam for clear, glare-free visibility',
      'Compact, Heat-Resistant Design — built to last',
      'Weather-Resistant Construction — reliable in all conditions',
      'Quick, Easy Install — no tools headache'
    ],
    models: [
      { name: 'H4', availability: 'In Stock' }
    ]
  },
  {
    slug: 'mj80-led-headlight-1',
    name: 'MJ80 LED Headlight',
    description: 'LED replacement bulb for factory HID housings with faster startup and no ballast.',
    longDescription: 'Upgrade your factory HID housing with the MJ80 LED Headlight. Designed as a seamless D2H replacement, it delivers crisp, focused LED light with faster startup and none of the maintenance hassles of traditional HID. Brighter light. Effortless upgrade.',
    category: 'HEADLIGHTS',
    availability: 'In Stock',
    image: '/images/MJ80 LED Headlight/Screenshot 2026-08-07 082435.png',
    additionalImages: [
      '/images/MJ80 LED Headlight/Screenshot 2026-08-07 082435.png',
      '/images/MJ80 LED Headlight/Screenshot 2026-08-07 082452.png',
      '/images/MJ80 LED Headlight/Screenshot 2026-08-07 082520.png'
    ],
    features: [
      'Ultra-Bright LED Output — brighter, whiter than stock HID',
      'D2H Socket Compatibility — plug-and-play, no modification needed',
      'Precise Beam Focus for sharp visibility without glare',
      'Compact, Heat-Resistant Build — built-in cooling for stable performance',
      'Weatherproof & Durable — engineered for all-condition reliability',
      'Quick, Easy Install — no ballast changes, no tools headache'
    ],
    models: [
      { name: 'D2H', availability: 'In Stock' }
    ]
  },
  {
    slug: 'wurth-auto-lamp-1',
    name: 'Wurth Auto Lamp',
    description: 'Dependable auto lamp for signal and auxiliary lighting from a trusted brand.',
    longDescription: 'Trusted German engineering for your vehicle\'s essential lighting. The Wurth Auto Lamp delivers dependable, consistent brightness for signal and auxiliary lighting — built to the quality standards Wurth is known for. Trusted quality. Dependable brightness.',
    category: 'LIGHTING',
    availability: 'In Stock',
    image: '/images/Wurth Auto Lampe/5b5cd7a864d5783186f3ff14ceec08d2.jpg',
    additionalImages: [
      '/images/Wurth Auto Lampe/5b5cd7a864d5783186f3ff14ceec08d2.jpg',
      '/images/Wurth Auto Lampe/Sdba835f866f2422fae8391e97b2604efp.jpg'
    ],
    features: [
      'Consistent, Reliable Output for clear signaling',
      'P21H Socket Fitment — easy, direct replacement, no modification needed',
      'Even Beam Coverage for dependable visibility',
      'Durable Glass & Filament Design — built for everyday use',
      'Weather-Resistant Construction — reliable in all conditions',
      'Quick, Easy Install — no tools headache'
    ],
    models: [
      { name: 'P21H', availability: 'In Stock' }
    ]
  },
  {
    slug: 'deterkim-premium-automotive-lighting-1',
    name: 'Deterkim Premium Automotive Lighting',
    description: 'Premium automotive bulb built for strong, dependable brightness and durability.',
    longDescription: 'Premium lighting, built to perform. Deterkim\'s Automotive Lighting range delivers strong, dependable brightness with a focus on quality and long-term durability — a smart upgrade for any driver. Premium quality. Reliable performance.',
    category: 'LIGHTING',
    availability: 'In Stock',
    image: '/images/DTK LED Headlight/IMG_4255.webp',
    additionalImages: [
      '/images/DTK LED Headlight/IMG_4255.webp',
      '/images/DTK LED Headlight/IMG_4256.webp'
    ],
    features: [
      'Strong, Reliable Brightness for clear road visibility',
      'Multiple Socket Options — H1, H3 — easy, direct replacement, no modification needed',
      'Balanced Beam Pattern for smooth, even road coverage',
      'Durable, Heat-Resistant Build — made to last',
      'Weather-Resistant Construction — reliable in all conditions',
      'Quick, Easy Install — no tools headache'
    ],
    models: [
      { name: 'H1', availability: 'In Stock' },
      { name: 'H3', availability: 'In Stock' }
    ]
  },
  {
    slug: 'direct-insertion-led-light-1',
    name: 'Direct Insertion LED Light',
    description: 'Plug-and-play LED bulb for a quick, direct brightness upgrade.',
    longDescription: 'Simple, seamless brightness. The Direct Insertion LED Light is designed for true plug-and-play installation — swap out your old bulb and enjoy sharper, whiter LED performance in minutes. Direct fit. Instant upgrade.',
    category: 'LIGHTING',
    availability: 'In Stock',
    image: '/images/Direct Insertion LED Light/IMG_4288.webp',
    additionalImages: [
      '/images/Direct Insertion LED Light/IMG_4288.webp',
      '/images/Direct Insertion LED Light/IMG_4289.webp',
      '/images/Direct Insertion LED Light/IMG_4290.webp'
    ],
    features: [
      'Bright, Efficient LED Output for improved visibility',
      'Multiple Socket Options — H1, F — plug-and-play, no modification needed',
      'Focused Beam Pattern with minimal glare',
      'Compact, Heat-Resistant Design — built to last',
      'Weatherproof & Durable — engineered for all-condition reliability',
      'Quick, Easy Install — no tools headache'
    ],
    models: [
      { name: 'H1', availability: 'In Stock' },
      { name: 'F', availability: 'In Stock' }
    ]
  }
]
