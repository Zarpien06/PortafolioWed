import React from 'react'

// Fictional titles and illustrations made for the public simulation.
export const titles = ['Órbita', 'Marea', 'Cumbre']

function Landscape({ index }) {
  if (index === 0)
    return (
      <>
        <rect width="160" height="232" fill="#2e2255" />
        <circle cx="82" cy="138" r="52" fill="#b6a0fa" />
        <circle cx="96" cy="121" r="43" fill="#302355" />
        <g stroke="#f3dfc9" strokeWidth="1.25" fill="none" transform="rotate(-29 80 135)">
          <ellipse cx="80" cy="135" rx="106" ry="21" />
          <ellipse cx="80" cy="135" rx="106" ry="29" strokeOpacity=".5" />
        </g>
        <circle cx="131" cy="80" r="8" fill="#ffb08a" />
        {[
          [20, 65],
          [113, 200],
          [143, 161],
          [63, 117],
          [37, 190],
          [94, 69],
          [23, 141],
        ].map(([x, y]) => (
          <path key={x} d={'M' + x + ' ' + y + 'm0-5 1 4 4 1-4 1-1 4-1-4-4-1 4-1Z'} fill="#fff" />
        ))}
      </>
    )
  if (index === 1)
    return (
      <>
        <rect width="160" height="232" fill="#aedcd5" />
        <circle cx="81" cy="111" r="36" fill="#fff5c8" />
        {['#468e90', '#2f717b', '#165665', '#123746'].map((color, i) => (
          <g key={color} transform={'translate(0 ' + (112 + i * 23) + ')'}>
            <path
              d={i % 2 ? 'M0 0 Q42 -25 84 0T168 0V130H0Z' : 'M0 0 Q40 30 80 0T160 0V130H0Z'}
              fill={color}
            />
            <path
              d={i % 2 ? 'M0 5 Q42 -20 84 5T168 5' : 'M0 5 Q40 35 80 5T160 5'}
              stroke="#c0eee4"
              strokeOpacity=".55"
              fill="none"
            />
          </g>
        ))}
        <path
          d="M30 78q7-4 13 2q4-8 11-7m42-6q5-4 10 0q3-5 8-5"
          fill="none"
          stroke="#123746"
          strokeWidth="2"
        />
      </>
    )
  return (
    <>
      <rect width="160" height="232" fill="#ffc699" />
      <circle cx="105" cy="98" r="37" fill="#fff2ce" />
      <path d="M0 139 42 85 75 116 99 95 160 153V232H0" fill="#d57558" />
      <path d="M0 161 78 83 160 180V232H0" fill="#9c4946" />
      <path d="m78 83-29 64 24-10 18 12-5-20 42 13Z" fill="#ffc599" />
      <path d="m0 142 81 36 79-56v110H0Z" fill="#693a4b" />
      <path d="m0 190 42-32 118 42v32H0Z" fill="#362639" />
    </>
  )
}

export function Book({ index }) {
  const ink = ['#ffefde', '#15394a', '#45253a'][index]
  return (
    <svg viewBox="0 0 160 232" aria-hidden="true" className="jacket">
      <Landscape index={index} />
      <text
        x="84"
        y="49"
        fontFamily="Georgia,serif"
        fontSize="32"
        letterSpacing="-1"
        textAnchor="middle"
        fill={ink}
      >
        {titles[index]}
      </text>
      <text
        x="84"
        y="218"
        fontFamily="Plex,monospace"
        fontSize="8"
        letterSpacing="2"
        textAnchor="middle"
        fill="#fff"
      >
        OC / 0{index + 1}
      </text>
      <path d="M0 0h7v232H0z" fill="#000" opacity=".13" />
      <path d="M8 0v232" stroke="white" strokeOpacity=".3" strokeWidth="2" />
    </svg>
  )
}

export function BookStack() {
  return (
    <svg viewBox="-20 0 580 364" aria-hidden="true" className="book-stack">
      {[
        [0, 65, 70, -15],
        [2, 304, 66, 15],
        [1, 185, 28, -2],
      ].map(([i, x, y, r]) => (
        <g key={i} transform={'translate(' + x + ' ' + y + ') rotate(' + r + ' 80 130) scale(1.1)'}>
          <rect x="1" y="6" width="160" height="232" fill="#dcd2bd" stroke="#221d33" strokeWidth="2" rx="4" />
          <svg width="160" height="232">
            <Book index={i} />
          </svg>
        </g>
      ))}
    </svg>
  )
}
