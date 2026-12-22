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
import { resume } from './resume.js'

const dev = process.argv.includes('--dev')
const indexable = !process.env.CONTEXT || process.env.CONTEXT === 'production'
const routes = []

function meta(lang, key, list) {
  const t = translator(lang)
  const data = profile(lang)
  const project = list.find((p) => p.id === key)
  const url = site + pathFor(lang, key)
  const alt = alternate(lang)
  const titles = {
    home: 'Oscar Cruz | ' + data.role + t(' en Bogotá, Colombia', ' in Bogotá, Colombia'),
    archive: t('Proyectos de software', 'Software projects') + ' | Oscar Cruz',
    policy: t('Privacidad y uso', 'Privacy and use') + ' | Oscar Cruz',
    404: t('Página no encontrada', 'Page not found') + ' | Oscar Cruz',
  }
  const descriptions = {
    home: t(
      'Oscar Cruz, desarrollador full stack en Bogotá. Aplicaciones web y móviles con React, Flutter y Python. Experiencia en Grupo Planeta y formación en el SENA.',
      'Oscar Cruz, full stack developer in Bogotá. Web and mobile applications with React, Flutter and Python. Work at Grupo Planeta and software training at SENA.',
    ),
    archive: t(
      'Proyectos de Oscar Cruz en desarrollo web, aplicaciones móviles y automatización de datos. Explora el problema y la solución de cada proyecto.',
      'Explore Oscar Cruz’s web, mobile and data automation projects, including the problem and the solution behind each project.',
    ),
    policy: t(
      'Privacidad, preferencias locales, uso de contenido y contacto del portafolio de Oscar Cruz.',
      'Privacy, local preferences, use of content and contact for the Oscar Cruz portfolio.',
    ),
    404: t('Esta página no existe.', 'This page does not exist.'),
  }
  const title = titles[key] || project.title + t(' · Proyecto', ' · Project') + ' | Oscar Cruz'
  const desc = descriptions[key] || project.summary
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
    ...(project ? [[t('Proyectos', 'Projects'), archive(lang)]] : []),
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
      <meta property="og:type" content={key === 'home' ? 'profile' : 'website'} />
      <meta property="og:site_name" content="Oscar Cruz" />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={locale(lang)} />
      <meta property="og:locale:alternate" content={locale(alt)} />
      <meta property="og:image" content={site + '/social-' + lang + '.jpg'} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={'Oscar Cruz · ' + data.role} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:image:alt" content={'Oscar Cruz · ' + data.role} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={site + '/social-' + lang + '.jpg'} />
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
const template = await readFile('dist/index.html', 'utf8')
if (!template.includes('<!--content-->') || !template.includes('<!--head-->'))
  throw Error('Missing HTML slot')
for (const lang of languages) {
  const list = getProjects(lang)
  const keys = ['home', 'archive', 'policy', ...list.map((p) => p.id)]
  if (lang === 'es') keys.push('404')
  for (const key of keys) {
    const route = pathFor(lang, key)
    if (key !== '404') {
      routes.push(site + route)
      await mkdir('dist' + route, { recursive: true })
    }
    const body = renderToStaticMarkup(<App page={key} lang={lang} list={list} />)
    const preload = body.match(/^<link [^>]*>/)?.[0] ?? ''
    const html = template
      .replace('lang="es"', 'lang="' + lang + '"')
      .replace('<!--head-->', () => preload + meta(lang, key, list))
      .replace('<!--content-->', () => body.slice(preload.length))
    await writeFile('dist' + route + (key === '404' ? '' : 'index.html'), html)
  }
  await writeFile('dist' + cv(lang), await resume(lang, list))
}
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    routes.map((url) => '  <url><loc>' + url + '</loc></url>').join('\n') +
    '\n</urlset>\n',
)
console.log(routes.length + ' static pages + 404 + 2 PDFs')
if (dev) {
  const server = await preview({ appType: 'mpa', preview: { port: 5173 } })
  server.printUrls()
}
