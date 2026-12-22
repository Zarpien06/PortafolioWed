import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chromium, firefox, webkit } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { preview } from 'vite'
import { languages, pathFor } from '../src/content.js'
import { notes } from '../src/notes.js'
import { getProjects } from '../src/projects.js'

const engine = { chromium, firefox, webkit }[process.env.BROWSER || 'chromium']
const browser = await engine.launch(engine === chromium ? { executablePath: process.env.CHROMIUM_PATH } : {})
console.log(engine.name(), browser.version())
const port = { chromium: 4187, firefox: 4191, webkit: 4192 }[engine.name()]
const csp = readFileSync('dist/_headers', 'utf8').match(/Content-Security-Policy: (.+)/)[1]
const server = await preview({
  appType: 'mpa',
  preview: { host: '127.0.0.1', port, strictPort: true, headers: { 'Content-Security-Policy': csp } },
})
const context = await browser.newContext({
  baseURL: 'http://127.0.0.1:' + port,
  reducedMotion: 'reduce',
  ...(engine === chromium && { permissions: ['clipboard-read', 'clipboard-write'] }),
})
const page = await context.newPage()
const errors = []
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text())
})
page.on('pageerror', (e) => errors.push(e.message))
page.on('response', (r) => {
  if (r.status() >= 400) errors.push(r.status() + ' ' + r.url())
})
const widths = [
  280, 320, 344, 360, 375, 390, 412, 540, 621, 720, 741, 768, 820, 860, 912, 1024, 1031, 1280, 1440, 1920,
  2560,
]
const click = (selector) => page.locator(selector).click({ timeout: 3500 })
const checkSize = async (width) => {
  await page.setViewportSize({ width, height: width === 720 ? 480 : 840 })
  const overflow = await page.evaluate(async () => {
    await document.fonts.ready
    const targets = [...document.querySelectorAll('main a,button,summary,header a,footer a,input')].filter(
      (e) => e.offsetWidth > 0,
    )
    return [
      document.documentElement.scrollWidth,
      ...targets.map((e) => e.getBoundingClientRect().right),
    ].some((x) => x > innerWidth + 1)
  })
  assert(!overflow, 'Overflow at ' + width + ' in ' + page.url())
}
try {
  for (const lang of languages) {
    for (const key of [
      'home',
      'archive',
      'policy',
      'demo',
      'evolution',
      ...notes(lang).map((n) => n.id),
      ...getProjects(lang).map((p) => p.id),
    ]) {
      const url = pathFor(lang, key)
      await page.goto(url)
      if (key === 'demo') await page.waitForSelector('.counter:not([inert])', { timeout: 6500 })
      for (const w of [
        'home',
        'archive',
        'policy',
        'demo',
        'evolution',
        'note-flutter-sqlite',
        'traspasos',
      ].includes(key)
        ? widths
        : [280, 768, 1440])
        await checkSize(w)
      if (
        ['home', 'archive', 'policy', 'demo', 'evolution', 'note-flutter-sqlite', 'traspasos'].includes(key)
      ) {
        for (const w of [1366, 390]) {
          await checkSize(w)
          if (w === 390) await click('.theme')
          const result = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze()
          for (const violation of result.violations) {
            errors.push([
              url,
              w,
              violation.id,
              violation.nodes.map((n) => n.target).slice(0, 3),
              violation.nodes[0].failureSummary,
            ])
          }
          if (w === 390) await click('.theme')
        }
      }
    }
  }
  console.log('Checked both languages, all routes, responsive layouts and accessibility.')
  await checkSize(360)
  await page.goto('/')
  await click('.menu')
  assert.equal(await page.locator('#nav').isVisible(), true)
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('#nav').isVisible(), false)
  await click('.menu')
  await click('[data-section="education"]')
  await page.waitForURL('**/#education')
  await click('.more summary')
  assert.equal(await page.locator('.certs li:visible').count(), 12)
  await click('.theme')
  await click('.language summary')
  await click('.lang-list a[lang=en]')
  await page.waitForURL('**/en/#education', { timeout: 4000 })
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light')
  await click('.copy')
  await page.waitForFunction(
    (required) => {
      const status = document.querySelector('.copy-status')
      return (
        status.textContent === status.dataset.ok || (!required && status.textContent === status.dataset.fail)
      )
    },
    engine === chromium,
    { timeout: 3000 },
  )
  await click('.featured .text-link')
  await page.waitForURL('**/en/projects/')
  await click('[data-filter="demo"]')
  assert.equal(await page.locator('.card:visible').count(), 7)
  assert.equal(await page.locator('.quick-links a[href*="netlify.app"]:visible').count(), 6)
  await click('[data-filter="mobile"]')
  assert.equal(await page.locator('.card:visible').count(), 3)
  await page.locator('input').fill('  RiVerpod ')
  assert.equal(await page.locator('.card:visible').count(), 1)
  await page.locator('input').fill('nothinghere')
  await click('.empty button')
  assert.equal(await page.locator('.card:visible').count(), 14)
  await page.locator('input').fill('python')
  await click('a.case-link[href*="activos-ti"]')
  await click('.language summary')
  await click('.lang-list a[lang=es]')
  await page.waitForURL('**/proyectos/activos-ti/')
  assert.equal(await page.locator('html').getAttribute('lang'), 'es')
  await page.goto('/en/')
  const [download] = await Promise.all([page.waitForEvent('download'), click('.actions [download]')])
  assert.equal(download.suggestedFilename(), 'oscar-cruz-en.pdf')
  for (const lang of languages) {
    await page.goto(pathFor(lang, 'evolution'))
    const range = page.locator('.snapshots input')
    await click('[data-version="100"]')
    assert.equal(await range.inputValue(), '100')
    await click('[data-version="50"]')
    await range.press('ArrowRight')
    assert.equal(await range.inputValue(), '51')
    assert.equal(await range.getAttribute('aria-valuetext'), 'V1 51%, V2 49%')
    await click('[data-version="0"]')
    assert.equal(await range.inputValue(), '0')
    assert.ok(
      await page
        .locator('.snapshots img')
        .evaluateAll((images) => images.every((img) => img.naturalWidth > 0)),
    )
    await page.goto(pathFor(lang, 'home'))
    await click('.featured .simulation a')
    await page.waitForURL('**' + pathFor(lang, 'demo'), { timeout: 4000 })
    const number = async (id) => Number((await page.locator('#' + id).innerText()).replace(/[^0-9]/g, ''))
    const act = (name) => click('[data-action="' + name + '"]')
    const counters = async (pending, synced) => {
      assert.equal(await number('pending'), pending)
      assert.equal(await number('synced'), synced)
    }
    await click('[data-index="2"]')
    assert.equal(await number('subtotal'), 133000)
    assert.equal(await number('saving'), 36000)
    assert.equal(await number('total'), 97000)
    await act('sell')
    await counters(1, 0)
    await act('next')
    assert.ok(await page.locator('[data-action="sell"]').isDisabled())
    await click('[data-index="1"]')
    await act('sell')
    await counters(2, 0)
    await act('connect')
    await counters(0, 2)
    await act('resend')
    await act('resend')
    await counters(0, 2)
    assert.equal(await page.locator('.confirmed').count(), 1)
    await act('next')
    await click('[data-index="0"]')
    await act('sell')
    await counters(0, 3)
    await act('network')
    await act('reset')
    await counters(0, 0)
    assert.equal(await number('number'), 1)
    if (engine === chromium) {
      await click('.copy-demo')
      await page.waitForFunction(
        () => navigator.clipboard.readText().then((text) => text === location.href),
        null,
        { timeout: 2000 },
      )
    }
  }
  const staticPage = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 360, height: 740 },
  })
  for (const lang of languages) {
    await staticPage.goto('http://127.0.0.1:' + port + pathFor(lang, 'evolution'))
    assert.equal(await staticPage.locator('.snapshots img:visible').count(), 2)
    assert.equal(await staticPage.locator('.version-bar').isVisible(), false)
    await staticPage.goto('http://127.0.0.1:' + port + pathFor(lang, 'demo'))
    assert.ok(await staticPage.locator('.story').isVisible())
    assert.ok(await staticPage.locator('noscript p').isVisible())
    assert.equal(await staticPage.locator('.story .related a').count(), 2)
  }
  await staticPage.close()
  assert.deepEqual(errors, [])
  console.log(
    'Navigation, Escape, theme, language, clipboard, credentials, filters, download, independent POS simulator and HTML without JS OK.',
  )
} finally {
  if (errors.length) console.log(JSON.stringify(errors.slice(0, 5)))
  await browser.close()
  await server.close()
}
