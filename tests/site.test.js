import test from 'node:test'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { PDFDocument } from 'pdf-lib'
import { languages, pathFor, site, cv, certificates } from '../src/content.js'
import { notes } from '../src/notes.js'
import { getProjects } from '../src/projects.js'

const read = (path) => readFileSync('dist' + path, 'utf8')
const routes = new Map()
const preview = process.env.CONTEXT && process.env.CONTEXT !== 'production'
const origin = preview && process.env.DEPLOY_PRIME_URL ? new URL(process.env.DEPLOY_PRIME_URL).origin : site

for (const lang of languages) {
  const projects = getProjects(lang)
  for (const key of [
    'home',
    'archive',
    'policy',
    'demo',
    'evolution',
    ...notes(lang).map((n) => n.id),
    ...projects.map((p) => p.id),
  ]) {
    const url = pathFor(lang, key)
    assert(!routes.has(url))
    routes.set(url, { lang, key, html: read(url + 'index.html') })
  }
}
test('The drawer workaround is limited to Netlify PR previews', () => {
  const expected = process.env.CONTEXT === 'deploy-preview'
  for (const html of [read('/404.html'), ...Array.from(routes.values(), (page) => page.html)]) {
    assert.equal(/<html [^>]*data-deploy-preview/.test(html), expected)
  }
})
test('The sitemap lists all pages in both languages and only those pages', () => {
  const locations = [...read('/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
  assert.deepEqual(
    locations,
    [...routes.keys()].map((url) => site + url),
  )
  assert.ok(read('/robots.txt').includes(site + '/sitemap.xml'))
  assert.match(read('/404.html'), /noindex/)
  assert.equal((read('/sitemap.xml').match(/<xhtml:link /g) || []).length, routes.size * 3)
  assert.match(read('/robots.txt'), /User-agent: OAI-SearchBot\s+Allow: \//)
  assert.match(read('/robots.txt'), /User-agent: \*\s+Allow: \//)
})
test('Pages have complete initial HTML, matching language alternates and working internal links', () => {
  const titles = new Set()
  for (const [url, { html, key, lang }] of routes) {
    assert.ok(html.includes('<html lang="' + lang + '"'))
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, url)
    assert.ok(html.includes('rel="canonical" href="' + site + url + '"'))
    const title = html.match(/<title>(.+?)<\/title>/)[1]
    assert(!titles.has(title), title)
    titles.add(title)
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
    assert.equal(data.url, site + url)
    assert.ok(
      html.includes(
        process.env.CONTEXT && process.env.CONTEXT !== 'production'
          ? 'noindex, follow'
          : 'index, follow, max-image-preview:large',
      ),
    )
    assert.equal(data.isPartOf['@type'], 'WebSite')
    if (key !== 'home') assert.equal(data.breadcrumb.itemListElement.at(-1).item, site + url)
    assert.ok(html.includes('rel="apple-touch-icon"'))
    assert.ok(html.includes('href="/icon-96.png"'))
    const card = data.primaryImageOfPage.url
    assert.equal(new URL(card).origin, origin)
    assert.ok(html.includes('property="og:url" content="' + origin + url + '"'))
    assert.ok(existsSync('dist' + new URL(card).pathname))
    assert.ok(html.includes('property="og:image" content="' + card + '"'))
    if (key.startsWith('note-')) {
      assert.equal(data.mainEntity['@type'], 'TechArticle')
      assert.equal(data.mainEntity.inLanguage, lang)
    }
    if (key === 'demo') {
      assert.equal(data.mainEntity['@type'], 'WebApplication')
      assert.equal(data.mainEntity.about.url, site + pathFor(lang, 'pos'))
      assert.ok(html.includes('id="synced"'))
    }
    for (const l of languages) {
      assert.ok(html.toLowerCase().includes('hreflang="' + l + '" href="' + site + pathFor(l, key) + '"'))
    }
    for (const [, ref] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
      assert(ref && ref !== '#', url)
      const target = new URL(ref, site + url)
      if (target.origin !== site) continue
      const content = routes.get(target.pathname)?.html
      if (target.hash) assert(content?.includes('id="' + target.hash.slice(1) + '"'), url + ' => ' + ref)
      else assert(content || existsSync('dist' + target.pathname), url + ' => ' + ref)
    }
    assert.doesNotMatch(html, /wa\.me|tel:|googletagmanager|\/api\/placeholder|localhost|127\.0\.0\.1/i)
    if (key === 'home') {
      for (const [name] of certificates) assert(html.includes(name))
      assert.equal(data.mainEntity['@type'], 'Person')
    }
    if (getProjects(lang).find((p) => p.id === key)?.work)
      assert.doesNotMatch(html, /github\.com\/Zarpien06\//)
  }
})
test('Each public résumé fits on one page', async () => {
  for (const l of languages) {
    const file = await PDFDocument.load(readFileSync('dist' + cv(l)))
    assert.equal(file.getPageCount(), 1)
    assert.ok(file.getTitle().startsWith('Oscar Cruz'))
    const targets = file
      .getPage(0)
      .node.Annots()
      .asArray()
      .map((ref) => file.context.lookup(ref).toString())
    assert.ok(targets.some((link) => link.includes(origin + pathFor(l, 'demo'))))
  }
})

test('Published demos match the catalog, private projects stay unlinked', () => {
  for (const lang of languages) {
    const catalog = routes.get(pathFor(lang, 'archive')).html
    for (const p of getProjects(lang)) {
      const detail = routes.get(pathFor(lang, p.id)).html
      if (p.work) assert(!p.demo && !p.repo)
      if (p.demo) {
        assert.ok(p.demo.startsWith('https://'))
        for (const html of [catalog, detail]) assert.ok(html.includes('href="' + p.demo + '"'))
      }
      if (p.webgl) assert.ok(detail.includes('WebGL'))
    }
  }
})
test('Icons have the required dimensions for the manifest and bookmarks', () => {
  const manifest = JSON.parse(read('/site.webmanifest'))
  for (const { src, sizes } of [
    ...manifest.icons,
    { src: '/icon-180.png', sizes: '180x180' },
    { src: '/icon-96.png', sizes: '96x96' },
  ]) {
    const bytes = readFileSync('dist' + src)
    assert.equal(bytes.readUInt32BE(16) + 'x' + bytes.readUInt32BE(20), sizes)
  }
  assert.equal(readFileSync('dist/favicon.ico').readUInt16LE(4), 3)
})

test('Comparison media and the optional reading guide reference public pages', () => {
  for (const version of ['1', '2'])
    for (const size of ['', '-mobile']) {
      const path = '/v' + version + size + '.webp'
      assert(existsSync('dist' + path))
      for (const lang of languages) assert(routes.get(pathFor(lang, 'evolution')).html.includes(path))
    }
  const guide = read('/llms.txt')
  for (const lang of languages)
    for (const { id } of notes(lang)) assert(guide.includes(site + pathFor(lang, id)))
  for (const [, ref] of guide.matchAll(/\]\((https?:[^)]+)\)/g)) {
    const target = new URL(ref)
    assert.equal(target.origin, site)
    assert(routes.has(target.pathname))
  }
})

test('Netlify permits only the compiled inline resources and keeps preview exceptions out of production', () => {
  const headers = read('/_headers')
  const policy = headers.match(/Content-Security-Policy: (.+)/)[1]
  const review = process.env.CONTEXT === 'deploy-preview'
  assert.doesNotMatch(policy, /unsafe-inline|unsafe-eval/)
  assert.equal(policy.includes('https://app.netlify.com'), review)
  assert.equal(policy.match(/'sha256-/g).length, review ? 3 : 2)
  assert.match(headers, /^\/\*\n {2}Content-Security-Policy:/)
  assert.doesNotMatch(headers.split('/assets/*')[0], /noindex/)
  for (const lang of languages) assert.ok(headers.includes(cv(lang) + '\n  X-Robots-Tag: noindex'))
  const hash = (code) => "'sha256-" + createHash('sha256').update(code).digest('base64') + "'"
  for (const { html, key } of routes.values()) {
    assert.doesNotMatch(html, /src="\/theme.js"/)
    assert.ok(policy.includes(hash(html.match(/<script>([\s\S]+?)<\/script>/)[1])))
    const font = html.match(/as="font"[^>]+href="([^"]+)"/)[1]
    assert.ok(existsSync('dist' + font))
    if (key === 'home') {
      assert.doesNotMatch(html, /rel="stylesheet"/)
      assert.ok(policy.includes(hash(html.match(/<style>([\s\S]+?)<\/style>/)[1])))
      for (const width of [224, 320, 544]) {
        const src = '/journey-thumb' + (width === 544 ? '' : '-' + width) + '.webp'
        assert.ok(html.includes(src + ' ' + width + 'w'))
        assert.ok(existsSync('dist' + src))
      }
    } else assert.match(html, /rel="stylesheet"/)
  }
})
