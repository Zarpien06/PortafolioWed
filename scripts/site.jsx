import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises'
import { build, preview } from 'vite'
import App from '../src/App.jsx'
import {
  site,
  home,
  archive,
  pathFor,
  profile,
  translator,
  languages,
  links,
  alternate,
  cv,
} from '../src/content.js'
import { getProjects } from '../src/projects.js'
import { notes } from '../src/notes.js'
import { resume } from './resume.js'
import { prepareTemplates } from './delivery.js'

const dev = process.argv.includes('--dev')
const indexable = !process.env.CONTEXT || process.env.CONTEXT === 'production'
const previewAttribute = process.env.CONTEXT === 'deploy-preview' ? ' data-deploy-preview' : ''
// Keep canonical links on the public domain. Preview images and PDF links must work before launch.
const previewURL = process.env.DEPLOY_PRIME_URL
const assetOrigin = !indexable && previewURL ? new URL(previewURL).origin : site
const routes = []

function meta(lang, key, list) {
  const t = translator(lang)
  const data = profile(lang)
  const note = notes(lang).find((n) => n.id === key)
  const project = list.find((p) => p.id === key)
  const url = site + pathFor(lang, key)
  const alt = alternate(lang)
  const titles = {
    home: 'Oscar Cruz | ' + data.role + t(' en Bogotá, Colombia', ' in Bogotá, Colombia'),
    evolution: t(
      'Del SENA a Grupo Planeta | Evolución de Oscar Cruz',
      'From SENA to Grupo Planeta | Oscar Cruz’s journey',
    ),
    archive: t('Proyectos de software', 'Software projects') + ' | Oscar Cruz',
    demo: t('Demo de punto de venta sin conexión | Oscar Cruz', 'Offline point of sale demo | Oscar Cruz'),
    policy: t('Privacidad y uso', 'Privacy and use') + ' | Oscar Cruz',
    404: t('Página no encontrada', 'Page not found') + ' | Oscar Cruz',
  }
  const descriptions = {
    home: t(
      'Oscar Cruz, desarrollador full stack en Bogotá. Aplicaciones web y móviles con React, Flutter y Python. Experiencia en Grupo Planeta y formación en el SENA.',
      'Oscar Cruz, full stack developer in Bogotá. Web and mobile applications with React, Flutter and Python. Work at Grupo Planeta and software training at SENA.',
    ),
    evolution: t(
      'Compara las dos versiones del portafolio de Oscar Cruz, desde su formación en el SENA y siete meses de práctica hasta su trabajo en Grupo Planeta.',
      'Compare two versions of Oscar Cruz’s portfolio, from studying at SENA through a seven-month internship to his current role at Grupo Planeta.',
    ),
    archive: t(
      'Proyectos de Oscar Cruz en desarrollo web, aplicaciones móviles y automatización de datos. Explora el problema y la solución de cada proyecto.',
      'Explore Oscar Cruz’s web, mobile and data automation projects, including the problem and the solution behind each project.',
    ),
    demo: t(
      'Prueba un punto de venta sin conexión. Aplica un 3×2 a libros, guarda una venta y vuelve a enviarla sin duplicados. Simulador interactivo de Oscar Cruz.',
      'Try an offline point of sale. Apply a 3-for-2 book deal, record sales and resend receipts without duplicates in this interactive demo by Oscar Cruz.',
    ),
    policy: t(
      'Privacidad, preferencias locales, uso de contenido y contacto del portafolio de Oscar Cruz.',
      'Privacy, local preferences, use of content and contact for the Oscar Cruz portfolio.',
    ),
    404: t('Esta página no existe.', 'This page does not exist.'),
  }
  const title =
    titles[key] ||
    (note?.title || project.seoTitle || project.title + t(' · Proyecto', ' · Project')) + ' | Oscar Cruz'
  const interactive = key === 'demo' || project?.simulation
  const cardImage = assetOrigin + (interactive ? '/demo-' : '/social-') + lang + '.jpg'
  const imageAlt = interactive
    ? t(
        'Simulador de venta de libros sin conexión de Oscar Cruz',
        'Offline book sale simulator by Oscar Cruz',
      )
    : 'Oscar Cruz · ' + data.role
  const desc = descriptions[key] || note?.intro || project.summary
  const website = {
    '@type': 'WebSite',
    '@id': site + '/#website',
    url: site + '/',
    name: 'Oscar Cruz',
    alternateName: 'Oscar Cruz Dev',
    inLanguage: languages,
  }
  const crumbs = [
    [t('Inicio', 'Home'), home(lang)],
    ...(project || key === 'demo' ? [[t('Proyectos', 'Projects'), archive(lang)]] : []),
    ...(key === 'demo' ? [[list.find((p) => p.id === 'pos').title, pathFor(lang, 'pos')]] : []),
    [project?.title || title.split(' | ')[0], pathFor(lang, key)],
  ]
  const person = {
    '@type': 'Person',
    '@id': site + '/#oscar-cruz',
    name: 'Oscar Cruz',
    alternateName: 'Zarpien06',
    url: site + home(lang),
    jobTitle: data.role,
    description: data.intro,
    image: site + '/oscar.webp',
    homeLocation: { '@type': 'City', name: 'Bogotá, Colombia' },
    sameAs: [links.github, links.linkedin, links.credly],
    worksFor: { '@type': 'Organization', name: 'Grupo Planeta' },
    alumniOf: { '@type': 'EducationalOrganization', name: 'Servicio Nacional de Aprendizaje (SENA)' },
    knowsAbout: [
      'React',
      'Flutter',
      'Python',
      'JavaScript',
      'TypeScript',
      'Node.js',
      'PHP',
      'Laravel',
      'C#',
      'Docker',
      'SQL',
      'Linux',
    ],
  }
  const schema = {
    '@context': 'https://schema.org',
    '@type': key === 'home' ? 'ProfilePage' : key === 'archive' ? 'CollectionPage' : 'WebPage',
    name: title,
    url,
    description: desc,
    inLanguage: lang,
    isPartOf: website,
    primaryImageOfPage: { '@type': 'ImageObject', url: cardImage, width: 1200, height: 630 },
    ...(note && {
      mainEntity: {
        '@type': 'TechArticle',
        headline: note.title,
        description: note.intro,
        inLanguage: lang,
        author: person,
        url,
        mainEntityOfPage: url,
      },
    }),
    ...(key === 'evolution' && { about: person }),
    ...(key === 'demo' && {
      mainEntity: {
        '@type': 'WebApplication',
        name: title.split(' | ')[0],
        url,
        description: desc,
        inLanguage: lang,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        browserRequirements: 'JavaScript',
        isAccessibleForFree: true,
        creator: person,
        about: {
          '@type': 'CreativeWork',
          name: list.find((p) => p.id === 'pos').title,
          url: site + pathFor(lang, 'pos'),
        },
      },
    }),
    ...(key !== 'home' && {
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map(([name, route], i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          item: site + route,
        })),
      },
    }),
    ...(key === 'home' && { mainEntity: person }),
    ...(key === 'archive' && {
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: list.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: p.title,
          url: site + pathFor(lang, p.id),
        })),
      },
    }),
    ...(project && {
      mainEntity: {
        '@type': 'CreativeWork',
        name: project.title,
        description: desc,
        creator: person,
        keywords: project.tools,
        url,
        ...(project.simulation && {
          subjectOf: { '@type': 'WebPage', url: site + pathFor(lang, 'demo'), name: titles.demo },
        }),
        ...(project.repo && { sameAs: links.github + '/' + project.repo }),
        ...(project.demo && {
          subjectOf: { '@type': 'WebPage', name: project.siteLabel || project.title, url: project.demo },
        }),
      },
    }),
  }
  const locale = (l) => (l === 'es' ? 'es_CO' : 'en_US')
  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={desc} />
      <meta
        name="robots"
        content={indexable && key !== '404' ? 'index, follow, max-image-preview:large' : 'noindex, follow'}
      />
      {key !== '404' && (
        <>
          <link rel="canonical" href={url} />
          {languages.map((l) => (
            <link key={l} rel="alternate" hrefLang={l} href={site + pathFor(l, key)} />
          ))}
          <link rel="alternate" hrefLang="x-default" href={site + pathFor('es', key)} />
        </>
      )}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content={note ? 'article' : key === 'home' ? 'profile' : 'website'} />
      <meta property="og:site_name" content="Oscar Cruz" />
      <meta property="og:url" content={assetOrigin + pathFor(lang, key)} />
      <meta property="og:locale" content={locale(lang)} />
      <meta property="og:locale:alternate" content={locale(alt)} />
      <meta property="og:image" content={cardImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:image:alt" content={imageAlt} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={cardImage} />
      {key !== '404' && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }}
        />
      )}
    </>,
  )
}

