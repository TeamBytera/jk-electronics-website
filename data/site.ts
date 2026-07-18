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
  addressNote: 'In front of Wijerama DSI',
  phoneDisplay: '077 038 3637',
  phoneCall: '+94770383637',
  email: 'info@jkelectronics.lk'
}

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' }
]

export const HOURS = [
  { day: 'Monday – Friday', time: '9:00 AM – 6:00 PM' },
  { day: 'Saturday', time: '9:30 AM – 6:00 PM' },
  { day: 'Sunday', time: '10:30 AM – 5:00 PM' }
]

export const WHATSAPP_LINK = process.env.NEXT_PUBLIC_WHATSAPP_URL || 'https://wa.me/94770383637'
export const MAPS_DIRECTIONS_URL = process.env.NEXT_PUBLIC_MAPS_DIRECTIONS_URL || `https://maps.google.com/?q=${encodeURIComponent(BUSINESS.address)}`
export const MAPS_EMBED_URL = process.env.NEXT_PUBLIC_MAPS_EMBED_URL || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.287367805087!2d79.9109445!3d6.856119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25be2e99b4e1d%3A0x5c7b12bf6b7eff35!2sJK%20ELECTRONICS!5e0!3m2!1sen!2slk!4v1784224199667!5m2!1sen!2slk'
export const FACEBOOK_LINK = process.env.NEXT_PUBLIC_FACEBOOK_URL || '#'
export const TIKTOK_LINK = process.env.NEXT_PUBLIC_TIKTOK_URL || '#'
export const YOUTUBE_LINK = process.env.NEXT_PUBLIC_YOUTUBE_URL || '#'

export const TEL_LINK = `tel:${BUSINESS.phoneCall}`
export const MAIL_LINK = `mailto:${BUSINESS.email}`

export const IMAGES = {
  hero: '/images/banner image.png',
  taillight: '/images/taillight.png',
  bulbs: '/images/bulbs.png',
  projector: '/images/projector.png',
  drl: '/images/drl.png',
  garage: '/images/garage.png',
  carAbout: '/images/car_about.png',
  horns: '/images/horns.png',
  foglamps: '/images/foglamps.png',
  tiktokIcon: '/images/icons8-tiktok-48.png',
  service1: '/images/services/services1.jpeg',
  service2: '/images/services/services2.jpeg',
  service3: '/images/services/services3.jpeg',
  service4: '/images/services/services4.jpeg',
  service5: '/images/services/services5.jpeg',
  service6: '/images/services/services6.jpeg',
  before: '/images/before and after/before.jpeg',
  after: '/images/before and after/after.jpeg'
}

export const SERVICES: Service[] = [
  {
    title: 'HEADLIGHT BULB REPLACEMENT',
    description: 'Genuine Philips & premium bulb replacements for crisp, road-legal brightness. Same-day fitting for most vehicles.',
    image: IMAGES.service1,
    icon: Lightbulb
  },
  {
    title: 'LED / PROJECTOR UPGRADES',
    description: 'High-power LED conversion kits and projector retrofits that transform night visibility and give your car a sharp modern look.',
    image: IMAGES.service2,
    icon: Zap
  },
  {
    title: 'DRL & CUSTOM HEADLIGHT DESIGN',
    description: 'Daytime running lights, angel eyes and fully custom headlight styling built to make your ride stand out.',
    image: IMAGES.service3,
    icon: Sparkles
  },
  {
    title: 'HORN UPGRADES & INSTALLATION',
    description: 'Loud, reliable dual-tone and air horn systems professionally wired and mounted for a commanding presence.',
    image: IMAGES.service4,
    icon: Volume2
  },
  {
    title: 'FOG LAMP REPAIR & FITTING',
    description: 'Fog lamp repairs, replacements and new installs for safer driving through rain, mist and low-light roads.',
    image: IMAGES.service5,
    icon: Car
  },
  {
    title: 'SPOILER & TAIL LIGHT REPAIR',
    description: 'Spoiler light and all-vehicle tail light diagnosis, repair and custom LED upgrades with a clean OEM finish.',
    image: IMAGES.service6,
    icon: Wrench
  }
]

