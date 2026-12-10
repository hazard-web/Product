// Helpers for `pnpm bundle`, which builds the whole store into one HTML file.
//   pre:  writes bundle-entry.html, a copy of index.html without the share-image tag (Parcel would try to bundle it)
//         and without the Google Fonts links (html-inline would try to inline them).
//   post: puts the Google Fonts links back into the finished naap-single-file.html.
import { readFileSync, writeFileSync } from 'node:fs'

const index = readFileSync('index.html', 'utf8')
const fontLinks = index.match(/<link rel="(?:preconnect|stylesheet)" href="https:\/\/fonts\.[^>]*>/g) ?? []

if (process.argv[2] === 'pre') {
  let html = index.replace(/\s*<meta property="og:image" [^>]*>/, '')
  for (const l of fontLinks) html = html.replace(l, '')
  writeFileSync('bundle-entry.html', html)
} else if (process.argv[2] === 'post') {
  const out = readFileSync('naap-single-file.html', 'utf8')
  writeFileSync('naap-single-file.html', out.replace('</title>', `</title>${fontLinks.join('')}`))
} else {
  throw new Error('Use: node scripts/single-file.mjs pre|post')
}
