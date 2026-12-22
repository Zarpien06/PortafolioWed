import { money, newRegister } from './register.js'
import { translator } from './content.js'

const lang = document.documentElement.lang
const t = translator(lang)
const get = (q) => document.querySelector(q)
const action = (key) => get('[data-action="' + key + '"]')
const demo = get('.counter')
let register = newRegister()
const books = [...demo.querySelectorAll('.pick')]

function help(s, operation) {
  if (!s.sold) {
    if (!s.total) return t('Selecciona un libro para comenzar.', 'Select a book to begin.')
    if (s.saving) return t('Se aplicó el 3×2. Registra la venta.', '3 for 2 applied. Record the sale.')
    if (s.selection[0] && s.selection[1])
      return t('Toca Cumbre para aplicar el 3×2.', 'Select Cumbre to apply the 3-for-2 deal.')
    return t('Puedes registrar la venta o agregar otro libro.', 'Record the sale or add another book.')
  }
  if (operation === 'resend')
    return (
      t('Recibo reconocido. El número de ventas sigue en ', 'Receipt recognized. Sales count unchanged at ') +
      s.synced +
      '.'
    )
  if (s.pending)
    return t(
      'Venta guardada en la caja. Conecta la red simulada para enviarla.',
      'Sale saved at the register. Reconnect to send it.',
    )
  if (!s.online)
    return t(
      'Este recibo ya se sincronizó. Puedes iniciar otra venta.',
      'Already synced. You can start a new sale.',
    )
  return t(
    'Venta sincronizada. Reenvía el recibo para probar si se duplica.',
    'Sale synced. Resend the receipt to test for duplicates.',
  )
}

function render(operation) {
  const s = register.state()
  books.forEach((book, i) => {
    book.setAttribute('aria-pressed', String(s.selection[i]))
    book.disabled = s.sold
  })
  get('#number').textContent = '#' + String(s.order).padStart(3, '0')
  action('network').setAttribute('aria-checked', String(s.online))
  get('.network span').textContent = s.online ? t('En línea', 'Online') : t('Sin red', 'Offline')
  for (const id of ['subtotal', 'saving', 'total']) {
    get('#' + id).textContent = (id === 'saving' && s.saving ? '−' : '') + money(s[id], lang)
  }
  get('.saved').classList.toggle('discount', s.saving > 0)
  for (const id of ['pending', 'synced']) get('#' + id).textContent = s[id]
  action('sell').hidden = s.sold
  action('sell').disabled = !s.total
  action('connect').hidden = !(s.sold && s.pending)
  action('resend').hidden = !(s.sold && s.online)
  action('next').hidden = !s.sold
  const guide = get('.guide')
  guide.textContent = help(s, operation)
  guide.classList.toggle('confirmed', operation === 'resend')
}

demo.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]')
  if (!button || button.disabled || button.hidden) return
  const { action: op, index } = button.dataset
  if (op === 'reset') register = newRegister()
  else register.step(op === 'connect' ? 'network' : op, Number(index))
  render(op)
  if (op === 'next') books[0].focus()
  else if (button.hidden) demo.querySelector('.slip .button:not([hidden])')?.focus({ preventScroll: true })
})
render()
demo.removeAttribute('inert')
const share = get('.copy-demo')
const label = share.querySelector('span')
const original = label.textContent
let timer
share.hidden = false
share.addEventListener('click', async () => {
  const url = location.origin + location.pathname
  try {
    await navigator.clipboard.writeText(url)
    clearTimeout(timer)
    label.textContent = t('Enlace copiado', 'Link copied')
    timer = setTimeout(() => {
      label.textContent = original
    }, 2500)
  } catch {
    window.prompt(t('Copia este enlace', 'Copy this link'), url)
  }
})
