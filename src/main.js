const root = document.documentElement
const theme = document.querySelector('.theme')
const menu = document.querySelector('.menu')
const nav = document.querySelector('#nav')
const language = document.querySelector('.language')
const languageControl = language.querySelector('summary')

theme.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light'
  root.dataset.theme = next
  document.querySelector('meta[name="theme-color"]').content = next === 'light' ? '#fcfcff' : '#0c0c10'
  try {
    localStorage.setItem('oc-theme', next)
  } catch {
    /* Use the choice for this page. */
  }
})

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.toggleAttribute('data-open', open)
}

menu.addEventListener('click', () => {
  const open = !nav.hasAttribute('data-open')
  toggleMenu(open)
  if (open) nav.querySelector('a').focus()
})
nav.addEventListener('click', () => toggleMenu(false))
function dismiss(event) {
  if (!language.contains(event.target)) language.open = false
  if (!nav.contains(event.target) && !menu.contains(event.target)) toggleMenu(false)
}
document.addEventListener('click', dismiss)
document.addEventListener('focusin', dismiss)
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  if (language.open) {
    language.open = false
    languageControl.focus()
  } else if (nav.hasAttribute('data-open')) {
    toggleMenu(false)
    menu.focus()
  }
})
const narrow = matchMedia('(max-width:1030px)')
if (narrow.addEventListener) narrow.addEventListener('change', () => toggleMenu(false))
else narrow.addListener(() => toggleMenu(false))

if (document.querySelector('.hero')) {
  const links = [...nav.querySelectorAll('a')]
  const sections = links.map((a) => document.getElementById(a.hash.slice(1)))
  let active
  function markCurrent() {
    const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 3
    let index = links.length - 1
    if (!atEnd) {
      while (index > 0 && sections[index].getBoundingClientRect().top > 140) index--
    }
    if (active === index) return
    active = index
    links.forEach((a, i) => {
      if (i === active) a.setAttribute('aria-current', 'location')
      else a.removeAttribute('aria-current')
    })
    language.querySelectorAll('a').forEach((a) => {
      a.hash = active ? links[active].hash : ''
    })
  }
  markCurrent()
  window.addEventListener('scroll', markCurrent, { passive: true })
  window.addEventListener('resize', markCurrent)
  window.addEventListener('pageshow', markCurrent)

  const button = document.querySelector('.copy')
  const status = document.querySelector('.copy-status')
  let timer
  button.addEventListener('click', async () => {
    clearTimeout(timer)
    const address = document.querySelector('.contact-links .text-link')
    try {
      await navigator.clipboard.writeText(address.textContent)
      status.textContent = status.dataset.ok
    } catch {
      window.getSelection()?.selectAllChildren(address)
      status.textContent = status.dataset.fail
    }
    timer = setTimeout(() => {
      status.textContent = ''
    }, 3500)
  })
}

const search = document.querySelector('.search input')
if (search) {
  const clean = (text) =>
    text
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .trim()
  const items = [...document.querySelectorAll('.card')].map((card) => ({
    card,
    text: clean(card.querySelector('.caption').textContent + ' ' + card.dataset.words),
  }))
  const filters = [...document.querySelectorAll('[data-filter]')]
  const count = document.querySelector('.count')
  const empty = document.querySelector('.empty')
  const key = 'oc-projects'
  let filter = 'all'
  function showResults() {
    const words = clean(search.value).split(/\s+/)
    let visible = 0
    for (const { card, text } of items) {
      card.hidden =
        !(
          filter === 'all' || (filter === 'demo' ? card.dataset.live === 'yes' : filter === card.dataset.type)
        ) || !words.every((word) => text.includes(word))
      if (!card.hidden) visible++
    }
    for (const b of filters) b.setAttribute('aria-pressed', String(filter === b.dataset.filter))
    count.textContent =
      visible + ' ' + (visible === 1 ? count.dataset.label.slice(0, -1) : count.dataset.label)
    empty.hidden = visible !== 0
    history.replaceState({ ...history.state, [key]: { filter, value: search.value } }, '')
  }
  for (const b of filters)
    b.addEventListener('click', () => {
      filter = b.dataset.filter
      showResults()
    })
  search.addEventListener('input', showResults)
  empty.querySelector('button').addEventListener('click', () => {
    filter = 'all'
    search.value = ''
    showResults()
    search.focus()
  })
  if (history.state?.[key]) {
    filter = history.state[key].filter
    search.value = history.state[key].value
    showResults()
  }
}

if (document.querySelector('.pos-demo')) import('./demo.js')
