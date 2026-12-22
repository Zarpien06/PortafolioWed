import assert from 'node:assert/strict'
import { chromium } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { preview } from 'vite'
import { languages, pathFor } from '../src/content.js'
import { getProjects } from '../src/projects.js'

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const server = await preview({
  appType: 'mpa',
  preview: { host: '127.0.0.1', port: 4187, strictPort: true },
})
const context = await browser.newContext({
  baseURL: 'http://127.0.0.1:4187',
  reducedMotion: 'reduce',
  permissions: ['clipboard-read', 'clipboard-write'],
})
const page = await context.newPage()
const errors = []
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
    for (const key of ['home', 'archive', 'policy', ...getProjects(lang).map((p) => p.id)]) {
      const url = pathFor(lang, key)
      await page.goto(url)
      for (const w of ['home', 'archive', 'policy', 'traspasos'].includes(key) ? widths : [280, 768, 1440])
        await checkSize(w)
      if (['home', 'archive', 'policy', 'traspasos'].includes(key)) {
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
    () => document.querySelector('.copy-status').textContent === 'Email copied',
    null,
    { timeout: 3000 },
  )
  await click('.featured .text-link')
  await page.waitForURL('**/en/projects/')
  await click('[data-filter="demo"]')
  assert.equal(await page.locator('.card:visible').count(), 6)
  assert.equal(await page.locator('.quick-links a[href*="netlify.app"]:visible').count(), 6)
  await click('[data-filter="mobile"]')
  assert.equal(await page.locator('.card:visible').count(), 2)
  await page.locator('input').fill('  RiVerpod ')
  assert.equal(await page.locator('.card:visible').count(), 1)
  await page.locator('input').fill('nothinghere')
  await click('.empty button')
  assert.equal(await page.locator('.card:visible').count(), 13)
  await page.locator('input').fill('python')
  await click('a.case-link[href*="activos-ti"]')
  await click('.language summary')
  await click('.lang-list a[lang=es]')
  await page.waitForURL('**/proyectos/activos-ti/')
  assert.equal(await page.locator('html').getAttribute('lang'), 'es')
  await page.goto('/en/')
  const [download] = await Promise.all([page.waitForEvent('download'), click('.actions [download]')])
  assert.equal(download.suggestedFilename(), 'oscar-cruz-en.pdf')
  assert.deepEqual(errors, [])
  console.log('Navigation, Escape, theme, language, clipboard, credentials, filters and download OK.')
} finally {
  if (errors.length) console.log(JSON.stringify(errors.slice(0, 5)))
  await browser.close()
  await server.close()
}