// Render React at build time. The browser receives the full page and a small enhancement script.
await build({ appType: 'mpa' })
for (const [name, dir] of [
  ['dm-sans', '@fontsource-variable'],
  ['ibm-plex-mono', '@fontsource'],
]) {
  await copyFile('node_modules/' + dir + '/' + name + '/LICENSE', 'dist/assets/' + name + '-LICENSE.txt')
}
const templates = await prepareTemplates(await readFile('dist/index.html', 'utf8'))
for (const lang of languages) {
  const list = getProjects(lang)
  const keys = [
    'home',
    'archive',
    'policy',
    'demo',
    'evolution',
    ...notes(lang).map((n) => n.id),
    ...list.map((p) => p.id),
  ]
  if (lang === 'es') keys.push('404')
  for (const key of keys) {
    const route = pathFor(lang, key)
    if (key !== '404') {
      routes.push({ url: site + route, key })
      await mkdir('dist' + route, { recursive: true })
    }
    const body = renderToStaticMarkup(<App page={key} lang={lang} list={list} />)
    const preload = body.match(/^<link [^>]*>/)?.[0] ?? ''
    const html = (key === 'home' ? templates.home : templates.page)
      .replace('lang="es"', 'lang="' + lang + '"' + previewAttribute)
      .replace('<!--head-->', () => preload + meta(lang, key, list))
      .replace('<!--content-->', () => body.slice(preload.length))
    await writeFile('dist' + route + (key === '404' ? '' : 'index.html'), html)
  }
  await writeFile('dist' + cv(lang), await resume(lang, list, assetOrigin))
}
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    routes
      .map(({ url, key }) => {
        const alternates = [...languages, 'x-default']
          .map(
            (l) =>
              '<xhtml:link rel="alternate" hreflang="' +
              l +
              '" href="' +
              site +
              pathFor(l === 'x-default' ? 'es' : l, key) +
              '"/>',
          )
          .join('')
        return '  <url><loc>' + url + '</loc>' + alternates + '</url>'
      })
      .join('\n') +
    '\n</urlset>\n',
)
// A small, optional reading guide generated from the same public content as the HTML.
const guide = ['# Oscar Cruz', '', '> ' + profile('es').intro, '']
for (const lang of languages) {
  const t = translator(lang)
  guide.push('## ' + t('Español', 'English'), '')
  const entries = [
    ['home', profile(lang).role],
    ['evolution', t('Mi evolución', 'My journey')],
    ['archive', t('Proyectos', 'Projects')],
    ['demo', t('Simulador de punto de venta', 'Point of sale demo')],
    ...notes(lang).map((n) => [n.id, n.title]),
  ]
  for (const [key, title] of entries) guide.push('- [' + title + '](' + site + pathFor(lang, key) + ')')
  guide.push('')
}
await writeFile('dist/llms.txt', guide.join('\n'))
console.log(routes.length + ' static pages + 404 + 2 PDFs')
if (dev) {
  const server = await preview({ appType: 'mpa', preview: { port: 5173 } })
  server.printUrls()
}
