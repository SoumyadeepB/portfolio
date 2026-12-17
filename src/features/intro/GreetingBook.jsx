import { SITE } from '@/config/site'
import { GREETINGS } from './intro.config'
import './greetingBook.css'

function Woodland({ index }) {
  return (
    <div className="folio forest">
      <svg viewBox="0 0 300 360" preserveAspectRatio="none" width="100%" height="100%">
        <circle cx={185 - index * 9} cy={126 - index * 6} r="41" fill="#e6ad60" />
        <path d="M80 85q6-3 10 3 4-6 11-4m-40 18q5-2 8 2 4-5 9-3m24-33q5-2 8 2 4-5 9-3" stroke="#496559" fill="none" />
        <path fill="#c4c9aa" d="M0 160 45 137 93 169 155 146 178 153 235 122 300 147V360H0Z" />
        <path fill="#91aa90" d="M0 130Q68 168 98 177T202 193Q267 151 300 169V360H0Z" />
        <path fill="#598574" d="M0 192Q50 171 141 215T300 184V360H0Z" />
        <path fill="#315e52" d="M0 195Q81 264 148 242T300 227V360H0Z" />
        <path fill="#eadfc2" d="M191 221C116 244 256 247 167 266S70 321 206 360H63C-24 301 81 275 151 262S121 240 191 221" />
        {Array.from({ length: 36 }, (_, i) => {
          const x = i * 83 % 301
          const y = 225 + (i * 31 % 119)
          if (x > 65 && x < 220) return null
          const scale = (y - 155) / 160 * (.6 + i % 4 * .24)
          return <path key={i} transform={`translate(${x} ${y}) scale(${scale})`}
            fill={y < 265 ? '#284f45' : '#153f36'}
            d="M-2 0V-12L-23-8 -10-32 -19-29 -8-48 -14-46 0-88 14-46 8-48 19-29 10-32 23-8 2-12V0Z" />
        })}
        <path fill="#153f36" d="M0 287Q39 298 112 360H0ZM145 360Q240 281 300 284V360Z" />
      </svg>
    </div>
  )
}

function Page({ index }) {
  const { word, language } = GREETINGS[index]
  return (
    <div className="folio greeting-page">
      <p data-language={language}>{word}</p>
      <span>— ✧ —</span>
      <small>{String(index + 1).padStart(2, '0')} / {String(GREETINGS.length).padStart(2, '0')}</small>
    </div>
  )
}

export function BookTitle({ emblem }) {
  return (
    <div className="book-title">
      {emblem ?? <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="60" cy="37" r="29" />
        <circle cx="60" cy="30" r="8" fill="currentColor" />
        <path d="M10 51 39 33 63 49 83 37 110 51M24 56 49 43 74 57 93 47M42 55Q54 51 62 57T79 59" />
      </svg>}
      <p>{SITE.name}</p>
      <span>— ✧ —</span>
    </div>
  )
}

export function GreetingBook({ index, timing }) {
  return (
    <div className="book-stage" style={{
      '--turn': timing.stepDuration * .52 + 'ms',
      '--open': timing.opening + 'ms',
      '--hold': timing.coverHold + 'ms',
    }}>
      <div className="greeting-book">
        <Page index={index} />
        <div className="book-cover">
          <BookTitle />
          <Woodland index={Math.max(0, index - 1)} />
        </div>
        {index > 0 && (
          <div className="turning-leaf" key={index}>
            <Page index={index - 1} />
            <Woodland index={index} />
          </div>
        )}
      </div>
    </div>
  )
}
