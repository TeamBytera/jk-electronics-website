// Builds the site for a deployed environment, ignoring .env (which points at
// the local API). Values set here win over every .env file.
//   node scripts/build-for.mjs staging
import { spawnSync } from 'node:child_process'

const ENVIRONMENTS = {
  staging: {
    // Empty on purpose: without a public address, every page says "noindex".
    // Only production sets it (the real domain), see lib/seo.ts.
    NEXT_PUBLIC_SITE_URL: '',
    NEXT_PUBLIC_API_BASE_URL: 'https://jk-electronics-api-staging.isuripabasara2020.workers.dev',
    // Public site key from Cloudflare Turnstile (safe to publish; the secret
    // key is a Worker secret on the API).
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: '0x4AAAAAAG3cNDbhqJKX5C38',
    // Test phone instead of the shop's real WhatsApp, so test messages never reach the shop.
    NEXT_PUBLIC_WHATSAPP_NUMBER: '94702799991',
    NEXT_PUBLIC_WHATSAPP_URL: 'https://wa.me/94702799991?text=Hi%20JK%20Electronics,%20I%20saw%20your%20website%20and%20I%E2%80%99m%20interested%20in%20your%20services',
  },
  production: {
    // The live address. It also lets search engines list the site (lib/seo.ts).
    NEXT_PUBLIC_SITE_URL: 'https://jkelectronics.lk',
    NEXT_PUBLIC_API_BASE_URL: 'https://api.jkelectronics.lk',
    // Site key of the widget made for jkelectronics.lk in the shop's account.
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: '0x4AAAAAAHBe07xK91VoA5bD',
    NEXT_PUBLIC_WHATSAPP_NUMBER: '94770383637',
    NEXT_PUBLIC_WHATSAPP_URL: 'https://wa.me/94770383637?text=Hi%20JK%20Electronics,%20I%20saw%20your%20website%20and%20I%E2%80%99m%20interested%20in%20your%20services',
    NEXT_PUBLIC_MAPS_DIRECTIONS_URL: 'https://maps.google.com/?q=473/D,+High+Level+Road,+Wijerama,+Nugegoda',
    NEXT_PUBLIC_MAPS_EMBED_URL:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.287367805087!2d79.9109445!3d6.856119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25be2e99b4e1d%3A0x5c7b12bf6b7eff35!2sJK%20ELECTRONICS!5e0!3m2!1sen!2slk!4v1784224199667!5m2!1sen!2slk',
    NEXT_PUBLIC_FACEBOOK_URL: 'https://www.facebook.com/share/1DR3o1DJDw/',
    NEXT_PUBLIC_TIKTOK_URL: 'https://www.tiktok.com/@jkelectronics06?_r=1&_t=ZS-988QuVkaRW9',
    NEXT_PUBLIC_YOUTUBE_URL: 'https://youtube.com/@jkelectronics1601?si=VGXPx2J3NfaZWH00',
  },
}

const name = process.argv[2]
const vars = ENVIRONMENTS[name]
if (!vars) {
  console.error(`Usage: node scripts/build-for.mjs <${Object.keys(ENVIRONMENTS).join('|')}>`)
  process.exit(1)
}
const placeholders = Object.entries(vars).filter(([, v]) => /^FILL_IN_/.test(v))
if (placeholders.length > 0) {
  console.error(`Fill in scripts/build-for.mjs first: ${placeholders.map(([k]) => k).join(', ')}`)
  process.exit(1)
}
const result = spawnSync('npx', ['next', 'build'], { stdio: 'inherit', shell: true, env: { ...process.env, ...vars } })
process.exit(result.status ?? 1)
