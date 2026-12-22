import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { cv, languages } from '../src/content.js'

const digest = (text) => "'sha256-" + createHash('sha256').update(text).digest('base64') + "'"

function headers(theme, css) {
  const preview = process.env.CONTEXT === 'deploy-preview'
  // Netlify adds this style and feedback frame to pull request previews only.
  const drawerStyle = preview ? " 'sha256-dH+oOZOdDv+MWU0F8bCZOoFHX0jFM4+bwNqOKujbv90='" : ''
  const policy = [
    "default-src 'self'",
    "script-src 'self' " + digest(theme),
    "style-src 'self' " + digest(css) + drawerStyle,
    'frame-src ' + (preview ? 'https://app.netlify.com' : "'none'"),
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
    "img-src 'self' data:",
  ].join('; ')

  return [
    '/*',
    '  Content-Security-Policy: ' + policy,
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '  X-Frame-Options: DENY',
    '  X-Content-Type-Options: nosniff',
    '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
    '/assets/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    ...languages.flatMap((lang) => [cv(lang), '  X-Robots-Tag: noindex']),
    '',
  ].join('\n')
}

// Inline the small theme bootstrap before first paint. Both landing pages use
// the compiled CSS directly; inner pages reuse the browser's stylesheet cache.
export async function prepareTemplates(template) {
  for (const slot of ['head', 'content', 'theme']) {
    if (!template.includes('<!--' + slot + '-->')) throw Error('Missing HTML slot ' + slot)
  }
  const sheets = [...template.matchAll(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g)]
  if (sheets.length !== 1) throw Error('Expected one compiled stylesheet')
  const [[link, path]] = sheets
  const [themeSource, styleSource] = await Promise.all([
    readFile('dist/theme.js', 'utf8'),
    readFile('dist' + path, 'utf8'),
  ])
  const theme = themeSource.trim().replace(/\r\n?/g, '\n')
  const css = styleSource.trim().replace(/\r\n?/g, '\n')
  const font = css.match(/url\(["']?(\/assets\/dm-sans-[\w-]+\.woff2)/)?.[1]
  if (!font || /<\/style/i.test(css) || /<\/script/i.test(theme)) throw Error('Invalid inline assets')

  const early = '<link rel="preload" as="font" type="font/woff2" crossorigin href="' + font + '">'
  const page = template.replace('<!--theme-->', () => early + '\n    <script>' + theme + '</script>')
  const home = page.replace(link, () => '<style>' + css + '</style>')
  await writeFile('dist/_headers', headers(theme, css))
  return { home, page }
}
