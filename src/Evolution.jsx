import React from 'react'
import { ArrowLeft, ArrowRight, ChevronsLeftRight, MoveHorizontal } from 'lucide-react'
import { home, pathFor } from './content.js'

function Compare({ t }) {
  const versions = [
    t(
      'V1 de septiembre de 2025. Portada azul con un cohete y el mensaje «Construyo experiencias digitales que impulsan ideas».',
      'V1, September 2025. The blue page features a rocket and a headline about creating digital experiences.',
    ),
    t(
      'V2 de diciembre de 2026. Portada con mi avatar, especialidad, trabajo en la FILBo y acceso al CV.',
      'V2, December 2026. The home page features my avatar, specialty, work at the book fair and résumé link.',
    ),
  ]
  return (
    <figure className="compare">
      <div
        className="version-bar"
        hidden
        role="group"
        aria-label={t('Ver una versión completa o comparar', 'Show an entire version or compare')}
      >
        <button data-version="100">
          V1 <span>· {t('Antes', 'Before')}</span>
        </button>
        <button data-version="50">
          <ChevronsLeftRight size={16} />
          {t('Comparar', 'Compare')}
        </button>
        <button data-version="0">
          V2 <span>· {t('Ahora', 'Now')}</span>
        </button>
      </div>
      <div className="snapshots">
        {versions.map((alt, i) => (
          <picture key={alt}>
            <source
              media="(max-width: 550px)"
              srcSet={'/v' + (i + 1) + '-mobile.webp'}
              width="390"
              height="798"
            />
            <img alt={alt} width="1360" height="716" src={'/v' + (i + 1) + '.webp'} draggable="false" />
          </picture>
        ))}
        <span className="handle" hidden>
          <MoveHorizontal size={20} />
        </span>
        <input
          hidden
          type="range"
          min="0"
          max="100"
          defaultValue="50"
          step="1"
          aria-label={t('Porcentaje visible de la portada V1', 'Visible percentage of the V1 homepage')}
          aria-describedby="compare-help"
        />
      </div>
      <figcaption id="compare-help">
        <span className="compare-hint" hidden>
          {t(
            'Arrastra la línea, usa las flechas o elige una versión.',
            'Drag the divider, use the arrow keys or choose a version.',
          )}{' '}
        </span>
        {t(
          'V1 recreada del código original, sin datos personales de contacto ni edad.',
          'V1 recreated from the original code, with age and personal contact details omitted.',
        )}
      </figcaption>
    </figure>
  )
}

export function JourneyLink({ t, lang }) {
  return (
    <a className="journey-link" href={pathFor(lang, 'evolution')}>
      <span className="mini-compare" aria-hidden="true">
        <img
          src="/journey-thumb.webp"
          srcSet="/journey-thumb-224.webp 224w, /journey-thumb-320.webp 320w, /journey-thumb.webp 544w"
          sizes="auto, (max-width: 860px) min(30vw, 158px), (max-width: 1100px) 26vw, 302px"
          loading="lazy"
          width="544"
          height="286"
          alt=""
        />
        <ChevronsLeftRight size={22} />
      </span>
      <span className="journey-cta">
        <span>
          <small>V1 → V2</small>
          {t('Mi evolución', 'My journey')}
        </span>
        <ArrowRight size={18} />
      </span>
    </a>
  )
}

