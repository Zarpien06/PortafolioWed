import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { PDFDocument } from 'pdf-lib'
import { languages, pathFor, site, cv, certificates } from '../src/content.js'
import { getProjects } from '../src/projects.js'

const read = (path) => readFileSync('dist' + path, 'utf8')
const routes = new Map()
for (const lang of languages) {
  const projects = getProjects(lang)
  for (const key of ['home', 'archive', 'policy', ...projects.map((p) => p.id)]) {
    const url = pathFor(lang, key)
    assert(!routes.has(url))
    routes.set(url, { lang, key, html: read(url + 'index.html') })
  }
}
test('The sitemap lists all pages in both languages and only those pages', () => {
  const locations = [...read('/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
  assert.deepEqual(
    locations,
    [...routes.keys()].map((url) => site + url),
  )
  assert.ok(read('/robots.txt').includes(site + '/sitemap.xml'))
  assert.match(read('/404.html'), /noindex/)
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
    assert.ok(existsSync('dist/social-' + lang + '.jpg'))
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
  }
})
