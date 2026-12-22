import React from 'react'
import {
  Bird,
  BookCopy,
  ChartColumn,
  Car,
  Fish,
  GraduationCap,
  LayoutDashboard,
  ScanBarcode,
  Nfc,
  Volleyball,
} from 'lucide-react'
import map from './colombia.js'
import { BookStack } from './Books.jsx'
import { translator } from './content.js'

const covers = {
  cartera: [ChartColumn, '#304474', '#a4ceff'],
  produccion: [BookCopy, '#493f62', '#dcc3ff'],
  inventario: [ScanBarcode, '#265052', '#abefdd'],
  datafono: [Nfc, '#133b50', '#a2e8ef'],
  fpc: [Car, '#354265', '#b3cdff'],
  edumultipro: [GraduationCap, '#35375a', '#c8caff'],
  darkhold: [Volleyball, '#563743', '#f5b5c3'],
  nexus: [LayoutDashboard, '#383566', '#c9bbff'],
  ennycapez: [Bird, '#24473d', '#b4ead1'],
  acuario: [Fish, '#1d455a', '#a4e6ff'],
}

function Phone({ second, t }) {
  const background = second ? '#1c1c2d' : '#f8f8fe'
  const ink = second ? '#f3f3ff' : '#191931'
  const pane = second ? '#29293c' : '#fff'
  return (
    <>
      <rect x="-4" y="94" width="10" height="38" rx="3" fill="#28232e" />
      <rect x="246" y="116" width="10" height="58" rx="3" fill="#6d647e" />
      <rect x="-1" y="-1" width="254" height="511" rx="40" fill="#161321" stroke="#9b94a9" strokeWidth="3" />
      <rect x="8" y="8" width="236" height="493" rx="32" fill={background} />
      <rect x="91" y="14" width="70" height="18" rx="10" fill="#080711" />
      <g fill={ink} fontSize="10" fontWeight="700">
        <text x="31" y="29">
          9:41
        </text>
        <path d="M188 28v-3h2v3zm4 0v-5h2v5zm4 0v-7h2v7zm4 0v-9h2v9z" />
        <rect x="209" y="21" width="14" height="7" rx="2" />
        <text x="24" y="70" fontSize="20" letterSpacing="-.7">
          {second ? t('Escanear', 'Scan') : t('Traspasos', 'Transfers')}
        </text>
        <circle cx="213" cy="63" r="14" fill="#7956e8" />
        <path d="M213 56v14m-7-7h14" stroke="white" strokeWidth="2" />
      </g>
      {second ? (
        <>
          <rect x="23" y="94" width="206" height="159" rx="16" fill="#34344e" />
          <g stroke="#ad97fe" strokeWidth="3" fill="none">
            <path d="M44 142v-23h22m120 0h22v23M44 203v23h22m120 0h22v-23" />
          </g>
          <rect x="57" y="145" width="138" height="58" rx="3" fill="white" />
          {Array.from({ length: 36 }, (_, i) => (
            <rect
              key={i}
              x={64 + i * 3.45}
              y="152"
              height="43"
              width={i % 3 === 1 ? 3 : 1.4}
              fill="#212031"
            />
          ))}
          <path d="M39 173H215" stroke="#c788ff" strokeWidth="3" />
          <text x="26" y="287" fontSize="15" fill={ink} fontWeight="700">
            {t('Libros', 'Books')}
          </text>
        </>
      ) : (
        <>
          <rect x="23" y="93" width="206" height="92" rx="15" fill="#7249dc" />
          <circle cx="176" cy="139" r="42" fill="none" stroke="#986ffa" strokeWidth="15" opacity=".6" />
          <path
            d="M157 132h35l-9-9m10 23h-35l9 9"
            stroke="white"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <text x="38" y="117" fontSize="11" fill="white">
            {t('Libros enviados', 'Books sent')}
          </text>
          <text x="37" y="161" fontWeight="700" fontSize="36" fill="white">
            128
          </text>
          <text x="24" y="217" fill={ink} fontWeight="700" fontSize="15">
            {t('Movimientos', 'Activity')}
          </text>
        </>
      )}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={'translate(23 ' + (i * 65 + (second ? 301 : 232)) + ')'}>
          <rect width="206" height="57" rx="10" fill={pane} />
          <rect x="10" y="10" width="36" height="36" rx="8" fill="#e8e2ff" />
          <path d="M19 25h18l-5-5m5 12H19l5 5" fill="none" stroke="#7855d5" strokeWidth="2" />
          <text x="57" y="25" fontSize="12" fontWeight="700" fill={ink}>
            Stand {i + 1} → Stand 4
          </text>
          <rect x="57" y="32" width="66" height="5" rx="2" fill="#aca6bd" />
          <circle cx="188" cy="29" r="6" fill="#46c9a1" />
        </g>
      ))}
    </>
  )
}

