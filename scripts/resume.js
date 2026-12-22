import { PDFDocument, StandardFonts, rgb, PDFName, PDFString } from 'pdf-lib'
import { links, site, profile, translator, home, pathFor } from '../src/content.js'

export async function resume(lang, list, origin = site) {
  const doc = await PDFDocument.create()
  const t = translator(lang)
  const data = profile(lang)
  doc.setTitle('Oscar Cruz | ' + data.role)
  doc.setAuthor('Oscar Cruz')
  doc.setLanguage(lang)
  const page = doc.addPage([595, 842])
  const regular = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)
  const ink = rgb(0.1, 0.1, 0.15),
    body = rgb(0.19, 0.2, 0.26),
    accent = rgb(0.29, 0.2, 0.56)
  let y = 787
  const annotations = []
  const draw = (text, x, size, font = regular, color = body, url) => {
    page.drawText(text, { x, y, size, font, color })
    if (url) {
      const link = doc.context.obj({
        Type: 'Annot',
        Subtype: 'Link',
        Rect: [x, y - 2, x + font.widthOfTextAtSize(text, size), y + size],
        Border: [0, 0, 0],
        A: { Type: 'Action', S: 'URI', URI: PDFString.of(url) },
      })
      annotations.push(doc.context.register(link))
    }
  }
  const para = (text, size = 10.4) => {
    let line = ''
    for (const word of text.split(' ')) {
      const next = line ? line + ' ' + word : word
      if (regular.widthOfTextAtSize(next, size) > 505) {
        draw(line, 45, size)
        y -= size * 1.44
        line = word
      } else line = next
    }
    draw(line, 45, size)
    y -= size * 1.44
  }
  const heading = (text) => {
    y -= 17
    draw(text.toUpperCase(), 45, 10.3, bold, accent)
    y -= 6
    page.drawLine({
      start: { x: 45, y },
      end: { x: 550, y },
      thickness: 0.65,
      color: rgb(0.83, 0.82, 0.89),
    })
    y -= 19
  }
  const subheading = (text, date, url) => {
    draw(text, 45, 11.2, bold, url ? accent : ink, url)
    if (date) draw(date, 550 - regular.widthOfTextAtSize(date, 9.6), 9.6)
    y -= 15
  }
  draw('Oscar Cruz', 45, 28, bold, ink)
  y -= 21
  draw(data.role, 45, 14, bold, accent)
  y -= 20
  draw('Bogotá, Colombia', 45, 10)
  draw(links.email, 142, 10, regular, accent, 'mailto:' + links.email)
  draw('LinkedIn', 320, 10, bold, accent, links.linkedin)
  draw('GitHub', 382, 10, bold, accent, links.github)
  draw(
    origin === site ? 'oscarcruzdev.netlify.app' : t('Ver portafolio', 'View portfolio'),
    440,
    9.6,
    regular,
    accent,
    origin + home(lang),
  )
  y -= 24
  para(data.intro)
  heading(t('Experiencia profesional', 'Work experience'))
  for (const j of data.jobs) {
    subheading(j.role + '  /  ' + j.company, j.date)
    para(j.text)
    y -= 9
  }
  heading(t('Proyectos destacados', 'Selected projects'))
  for (const p of list.slice(0, 3)) {
    subheading(p.title, p.tools.slice(0, 3).join(' · '), origin + pathFor(lang, p.simulation ? 'demo' : p.id))
    para(p.resume || p.summary)
    y -= 8
  }
  heading(t('Habilidades técnicas', 'Technical skills'))
  for (const [label, skills] of data.skills) para(label + ' — ' + skills, 9.65)
  heading(t('Formación y credenciales', 'Education and credentials'))
  subheading(data.degree, data.dates)
  para('Servicio Nacional de Aprendizaje (SENA) · Bogotá, Colombia')
  y -= 4
  para(
    t(
      'Cisco — Junior Cybersecurity Analyst Career Path, Data Analytics Essentials e Introduction to Modern AI. SENA — Calidad en el desarrollo de software.',
      'Cisco — Junior Cybersecurity Analyst Career Path, Data Analytics Essentials and Introduction to Modern AI. SENA — Software Development Quality.',
    ),
  )
  y -= 2
  draw(t('Ver insignias en Credly', 'View badges on Credly'), 45, 10, bold, accent, links.credly)
  if (y < 32) throw Error('CV overflow (' + lang + '): ' + y)
  page.node.set(PDFName.of('Annots'), doc.context.obj(annotations))
  return doc.save()
}
