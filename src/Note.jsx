import React from 'react'
import { ArrowLeft, ArrowRight, Smartphone, CloudCheck, Database, RefreshCw } from 'lucide-react'
import { home, pathFor } from './content.js'
import { notes } from './notes.js'

export function Flow({ t }) {
  return (
    <figure className="sync-flow">
      <figcaption>{t('Recorrido de un traspaso', 'A transfer in four steps')}</figcaption>
      <ol>
        {[
          [Smartphone, t('Escanear', 'Scan'), t('En el stand', 'At the stand')],
          [Database, t('Guardar', 'Save'), t('En SQLite', 'In SQLite')],
          [RefreshCw, t('Enviar', 'Send'), t('Al volver la red', 'When online')],
          [CloudCheck, t('Confirmar', 'Confirm'), t('Una sola vez', 'Just once')],
        ].map(([Icon, label, hint]) => (
          <li key={label}>
            <Icon size={22} />
            <strong>{label}</strong>
            <span>{hint}</span>
            <ArrowRight size={18} />
          </li>
        ))}
      </ol>
    </figure>
  )
}

export default function Note({ t, lang, page, list }) {
  const n = notes(lang).find((note) => note.id === page)
  return (
    <article className="wrap detail legal reading">
      <a className="back" href={home(lang) + '#notes'}>
        <ArrowLeft />
        {t('Notas técnicas', 'Technical notes')}
      </a>
      <p className="eyebrow">{n.tag}</p>
      <h1>
        {n.title}
        <span>.</span>
      </h1>
      <p className="byline">Oscar Cruz · {t('Desarrollador Full Stack', 'Full Stack Developer')}</p>
      <div className="story">
        <p>{n.intro}</p>
        {n.parts.map(([title, text], i) => (
          <React.Fragment key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
            {i === 0 && n.project === 'traspasos' && <Flow t={t} />}
          </React.Fragment>
        ))}
        <div className="related">
          <a href={pathFor(lang, n.project)}>
            {list.find((p) => p.id === n.project).title} <ArrowRight size={16} />
          </a>
          <a href={pathFor(lang, 'demo')}>
            {t('Probar la venta sin conexión', 'Try an offline sale')} <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </article>
  )
}