function Dashboard({ t }) {
  return (
    <g transform="translate(48 45) rotate(-4 270 165)">
      <rect x="-8" y="-8" width="555" height="356" rx="16" fill="#111925" stroke="#73879b" strokeWidth="2" />
      <rect width="539" height="340" rx="9" fill="#f5f7fc" />
      <path d="M9 0h100v340H0V9Q0 0 9 0" fill="#14233d" />
      <g fill="white" fontWeight="700">
        <rect x="12" y="15" width="17" height="17" rx="5" fill="#4b90f9" />
        <text x="35" y="28" fontSize="12">
          Assets
        </text>
      </g>
      {[
        'Dashboard',
        t('Equipos', 'Devices'),
        t('Personas', 'People'),
        'Tickets',
        t('Reportes', 'Reports'),
      ].map((name, i) => (
        <g key={name} transform={'translate(9 ' + (50 + i * 30) + ')'}>
          {!i && <rect width="90" height="24" rx="5" fill="#3777e0" />}
          <rect x="8" y="8" width="8" height="8" rx="2" fill="none" stroke="#dfebff" />
          <text x="22" y="15" fill="#dfebff" fontSize="9">
            {name}
          </text>
        </g>
      ))}
      <text x="128" y="34" fontSize="17" fill="#182944" fontWeight="700">
        Dashboard
      </text>
      <circle cx="512" cy="25" r="10" fill="#bad1fc" />
      {[t('Equipos', 'Devices'), t('Asignados', 'Assigned'), t('Disponibles', 'Available')].map((s, i) => (
        <g key={s} transform={'translate(' + (127 + i * 134) + ' 53)'}>
          <rect width="126" height="63" rx="7" fill="white" stroke="#e3e9f3" />
          <text x="12" y="20" fontSize="10" fill="#4b5773">
            {s}
          </text>
          <text x="12" y="48" fontSize="22" fill="#1c2b47" fontWeight="700">
            {[320, 268, 52][i]}
          </text>
          <circle cx="103" cy="32" r="12" fill={['#dbe9ff', '#d6f5ea', '#e2e0ff'][i]} />
          <path d="M97 32h12m-6-6v12" stroke="#5877be" strokeWidth="2" />
        </g>
      ))}
      <rect x="127" y="128" width="242" height="143" rx="7" fill="white" />
      <text x="141" y="150" fontSize="11" fill="#293957" fontWeight="700">
        {t('Actividad', 'Activity')}
      </text>
      {[174, 194, 214, 234].map((y) => (
        <path key={y} d={'M141 ' + y + 'h215'} stroke="#edf1fa" />
      ))}
      <path d="M142 229l20-25 26 10 31-34 28 13 14-21 25 25 17-13 18 6 30-26v91H142Z" fill="#daeaff" />
      <path
        d="M142 229l20-25 26 10 31-34 28 13 14-21 25 25 17-13 18 6 30-26"
        stroke="#3976f6"
        strokeWidth="3"
        fill="none"
      />
      <rect x="379" y="128" width="142" height="143" rx="7" fill="white" />
      <circle cx="450" cy="199" r="41" fill="none" stroke="#49c1c4" strokeWidth="20" />
      <circle
        cx="450"
        cy="199"
        r="41"
        fill="none"
        stroke="#4778e9"
        strokeWidth="20"
        strokeDasharray="172 260"
      />
    </g>
  )
}

