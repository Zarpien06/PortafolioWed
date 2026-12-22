import React from 'react'
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CodeXml,
  Copy,
  Database,
  FileQuestion,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  CirclePlay,
  Search,
  ShieldCheck,
  Smartphone,
  Sun,
  X,
} from 'lucide-react'
import {
  siReact,
  siTypescript,
  siFlutter,
  siPython,
  siNodedotjs,
  siPostgresql,
  siDocker,
  siGit,
} from 'simple-icons'
import Demo from './Demo.jsx'
import Evolution, { JourneyLink } from './Evolution.jsx'
import Note, { Flow } from './Note.jsx'
import { notes } from './notes.js'
import Artwork from './Artwork.jsx'
import {
  links,
  translator,
  alternate,
  pathFor,
  archive,
  policy,
  home,
  cv,
  profile,
  certificates,
  policies,
} from './content.js'

function External({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  )
}

function Brand({ lang }) {
  return (
    <a className="brand" href={home(lang)}>
      <CodeXml aria-hidden="true" size={32} strokeWidth={2.6} />
      Oscar Cruz
    </a>
  )
}

function Header({ lang, page, t }) {
  const other = alternate(lang)
  const onHome = page === 'home'
  const section =
    page === 'evolution'
      ? 'experience'
      : page.startsWith('note-')
        ? 'skills'
        : ['404', 'policy'].includes(page)
          ? null
          : 'projects'
  const nav = [
    ['home', t('Inicio', 'Home')],
    ['projects', t('Proyectos', 'Projects')],
    ['experience', t('Experiencia', 'Experience')],
    ['skills', t('Habilidades', 'Skills')],
    ['education', t('Formación', 'Education')],
  ]
  const href = (id) => (onHome ? '' : home(lang)) + '#' + id
  return (
    <header>
      <a className="skip" href="#main">
        {t('Saltar al contenido', 'Skip to content')}
      </a>
      <div className="wrap bar">
        <Brand lang={lang} />
        <nav id="nav" aria-label={t('Navegación principal', 'Main navigation')}>
          {nav.map(([id, name]) => (
            <a
              key={id}
              data-section={id}
              aria-current={(onHome ? id === 'home' : id === section) ? 'location' : undefined}
              href={href(id)}
            >
              {name}
            </a>
          ))}
          <a className="mobile-contact" href={href('contact')}>
            {t('Contacto', 'Contact')}
          </a>
        </nav>
        <div className="tools">
          <details className="language">
            <summary aria-label={t('ES, idioma español', 'EN, English language')}>
              <Globe size={17} />
              {lang.toUpperCase()}
              <ChevronDown size={14} />
            </summary>
            <div className="lang-list">
              {['es', 'en'].map((l) => (
                <a
                  key={l}
                  href={page === '404' ? home(l) : pathFor(l, page)}
                  lang={l}
                  hrefLang={l}
                  aria-current={l === lang ? 'page' : undefined}
                  data-alt={l === other ? 'yes' : 'no'}
                >
                  {l === 'es' ? 'Español' : 'English'}
                  {l === lang && <Check size={16} />}
                </a>
              ))}
            </div>
          </details>
          <span className="divider" />
          <button
            className="theme icon-btn"
            aria-label={t('Cambiar tema claro u oscuro', 'Toggle light or dark mode')}
          >
            <Sun className="sun" size={21} />
            <Moon className="moon" size={21} />
          </button>
          <a className="button small" href={href('contact')}>
            {t('Contacto', 'Contact')}
            <ArrowUpRight size={17} />
          </a>
          <button
            className="menu icon-btn"
            aria-label={t('Menú de navegación', 'Navigation menu')}
            aria-controls="nav"
            aria-expanded="false"
          >
            <Menu className="open" />
            <X className="close" />
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero({ lang, t, data }) {
  return (
    <section className="hero" id="home">
      <div className="wrap intro">
        <div className="bio">
          <div className="meta">
            <span className="available">
              <i />
              {t('Abierto a oportunidades', 'Open to opportunities')}
            </span>
            <span className="city">
              <MapPin size={16} />
              Bogotá, Colombia
            </span>
          </div>
          <h1>
            Oscar Cruz<span>.</span>
          </h1>
          <p className="role">{data.role}</p>
          <p className="summary">{data.intro}</p>
          <div className="actions">
            <a className="button" href="#projects">
              {t('Ver proyectos', 'View projects')}
              <ArrowDown size={18} />
            </a>
            <a className="button secondary" href={cv(lang)} download>
              <ArrowDownToLine size={18} />
              {t('Descargar CV', 'Download CV')}
            </a>
          </div>
          <div className="socials">
            <External href={links.github}>
              <Github />
              GitHub
            </External>
            <External href={links.linkedin}>
              <Linkedin />
              LinkedIn
            </External>
            <a href={'mailto:' + links.email}>
              <Mail />
              {t('Correo', 'Email')}
            </a>
          </div>
        </div>
        <div className="visual" aria-hidden="true">
          <div className="grid-art" />
          <div className="symbols">
            <span>&lt;/&gt;</span>
            <span>{'{ }'}</span>
            <span>+</span>
            <span>+</span>
          </div>
          <img
            src="/oscar.webp"
            srcSet="/oscar-624.webp 624w, /oscar-720.webp 720w, /oscar.webp 1536w"
            sizes="(max-width:740px) 90vw, (max-width:1360px) 46vw, 614px"
            width="1536"
            height="1024"
            alt=""
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  )
}

function Projects({ list, t, lang, all = false }) {
  const categories = {
    all: t('Todos', 'All'),
    demo: t('En línea', 'Live sites'),
    web: 'Web',
    mobile: t('Móvil', 'Mobile'),
    data: t('Datos', 'Data'),
  }
  return (
    <section id="projects" className={'wrap section ' + (all ? 'archive' : 'featured')}>
      {all ? (
        <>
          <a className="back" href={home(lang) + '#projects'}>
            <ArrowLeft />
            {t('Volver al inicio', 'Back home')}
          </a>
          <h1>
            {t('Todos los proyectos', 'All projects')}
            <span>.</span>
          </h1>
          <div className="filters">
            <div className="choices" role="group" aria-label={t('Categoría', 'Category')}>
              {Object.entries(categories).map(([id, label]) => (
                <button type="button" key={id} data-filter={id} aria-pressed={id === 'all'}>
                  {label}
                </button>
              ))}
            </div>
            <label className="search">
              <Search size={18} />
              <input
                type="search"
                aria-label={t('Buscar proyectos o tecnologías', 'Search projects or technologies')}
                placeholder={t('Proyecto o tecnología', 'Project or technology')}
              />
            </label>
          </div>
          <p role="status" className="count" data-label={t('proyectos', 'projects')}>
            {list.length} {t('proyectos', 'projects')}
          </p>
          <div className="empty" hidden>
            <p>{t('No encontré proyectos con esos filtros.', 'No projects matched your filters.')}</p>
            <button className="button secondary" type="button">
              {t('Limpiar filtros', 'Clear filters')}
            </button>
          </div>
        </>
      ) : (
        <div className="section-head">
          <h2>
            {t('Proyectos destacados', 'Featured projects')}
            <span>.</span>
          </h2>
          <a className="text-link" href={archive(lang)}>
            {t('Ver todos', 'View all')}
            <ArrowRight size={18} />
          </a>
        </div>
      )}
      <div className="cards">
        {(all ? list : list.slice(0, 3)).map((p) => (
          <article
            className="card"
            data-live={p.demo || p.simulation ? 'yes' : undefined}
            key={p.id}
            data-type={p.type}
            data-words={p.tools.join(' ') + ' ' + categories[p.type]}
          >
            <a className="case-link" href={pathFor(lang, p.id)}>
              <div className="cover">
                <Artwork lang={lang} project={p} />
              </div>
              <div className="caption">
                <div className="card-title">
                  {all ? <h2>{p.title}</h2> : <h3>{p.title}</h3>}
                  <ArrowUpRight size={21} />
                </div>
                <p>{p.summary}</p>
                <div className="tags">
                  {p.tools.slice(0, 3).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </a>
            {p.simulation && (
              <div className="quick-links simulation">
                <a href={pathFor(lang, 'demo')}>
                  <CirclePlay size={18} />
                  {t('Probar venta sin conexión', 'Try an offline sale')}
                  <ArrowRight size={16} />
                </a>
              </div>
            )}
            {all && (p.demo || p.repo) && (
              <div className="quick-links">
                {p.demo && (
                  <External
                    href={p.demo}
                    aria-label={
                      (p.siteLabel || t('Ver demo', 'Live demo') + (p.webgl ? ' · WebGL' : '')) +
                      ' ' +
                      p.title
                    }
                  >
                    {p.siteLabel || t('Ver demo', 'Live demo') + (p.webgl ? ' · WebGL' : '')}
                    <ArrowUpRight size={15} />
                  </External>
                )}
                {p.repo && (
                  <External href={links.github + '/' + p.repo} aria-label={'GitHub · ' + p.title}>
                    <Github size={16} />
                    GitHub
                  </External>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
      {!all && (
        <div className="public-work">
          <h3>{t('Proyectos públicos', 'Public projects')}</h3>
          {['leyya', 'nexus', 'darkhold'].map((key) => {
            const p = list.find((item) => item.id === key)
            const name = key === 'leyya' ? 'LeyYa Colombia' : p.title
            return (
              <div key={key}>
                <External href={p.demo}>
                  {name} <ArrowUpRight size={16} />
                </External>
                {p.repo && (
                  <External href={links.github + '/' + p.repo} aria-label={'GitHub · ' + name}>
                    <Github size={17} />
                  </External>
                )}
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

function Experience({ data, t, lang, list }) {
  return (
    <section id="experience" className="wrap section split">
      <div>
        <h2>
          {t('Experiencia', 'Experience')}
          <span>.</span>
        </h2>
        <a href={cv(lang)} download className="text-link">
          <ArrowDownToLine size={18} />
          {t('Hoja de vida en PDF', 'Résumé in PDF')}
        </a>
        <JourneyLink t={t} lang={lang} />
      </div>
      <div className="timeline">
        {data.jobs.map((job) => (
          <article key={job.role}>
            <div className="line">
              <h3>{job.role}</h3>
              <span className="date">{job.date}</span>
            </div>
            <div className="org">
              <BriefcaseBusiness size={16} />
              {job.company}
            </div>
            <p>{job.text}</p>
            {!!job.projects.length && (
              <div className="related">
                {job.projects.map((key) => (
                  <a href={pathFor(lang, key)} key={key}>
                    {list.find((p) => p.id === key).title}
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

function Skills({ data, t, lang, list }) {
  const icons = [Smartphone, CodeXml, Database]
  return (
    <section id="skills" className="wrap section">
      <h2>
        {t('Habilidades', 'Skills')}
        <span>.</span>
      </h2>
      <div className="stack">
        {[siReact, siTypescript, siFlutter, siPython, siNodedotjs, siPostgresql, siDocker, siGit].map(
          (icon) => (
            <span key={icon.title}>
              <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
                <path d={icon.path} />
              </svg>
              {icon.title}
            </span>
          ),
        )}
      </div>
      <div className="skills">
        {data.focus.map(([name, desc, id], i) => {
          const Icon = icons[i]
          return (
            <div key={name}>
              <h3>
                <Icon size={20} />
                {name}
              </h3>
              <p>{desc}</p>
              <a href={pathFor(lang, id)} className="text-link">
                {list.find((p) => p.id === id).title} <ArrowRight size={16} />
              </a>
            </div>
          )
        })}
      </div>
      <details className="toolbox">
        <summary>
          {t('Todas las tecnologías y herramientas', 'All technologies and tools')} <ChevronDown size={17} />
        </summary>
        <div className="skills">
          {data.skills.map(([name, text]) => (
            <div key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </details>
      <div className="split lab" id="notes">
        <h3>{t('Notas técnicas', 'Technical notes')}</h3>
        <div>
          {notes(lang).map((note) => (
            <a key={note.id} href={pathFor(lang, note.id)} className="note-link">
              <span>
                <small>{note.tag}</small>
                {note.title}
              </span>
              <ArrowRight size={19} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Education({ lang, t, data }) {
  function credential([name, issuer, date]) {
    const formatted = new Intl.DateTimeFormat(lang, {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(date + '-01'))
    return (
      <li key={name}>
        <Award size={20} />
        <div>
          <h4>{name}</h4>
          <p>
            {issuer} · <time dateTime={date}>{formatted}</time>
          </p>
        </div>
      </li>
    )
  }
  return (
    <section id="education" className="wrap section">
      <h2>
        {t('Formación', 'Education')}
        <span>.</span>
      </h2>
      <div className="degree">
        <GraduationCap size={32} />
        <div>
          <h3>{data.degree}</h3>
          <p>Servicio Nacional de Aprendizaje (SENA) · Bogotá</p>
        </div>
        <div className="date">{data.dates}</div>
      </div>
      <div className="section-head">
        <h3>{t('Cursos y certificaciones', 'Courses and credentials')}</h3>
        <External className="text-link" href={links.credly}>
          {t('Ver 8 insignias en Credly', 'View 8 badges on Credly')}
          <ArrowUpRight size={17} />
        </External>
      </div>
      <ul className="certs">{certificates.slice(0, 4).map(credential)}</ul>
      <details className="more">
        <summary>
          <span className="expand">{t('Ver las otras 8 credenciales', 'View 8 more credentials')}</span>
          <span className="collapse">{t('Mostrar menos', 'Show fewer')}</span>
          <ChevronDown size={18} />
        </summary>
        <ul className="certs">{certificates.slice(4).map(credential)}</ul>
      </details>
      <p className="community">
        {t(
          'Formación complementaria en ciberseguridad, IA y datos con AvanzaTEC y Cisco Networking Academy. Asistí a DevFest Bogotá 2026 y participo en Google Developer Program.',
          'Additional training in cybersecurity, AI and data through AvanzaTEC and Cisco Networking Academy. I attended DevFest Bogotá 2026 and participate in the Google Developer Program.',
        )}
      </p>
    </section>
  )
}

function Contact({ t }) {
  return (
    <section id="contact">
      <div className="wrap">
        <h2>
          {t('Hablemos', 'Get in touch')}
          <span>.</span>
        </h2>
        <p>
          {t(
            'Busco oportunidades de desarrollo full stack. Si tienes un proyecto o una vacante en mente, escríbeme.',
            'I’m looking for full stack development roles. If you have a project or an opening in mind, I’d love to hear from you.',
          )}
        </p>
        <div className="contact-links">
          <a className="text-link" href={'mailto:' + links.email}>
            <Mail size={20} />
            {links.email}
          </a>
          <button className="icon-btn copy" aria-label={t('Copiar correo', 'Copy email')}>
            <Copy size={17} />
          </button>
          <External className="button secondary" href={links.linkedin}>
            LinkedIn
            <ArrowUpRight size={17} />
          </External>
        </div>
        <div
          role="status"
          className="copy-status"
          data-ok={t('Correo copiado', 'Email copied')}
          data-fail={t('Selecciona el correo para copiarlo.', 'Select the address to copy it.')}
        />
      </div>
    </section>
  )
}

function CaseStudy({ t, lang, page, list }) {
  const p = list.find((project) => project.id === page)
  const next = list[(list.indexOf(p) + 1) % list.length]
  return (
    <article className="wrap detail">
      <a className="back" href={archive(lang)}>
        <ArrowLeft />
        {t('Todos los proyectos', 'All projects')}
      </a>
      <div className="case-intro">
        <div>
          <p className="eyebrow">
            {p.work
              ? t('Experiencia profesional', 'Professional work')
              : t('Proyecto de portafolio', 'Portfolio project')}
          </p>
          <h1>
            {p.title}
            <span>.</span>
          </h1>
          <p className="summary">{p.summary}</p>
          <div className="tags">
            {p.tools.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          {p.simulation && (
            <div className="case-actions">
              <a className="button" href={pathFor(lang, 'demo')}>
                <CirclePlay size={19} />
                {t('Probar simulador', 'Try the simulator')}
              </a>
            </div>
          )}
          {(p.demo || p.repo) && (
            <div className="case-actions">
              {p.demo && (
                <External className="button" href={p.demo}>
                  {p.siteLabel || t('Ver demo', 'Live demo')} <ArrowUpRight size={16} />
                </External>
              )}
              {p.repo && (
                <External className="button secondary" href={links.github + '/' + p.repo}>
                  <Github size={18} />
                  {t('Repositorio público', 'Public repository')}
                </External>
              )}
            </div>
          )}
          {p.webgl && (
            <p className="compat">
              {t(
                'La demo usa WebGL. Si tu navegador no muestra la escena 3D, puedes revisar el código en GitHub.',
                'The demo uses WebGL. If your browser cannot display the 3D scene, you can explore the code on GitHub.',
              )}
            </p>
          )}
        </div>
        <div className="cover">
          <Artwork project={p} lang={lang} />
        </div>
      </div>
      <div className="story">
        <h2>{t('El reto', 'The challenge')}</h2>
        <p>{p.problem}</p>
        <h2>{t('Qué hice y por qué', 'What I did and why')}</h2>
        <p>{p.approach}</p>
        {p.id === 'traspasos' && <Flow t={t} />}
        {p.design && (
          <>
            <h2>{t('Cómo se sincronizan las ventas', 'How sales sync')}</h2>
            <p>{p.design}</p>
          </>
        )}
        <h2>{p.simulation ? t('Resultados del piloto', 'Pilot results') : t('Resultado', 'Outcome')}</h2>
        <p>{p.result}</p>
        {p.work && (
          <p className="note">
            <ShieldCheck size={20} />
            {t(
              'Proyecto interno. La ilustración es conceptual y los datos son de ejemplo.',
              'Internal project. The illustration is a mockup with sample data.',
            )}
          </p>
        )}
        {['traspasos', 'pos', 'datafono'].includes(p.id) && (
          <div className="related">
            <a href={pathFor(lang, p.id === 'traspasos' ? 'note-flutter-sqlite' : 'note-qa')}>
              {p.id === 'traspasos'
                ? t('Cómo funciona la sincronización', 'How synchronization works')
                : t('Cómo pruebo una demo', 'How I test a demo')}{' '}
              <ArrowRight size={15} />
            </a>
          </div>
        )}
        {p.related && p.related !== next.id && (
          <div className="related">
            <a href={pathFor(lang, p.related)}>
              {list.find((it) => it.id === p.related).title} <ArrowRight size={15} />
            </a>
          </div>
        )}
        <a className="text-link" href={pathFor(lang, next.id)}>
          {t('Siguiente proyecto', 'Next project')} · {next.title}
          <ArrowRight size={18} />
        </a>
      </div>
    </article>
  )
}

function Policy({ lang, t }) {
  return (
    <article className="wrap detail legal">
      <a className="back" href={home(lang)}>
        <ArrowLeft />
        {t('Volver al inicio', 'Back home')}
      </a>
      <h1>
        {t('Privacidad y uso', 'Privacy and use')}
        <span>.</span>
      </h1>
      <div className="story">
        {policies(lang).map(([title, body]) => (
          <React.Fragment key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </React.Fragment>
        ))}
        <a className="text-link" href={'mailto:' + links.email}>
          {links.email}
        </a>
        <br />
        <External href="https://www.netlify.com/privacy/" className="text-link">
          {t('Política de Netlify', 'Netlify privacy policy')}
          <ArrowUpRight size={16} />
        </External>
      </div>
    </article>
  )
}

export default function App({ lang, page, list }) {
  const t = translator(lang)
  const data = profile(lang)
  const props = { lang, t, page, data, list }
  return (
    <>
      <Header {...props} />
      <main id="main">
        {page === 'home' ? (
          <>
            <Hero {...props} />
            <Projects {...props} />
            <Experience {...props} />
            <Skills {...props} />
            <Education {...props} />
            <Contact {...props} />
          </>
        ) : page === 'archive' ? (
          <Projects {...props} all />
        ) : page === 'evolution' ? (
          <Evolution {...props} />
        ) : page.startsWith('note-') ? (
          <Note {...props} />
        ) : page === 'demo' ? (
          <Demo {...props} />
        ) : page === 'policy' ? (
          <Policy {...props} />
        ) : page === '404' ? (
          <section className="wrap detail">
            <FileQuestion />
            <h1>
              404<span>.</span>
            </h1>
            <p>{t('Esta página no existe.', 'This page does not exist.')}</p>
            <a className="button" href={home(lang)}>
              {t('Volver al inicio', 'Back home')}
            </a>
          </section>
        ) : (
          <CaseStudy {...props} />
        )}
      </main>
      <footer>
        <div className="wrap">
          <span>© 2026 Oscar Cruz</span>
          <a href={pathFor(lang, 'evolution')}>{t('Mi evolución', 'My journey')}</a>
          <a href={policy(lang)}>{t('Privacidad y uso', 'Privacy and use')}</a>
          <a href="#top">
            {t('Volver arriba', 'Back to top')}
            <ArrowUp size={16} />
          </a>
        </div>
      </footer>
    </>
  )
}