export const PRODUCTS: Product[] = [
  {
    slug: 'm8-pro-led-headlight-1',
    name: 'M8 Pro LED Headlight',
    description: 'Ultra-bright 60,000LM LED headlight with a super focused beam and built-in cooling fan.',
    longDescription: 'Experience peak night-driving visibility with the M8 Pro LED Headlight system. Engineered to produce an ultra-bright 60,000LM output, it projects a super-focused, non-glare beam pattern on the road. Features a high-speed built-in cooling fan and smart thermal management to ensure maximum bulb life and stability.',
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
      'Ultra-bright 60,000LM output',
      'Super-focused beam pattern',
      'Built-in high-speed cooling fan',
      '6500K Crystal White color temperature',
      'Plug-and-play installation'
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
    longDescription: 'Restore your factory HID lighting to original specifications with the Philips Xenon Standard series. Made from UV-quartz glass, it offers high-precision beam patterns and optimal color rendering. Designed for direct replacement of factory D-series Xenon systems.',
    category: 'BULBS',
    availability: 'In Stock',
    image: IMAGES.projector,
    additionalImages: [IMAGES.projector, IMAGES.bulbs],
    features: [
      'Original Equipment Manufacturer (OEM) standard',
      'Optimal color rendering and brightness',
      'Highly resistant to pressure and thermal shock',
      'Direct plug-and-play replacement'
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
    longDescription: 'A high-reliability, budget-friendly halogen replacement bulb from Kaier. Delivers a steady warm-white output matching factory headlight specifications. Made with quartz glass and high-grade filaments for extended durability.',
    category: 'BULBS',
    availability: 'In Stock',
    image: IMAGES.bulbs,
    additionalImages: [IMAGES.bulbs],
    features: [
      'Steady warm-white halogen output',
      'UV-blocking quartz glass',
      'Vibration-resistant filament design',
      'Cost-effective OEM quality'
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
    longDescription: 'Upgrade your outdated Xenon HID bulbs directly to high-intensity LEDs. The D Series LED Headlights connect directly to your factory ballast, eliminating complex rewiring. Offers instant startup speed and a massive increase in light coverage.',
    category: 'HEADLIGHTS',
    availability: 'In Stock',
    image: IMAGES.projector,
    additionalImages: [IMAGES.projector, IMAGES.bulbs],
    features: [
      'Direct replacement for factory HID bulbs',
      'Connects directly to OEM ballast',
      'Instant-on zero warm-up time',
      '6000K daylight-white color temperature'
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
    longDescription: 'Enhance your signaling visibility with the Kaier Stop and Turn Lamp series. Engineered for instant-on illumination, these bulbs ensure other drivers see your braking and signal indicators immediately, increasing road safety.',
    category: 'LIGHTING',
    availability: 'In Stock',
    image: IMAGES.taillight,
    additionalImages: [IMAGES.taillight],
    features: [
      'Instant-on signal activation',
      'Vibrant light output',
      'Durable, long-lasting bulb filament',
      'Direct replacement fitment'
    ],
    models: [
      { name: 'S25', availability: 'In Stock' }
    ]
  },
  {
    slug: 'extreme-led-lighting-1',
    name: 'Extreme LED Lighting',
    description: 'High-output LED headlight series built for maximum brightness across multiple fitments.',
    longDescription: 'Built for drivers who demand the absolute maximum brightness, the Extreme LED series utilizes specialized LED chips to project a wide, intense beam pattern. Highly efficient thermal dissipation ensures stable output.',
    category: 'LIGHTING',
    availability: 'In Stock',
    image: IMAGES.bulbs,
    additionalImages: [IMAGES.bulbs],
    features: [
      'High-intensity output',
      'Wide light coverage pattern',
      'Efficient heat dissipation',
      'Dual cooling fan technology'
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
    longDescription: 'The AI LED Headlight is designed with a compact footprint to fit even the tightest headlight housings. Features advanced circuitry that stabilizes voltage, delivering a clean, flicker-free beam for reliable everyday driving.',
    category: 'HEADLIGHTS',
    availability: 'In Stock',
    image: IMAGES.bulbs,
    additionalImages: [IMAGES.bulbs],
    features: [
      'Super compact design for tight spaces',
      'Intelligent constant-current driver',
      'Flicker-free stable light beam',
      'Energy-efficient operation'
    ],
    models: [
      { name: 'H4', availability: 'In Stock' }
    ]
  },
  {
    slug: 'mj80-led-headlight-1',
    name: 'MJ80 LED Headlight',
    description: 'LED replacement bulb for factory HID housings with faster startup and no ballast.',
    longDescription: 'The MJ80 is a premium retrofit solution for factory HID systems, bypassing the traditional ballasts to prevent future failure points. Features high startup speeds, crisp output, and excellent power efficiency.',
    category: 'HEADLIGHTS',
    availability: 'In Stock',
    image: IMAGES.projector,
    additionalImages: [IMAGES.projector],
    features: [
      'Bypasses traditional factory ballasts',
      'Instant light up with no delay',
      'Highly efficient energy conversion',
      'Premium thermal design'
    ],
    models: [
      { name: 'D2H', availability: 'In Stock' }
    ]
  },
  {
    slug: 'wurth-auto-lamp-1',
    name: 'Wurth Auto Lamp',
    description: 'Dependable auto lamp for signal and auxiliary lighting from a trusted brand.',
    longDescription: 'Wurth Auto Lamps are manufactured to the highest German quality standards. Ideal for turn signals, tail lights, and interior auxiliary lighting, offering a highly reliable and consistent burn time.',
    category: 'LIGHTING',
    availability: 'In Stock',
    image: IMAGES.bulbs,
    additionalImages: [IMAGES.bulbs],
    features: [
      'German engineering and quality',
      'Consistent bright light output',
      'Long operational lifespan',
      'Perfect fitment compliance'
    ],
    models: [
      { name: 'P21H', availability: 'In Stock' }
    ]
  },
  {
    slug: 'deterkim-premium-automotive-lighting-1',
    name: 'Deterkim Premium Automotive Lighting',
    description: 'Premium automotive bulb built for strong, dependable brightness and durability.',
    longDescription: 'Engineered for rugged durability, Deterkim Premium Automotive Lighting bulbs resist vehicle vibrations and harsh weather. Offers an excellent upgrade for high-beam and fog lamp applications.',
    category: 'LIGHTING',
    availability: 'In Stock',
    image: IMAGES.bulbs,
    additionalImages: [IMAGES.bulbs],
    features: [
      'Vibration and shock-resistant design',
      'Strong focused light beam',
      'Suitable for auxiliary and high-beam uses',
      'Durable build materials'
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
    longDescription: 'Upgrading to LED has never been simpler. The Direct Insertion series features a true 1:1 halogen size profile, meaning no external drivers or extended back covers are needed. Fits directly into standard sockets.',
    category: 'LIGHTING',
    availability: 'In Stock',
    image: IMAGES.bulbs,
    additionalImages: [IMAGES.bulbs],
    features: [
      'True 1:1 halogen size match',
      'No external driver or wires',
      'Direct plug-and-play socket fitment',
      'Bright modern LED look'
    ],
    models: [
      { name: 'H1', availability: 'In Stock' },
      { name: 'F', availability: 'In Stock' }
    ]
  }
]
