import React from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CirclePlus,
  CloudCheck,
  Link2,
  ReceiptText,
  RotateCcw,
  WifiOff,
  Wifi,
} from 'lucide-react'
import { pathFor, home } from './content.js'
import { Book, titles } from './Books.jsx'
import { money, prices, newRegister } from './register.js'

export default function Demo({ t, lang }) {
  const initial = newRegister().state()
  return (
    <article className="wrap pos-demo">
      <div className="demo-nav">
        <a href={pathFor(lang, 'pos')} className="back">
          <ArrowLeft />
          {t('Proyecto POS', 'POS case study')}
        </a>
        <button className="copy-demo text-link" hidden>
          <Link2 size={17} />
          <span role="status">{t('Copiar enlace', 'Copy link')}</span>
        </button>
      </div>
      <p className="eyebrow">{t('DEMO INTERACTIVA', 'INTERACTIVE DEMO')}</p>
      <h1>
        {t('Una venta sin conexión', 'An offline sale')}
        <span>.</span>
      </h1>
      <p className="demo-blurb">
        {t(
          'Simula una venta en una feria del libro y comprueba qué pasa al enviar dos veces el mismo recibo.',
          'Simulate a sale at a book fair and see what happens when you send the same receipt twice.',
        )}
      </p>
      <noscript>
        <p>
          {t(
            'Activa JavaScript para probar la caja. Más abajo puedes leer cómo funciona.',
            'Enable JavaScript to try the register. You can also read how it works below.',
          )}
        </p>
      </noscript>
      <section className="counter" inert aria-label={t('Simulador de caja', 'Register simulator')}>
        <div className="catalog">
          <div className="counter-head">
            <h2>{t('Elige tus libros', 'Pick your books')}</h2>
            <button className="start-over" data-action="reset">
              <RotateCcw size={15} />
              {t('Reiniciar', 'Reset')}
            </button>
          </div>
          <div className="shelf">
            {titles.map((title, i) => (
              <button
                key={title}
                className="pick"
                aria-pressed={initial.selection[i]}
                data-action="book"
                data-index={i}
              >
                <Book index={i} />
                <span className="pick-title">
                  <CirclePlus size={17} />
                  <Check size={17} />
                  {title}
                </span>
                <span className="price">{money(prices[i], lang)}</span>
              </button>
            ))}
          </div>
          <div className="offer">
            <span>{t('3×2', '3 for 2')}</span>
            <p>
              {t(
                'Elige los tres títulos y el de menor precio va gratis.',
                'Pick all three titles and get the cheapest one free.',
              )}
            </p>
          </div>
        </div>
        <div className="slip">
          <div className="counter-head">
            <h2>
              <ReceiptText size={20} />
              {t('Caja', 'Till')} <span id="number">#001</span>
            </h2>
            <button
              data-action="network"
              className="network"
              role="switch"
              aria-checked="false"
              aria-label={t('Conexión simulada', 'Simulated connection')}
            >
              <Wifi size={16} />
              <WifiOff size={16} />
              <span>{t('Sin red', 'Offline')}</span>
              <i />
            </button>
          </div>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd id="subtotal">{money(initial.subtotal, lang)}</dd>
            </div>
            <div className="saved">
              <dt>{t('Descuento 3×2', '3-for-2 discount')}</dt>
              <dd id="saving">{money(initial.saving, lang)}</dd>
            </div>
            <div className="sum">
              <dt>
                Total <small>COP</small>
              </dt>
              <dd id="total">{money(initial.total, lang)}</dd>
            </div>
          </dl>
          <p className="guide" role="status" aria-atomic="true">
            {t('Toca Cumbre para aplicar el 3×2.', 'Select Cumbre to apply the 3-for-2 deal.')}
          </p>
          <button data-action="sell" className="button">
            {t('Registrar venta', 'Record sale')}
            <ArrowRight size={18} />
          </button>
          <button data-action="connect" className="button" hidden>
            <CloudCheck size={18} />
            {t('Conectar y sincronizar', 'Connect and sync')}
          </button>
          <button data-action="resend" className="button" hidden>
            <RotateCcw size={17} />
            {t('Reenviar recibo', 'Resend receipt')}
          </button>
          <button data-action="next" className="text-link" hidden>
            {t('Nueva venta', 'New sale')}
            <ArrowRight size={16} />
          </button>
          <div className="queue">
            <span>
              {t('Pendientes', 'Pending')} <b id="pending">0</b>
            </span>
            <span>
              {t('Sincronizadas', 'Synced')} <b id="synced">0</b>
            </span>
          </div>
        </div>
      </section>
      <p className="disclaimer">
        {t(
          'Simulación local con datos ficticios. No procesa pagos ni cambia tu conexión real. El estado se borra al recargar.',
          'Local simulation with fictional data. No payments are processed and your real connection is unaffected. Reloading resets the demo.',
        )}
      </p>
      <section className="story">
        <h2>{t('¿Cómo se registra una venta sin internet?', 'How does a register record sales offline?')}</h2>
        <p>
          {t(
            'En esta demo cada venta recibe un número antes del primer envío. Si la caja está sin conexión, guarda el recibo en una cola hasta que vuelvas a conectarla. Prueba a registrar varias ventas antes de activar la conexión simulada y observa cómo cambia el contador.',
            'In this demo each sale gets a number before the first send. When the register is offline, the receipt waits in a queue until you reconnect. Try recording several sales before switching the simulated connection on and watch the counters change.',
          )}
        </p>
        <h2>{t('¿Por qué no se duplica el recibo?', 'Why doesn’t the receipt appear twice?')}</h2>
        <p>
          {t(
            'A veces una venta llega a su destino, pero la respuesta se pierde. Al reintentar, la caja usa el número original. Si el destino ya lo reconoció, mantiene una sola venta. Esta propiedad se llama idempotencia.',
            'Sometimes a sale arrives but the confirmation gets lost. On retry, the register sends the original number. If the recipient has already recorded it, the sale is counted only once. This property is called idempotency.',
          )}
        </p>
        <p>
          {t(
            'Construí este ejemplo para explicar el concepto. Aquí la caja y el destino se simulan en memoria. En un sistema real hay que conservar la cola incluso si se apaga el equipo y distinguir las ventas de distintas cajas.',
            'I built this example to illustrate the concept. Both sides run in memory here. In a real system, the queue needs to survive a power failure and distinguish transactions from different registers.',
          )}
        </p>
        <div className="related">
          <a href={pathFor(lang, 'pos')}>
            {t('POS con Laravel y React', 'Laravel and React POS')} <ArrowRight size={15} />
          </a>
          <a href={pathFor(lang, 'datafono')}>
            {t('Datáfono con Flutter', 'Flutter card terminal')} <ArrowRight size={15} />
          </a>
        </div>
        <a className="text-link" href={home(lang) + '#contact'}>
          {t('¿Trabajamos juntos? Escríbeme', 'Interested in working together? Get in touch')}
          <ArrowRight size={18} />
        </a>
      </section>
    </article>
  )
}
