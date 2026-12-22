import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execSync } from 'node:child_process'
import { statSync, readFileSync, writeFileSync, existsSync } from 'node:fs'

const sh = (cmd) => {
  try {
    return execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch {
    return ''
  }
}

// Date of the last real change to a file: uncommitted edit -> file mtime,
// otherwise date of the last git commit touching it (fallback: mtime).
function lastChange(file) {
  if (!sh(`git status --porcelain -- ${file}`)) {
    const committed = sh(`git log -1 --format=%cI -- ${file}`)
    if (committed) return new Date(committed).toISOString()
  }
  return statSync(file).mtime.toISOString()
}

const PAGES = {
  __PRIVACY_UPDATED__: 'src/PrivacyPolicy.jsx',
  __TERMS_UPDATED__: 'src/Terms.jsx',
}
const dates = Object.fromEntries(Object.entries(PAGES).map(([k, f]) => [k, lastChange(f)]))

// Keep sitemap <lastmod> in sync with the same dates (YYYY-MM-DD, Paris time)
const day = (iso) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Europe/Paris' })
function sitemapLastmod() {
  return {
    name: 'sitemap-lastmod',
    closeBundle() {
      const file = 'dist/sitemap.xml'
      if (!existsSync(file)) return
      let xml = readFileSync(file, 'utf8')
      for (const [path, key] of [['privacy', '__PRIVACY_UPDATED__'], ['terms', '__TERMS_UPDATED__']]) {
        xml = xml.replace(
          new RegExp(`(<loc>https://samara-stories.app/${path}</loc>\\s*<lastmod>)[^<]*`),
          `$1${day(dates[key])}`,
        )
      }
      writeFileSync(file, xml)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), sitemapLastmod()],
  define: Object.fromEntries(Object.entries(dates).map(([k, v]) => [k, JSON.stringify(v)])),
})