export default function Artwork({ project, lang }) {
  const t = translator(lang)
  const { id } = project
  const [Icon, base, light] = covers[id] || []
  const colors = {
    traspasos: ['#6e50ba', '#cfb8ff'],
    'activos-ti': ['#35639c', '#a9d3ff'],
    leyya: ['#072e32', '#17766b'],
    pos: ['#554063', '#e7b4a3'],
  }
  const [from, to] = colors[id] || [base, light]
  return (
    <svg className="art" aria-hidden="true" viewBox="0 0 600 338" fill="none">
      <defs>
        <linearGradient id={id + '-bg'} x2="1" y2="1">
          <stop stopColor={to} />
          <stop offset="1" stopColor={from} />
        </linearGradient>
        <pattern id={id + '-grid'} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M0 28V0H28" stroke="#fff" strokeOpacity=".13" />
        </pattern>
      </defs>
      <path fill={'url(#' + id + '-bg)'} d="M0 0h600v338H0Z" />
      <path fill={'url(#' + id + '-grid)'} d="M0 0h600v338H0Z" />
      {id === 'pos' && (
        <svg x="0" y="0" width="600" height="338">
          <BookStack />
        </svg>
      )}
      {id === 'traspasos' && (
        <>
          <g transform="translate(264 68) rotate(11 120 210) scale(.94)">
            <Phone t={t} second />
          </g>
          <g transform="translate(110 35) rotate(-10 120 210)">
            <Phone t={t} />
          </g>
        </>
      )}
      {id === 'activos-ti' && <Dashboard t={t} />}
      {id === 'leyya' && (
        <>
          <g transform="translate(295 -12) scale(1.81)">
            <path d={map} fill="#45af9f" stroke="#80e5cb" fillOpacity=".36" strokeWidth=".9" />
            {[
              [84, 101],
              [66, 82],
              [74, 34],
              [46, 119],
              [103, 73],
            ].map(([x, y], i) => (
              <g key={x}>
                <circle cx={x} cy={y} r={i ? 2.3 : 4.4} fill="#caffe7" />
                <circle cx={x} cy={y} r={i ? 6 : 10} stroke="#b9ffe9" strokeWidth="1" />
              </g>
            ))}
            {[18, 30, 44, 60, 78, 97, 118].map((r) => (
              <circle key={r} cx="84" cy="101" r={r} stroke="#a1fbe3" opacity=".4" strokeWidth=".7" />
            ))}
          </g>
          <g transform="translate(48 89)" stroke="#a1fbe3" strokeWidth="4" strokeLinecap="round">
            <circle r="22" cx="23" cy="23" />
            <circle r="12" cx="23" cy="23" />
            <path d="M23 23L47 0" />
          </g>
          <text x="46" y="200" fontWeight="750" letterSpacing="-3" fontSize="63" fill="#effffa">
            LeyYa
          </text>
          <text x="51" y="240" fontWeight="550" letterSpacing="8" fontSize="24" fill="#a1fbe3">
            RADAR
          </text>
        </>
      )}
      {Icon && (
        <g transform="translate(300 169) rotate(-12)">
          {[25, 12, 0].map((n) => (
            <rect
              key={n}
              x="-87"
              y={n - 87}
              width="174"
              height="174"
              rx="42"
              fill={base}
              stroke={light}
              strokeWidth="3"
            />
          ))}
          <Icon x="-50" y="-50" size={100} strokeWidth="1.5" color={light} />
        </g>
      )}
    </svg>
  )
}