export default function Evolution({ lang, t }) {
  const events = [
    [
      'Sep 2025',
      t('V1 · Buscaba mi primera práctica', 'V1 · Looking for my first internship'),
      t(
        'El 9 de septiembre subí mi portafolio a GitHub. Estudiaba Análisis y Desarrollo de Software en el SENA y presenté seis proyectos. Con Full Paint Cars aprendí a pensar en lo que necesitaban dos personas distintas, el cliente y quien atendía el taller.',
        'On September 9, I uploaded my portfolio to GitHub. I was studying Software Analysis and Development at SENA and showcased six projects. Full Paint Cars taught me to think about two different users, a customer and a workshop employee.',
      ),
      [
        ['fpc', 'Full Paint Cars'],
        ['edumultipro', 'EduMultiPro'],
      ],
    ],
    [
      t('Ene – jul 2026', 'Jan – Jul 2026'),
      t('Siete meses de práctica en Grupo Planeta', 'Seven months as an intern at Grupo Planeta'),
      t(
        'Cuando hice la V1, todavía estaba aprendiendo Flutter. En la Feria Internacional del Libro de Bogotá lo usé para que un traslado entre stands pudiera continuar sin señal. También ajusté promociones y validaciones en la app del datáfono. En julio terminé el tecnólogo en el SENA.',
        'My first portfolio listed Flutter as a skill I was learning. At the Bogotá International Book Fair, I used it to keep stock transfers working without a signal. I also updated offers and payment checks in the card terminal app. In July I completed my SENA program.',
      ),
      [
        ['traspasos', 'Traspasos FILBo'],
        ['datafono', t('Datáfono', 'Card terminal')],
      ],
    ],
    [
      t('Desde sep 2026', 'Since Sep 2026'),
      t('Auxiliar de sistemas', 'IT Assistant'),
      t(
        'En Editorial Planeta Colombiana trabajo con quienes usan las herramientas a diario. En inventario, por ejemplo, la pregunta no acaba en cuántos equipos hay. Cuando uno vuelve a soporte, importa saber quién lo tenía, qué se reparó y si todavía está en garantía.',
        'At Editorial Planeta Colombiana, I work with the people who use our tools every day. Counting devices is only the beginning. When a laptop comes back for support, the team needs to know who had it, what was repaired and whether it is still under warranty.',
      ),
      [
        ['activos-ti', t('Activos TI', 'IT assets')],
        ['pos', t('POS para ferias', 'Book fair POS')],
      ],
    ],
    [
      t('Dic 2026', 'Dec 2026'),
      t('V2 · Ahora puedes probar mi trabajo', 'V2 · Now you can try my work'),
      t(
        'Pasé de mostrar seis proyectos a documentar catorce. Ahora puedes probar una de las decisiones que tomé para el punto de venta. Aplica un 3×2 en el simulador, registra la venta sin conexión y reenvía el recibo cuando vuelvas a conectarte. Verás una sola venta.',
        'I went from showing six projects to documenting fourteen. You can now try out a design decision from the point of sale project. Apply a 3-for-2 offer in the simulator, record a sale offline and resend the receipt when you reconnect. You’ll see a single sale.',
      ),
      [
        ['demo', t('Probar la demo', 'Try the demo')],
        ['archive', t('Todos los proyectos', 'All projects')],
      ],
    ],
  ]
  return (
    <article className="wrap evolution">
      <a className="back" href={home(lang) + '#experience'}>
        <ArrowLeft />
        {t('Volver a experiencia', 'Back to experience')}
      </a>
      <div className="chapter">
        <div>
          <p className="eyebrow">{t('MI EVOLUCIÓN', 'MY JOURNEY')} &nbsp; / &nbsp; V1 → V2</p>
          <h1>
            {t('Del SENA a Grupo Planeta', 'From SENA to Grupo Planeta')}
            <span>.</span>
          </h1>
          <p className="summary">
            {t(
              'Cuando hice mi primer portafolio buscaba dónde hacer las prácticas. Quince meses después, desarrollo aplicaciones para quienes venden y mueven libros en las ferias.',
              'When I built my first portfolio, I was looking for an internship. Fifteen months later, I build apps for the people who sell and move books at fairs.',
            )}
          </p>
          <p className="datespan">
            {t('Septiembre de 2025', 'September 2025')} <ArrowRight size={16} />{' '}
            {t('Diciembre de 2026', 'December 2026')}
          </p>
        </div>
        <Compare t={t} />
      </div>
      <section className="section split milestones">
        <div>
          <h2>
            {t('Lo que cambió', 'What changed')}
            <span>.</span>
          </h2>
        </div>
        <div className="timeline">
          {events.map(([date, title, body, links]) => (
            <article key={date}>
              <p className="eyebrow">{date}</p>
              <h3>{title}</h3>
              <p>{body}</p>
              <div className="related">
                {links.map(([id, label]) => (
                  <a key={id} href={pathFor(lang, id)}>
                    {label}
                    <ArrowRight size={14} />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </article>
  )
}
