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

export interface Product {
  name: string
  description: string
  category: string
  availability: string
  image: string
}

export const BUSINESS = {
  name: 'JK Electronics',
  address: '473/D, High Level Road, Wijerama, Nugegoda',
  addressNote: 'In front of Wijerama DSI',
  phoneDisplay: '0770 38 36 37',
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
  { day: 'Monday – Friday', time: '9:00 AM – 7:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 6:00 PM' },
  { day: 'Sunday', time: '9:00 AM – 1:00 PM' },
  { day: 'Poya / Holidays', time: 'Closed' }
]

export const WHATSAPP_LINK = process.env.NEXT_PUBLIC_WHATSAPP_URL || 'https://wa.me/94770383637'
export const MAPS_DIRECTIONS_URL = process.env.NEXT_PUBLIC_MAPS_DIRECTIONS_URL || `https://maps.google.com/?q=${encodeURIComponent(BUSINESS.address)}`
export const MAPS_EMBED_URL = process.env.NEXT_PUBLIC_MAPS_EMBED_URL || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.287367805087!2d79.9109445!3d6.856119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25be2e99b4e1d%3A0x5c7b12bf6b7eff35!2sJK%20ELECTRONICS!5e0!3m2!1sen!2slk!4v1784224199667!5m2!1sen!2slk'
export const FACEBOOK_LINK = process.env.NEXT_PUBLIC_FACEBOOK_URL || '#'
export const INSTAGRAM_LINK = process.env.NEXT_PUBLIC_INSTAGRAM_URL || '#'
export const YOUTUBE_LINK = process.env.NEXT_PUBLIC_YOUTUBE_URL || '#'

export const TEL_LINK = `tel:${BUSINESS.phoneCall}`
export const MAIL_LINK = `mailto:${BUSINESS.email}`

export const IMAGES = {
  hero: '/images/hero.png',
  taillight: '/images/taillight.png',
  bulbs: '/images/bulbs.png',
  projector: '/images/projector.png',
  drl: '/images/drl.png',
  garage: '/images/garage.png',
  carAbout: '/images/car_about.png',
  horns: '/images/horns.png',
  foglamps: '/images/foglamps.png'
}

export const SERVICES: Service[] = [
  {
    title: 'HEADLIGHT BULB REPLACEMENT',
    description: 'Genuine Philips & premium bulb replacements for crisp, road-legal brightness. Same-day fitting for most vehicles.',
    image: IMAGES.bulbs,
    icon: Lightbulb
  },
  {
    title: 'LED / PROJECTOR UPGRADES',
    description: 'High-power LED conversion kits and projector retrofits that transform night visibility and give your car a sharp modern look.',
    image: IMAGES.projector,
    icon: Zap
  },
  {
    title: 'DRL & CUSTOM HEADLIGHT DESIGN',
    description: 'Daytime running lights, angel eyes and fully custom headlight styling built to make your ride stand out.',
    image: IMAGES.drl,
    icon: Sparkles
  },
  {
    title: 'HORN UPGRADES & INSTALLATION',
    description: 'Loud, reliable dual-tone and air horn systems professionally wired and mounted for a commanding presence.',
    image: IMAGES.horns,
    icon: Volume2
  },
  {
    title: 'FOG LAMP REPAIR & FITTING',
    description: 'Fog lamp repairs, replacements and new installs for safer driving through rain, mist and low-light roads.',
    image: IMAGES.foglamps,
    icon: Car
  },
  {
    title: 'SPOILER & TAIL LIGHT REPAIR',
    description: 'Spoiler light and all-vehicle tail light diagnosis, repair and custom LED upgrades with a clean OEM finish.',
    image: IMAGES.taillight,
    icon: Wrench
  }
]

export const PRODUCTS: Product[] = [
  {
    name: 'PHILIPS LED HEADLIGHT BULBS',
    description: 'Genuine Philips high-lumen LED bulbs. Cool white output, plug-and-play fit for most models.',
    category: 'BULBS',
    availability: 'In Stock',
    image: IMAGES.bulbs
  },
  {
    name: 'PROJECTOR HEADLIGHT ASSEMBLY',
    description: 'Complete projector headlight units with sharp beam cut-off and built-in DRL styling.',
    category: 'HEADLIGHTS',
    availability: 'In Stock',
    image: IMAGES.projector
  },
  {
    name: 'DRL LED STRIP KIT',
    description: 'Flexible daytime running light strips for a modern, aggressive front-end signature.',
    category: 'HEADLIGHTS',
    availability: 'In Stock',
    image: IMAGES.drl
  },
  {
    name: 'DUAL-TONE AIR HORN SYSTEM',
    description: 'High-decibel dual trumpet air horn kit with compressor and full wiring harness.',
    category: 'HORNS',
    availability: 'Limited',
    image: IMAGES.horns
  },
  {
    name: 'LED FOG LAMP SET',
    description: 'Bright, weather-sealed LED fog lamps for improved visibility in poor conditions.',
    category: 'LIGHTING',
    availability: 'In Stock',
    image: IMAGES.foglamps
  },
  {
    name: 'CUSTOM LED TAIL LIGHTS',
    description: 'Sequential and static LED tail light assemblies for a premium custom rear look.',
    category: 'LIGHTING',
    availability: 'Pre-Order',
    image: IMAGES.taillight
  }
]
