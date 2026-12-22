// Standalone teaching example. This state lives only in the current tab, in memory.
export const prices = [52000, 45000, 36000]
export const money = (n, lang) => '$' + n.toLocaleString(lang === 'es' ? 'es-CO' : 'en-US')

export function newRegister() {
  let online = false
  let order = 1
  let receipt = null
  let selection = [true, true, false]
  const waiting = new Map()
  const recorded = new Map()

  function totals() {
    const items = prices.filter((_, i) => selection[i])
    const subtotal = items.reduce((sum, price) => sum + price, 0)
    const saving = items.length === 3 ? Math.min(...items) : 0
    return { subtotal, saving, total: subtotal - saving }
  }
  function send(ticket) {
    if (!online) waiting.set(ticket.id, ticket)
    else if (!recorded.has(ticket.id)) recorded.set(ticket.id, ticket)
  }
  function step(action, i) {
    switch (action) {
      case 'book':
        if (!receipt && i in prices) selection[i] = !selection[i]
        break
      case 'network':
        online = !online
        if (online) {
          for (const ticket of waiting.values()) send(ticket)
          waiting.clear()
        }
        break
      case 'sell':
        if (receipt || !totals().total) return
        receipt = { id: order, ...totals() }
        send(receipt)
        break
      case 'resend':
        if (receipt && online) send(receipt)
        break
      case 'next':
        if (!receipt) return
        order++
        receipt = null
        selection = [false, false, false]
        break
    }
  }
  function state() {
    return {
      online,
      order,
      sold: !!receipt,
      selection: [...selection],
      pending: waiting.size,
      synced: recorded.size,
      ...totals(),
    }
  }
  return { step, state }
}
