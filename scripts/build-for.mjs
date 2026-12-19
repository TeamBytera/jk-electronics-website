// Builds the site for a deployed environment, ignoring .env (which points at
// the local API). Values set here win over every .env file.
//   node scripts/build-for.mjs staging
import { spawnSync } from 'node:child_process'

const ENVIRONMENTS = {
  staging: {
    NEXT_PUBLIC_API_BASE_URL: 'https://jk-electronics-api-staging.isuripabasara2020.workers.dev',
    // Public site key from Cloudflare Turnstile (safe to publish; the secret
    // key is a Worker secret on the API).
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: '0x4AAAAAAG3cNDbhqJKX5C38',
  },
}

const name = process.argv[2]
const vars = ENVIRONMENTS[name]
if (!vars) {
  console.error(`Usage: node scripts/build-for.mjs <${Object.keys(ENVIRONMENTS).join('|')}>`)
  process.exit(1)
}
const placeholders = Object.entries(vars).filter(([, v]) => /^TURNSTILE_SITE_KEY$/.test(v))
if (placeholders.length > 0) {
  console.error(`Fill in scripts/build-for.mjs first: ${placeholders.map(([k]) => k).join(', ')}`)
  process.exit(1)
}
const result = spawnSync('npx', ['next', 'build'], { stdio: 'inherit', shell: true, env: { ...process.env, ...vars } })
process.exit(result.status ?? 1)
