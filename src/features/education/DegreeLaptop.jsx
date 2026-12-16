import './degreeLaptop.css'

export function DegreeLaptop({ items }) {
  return (
    <svg className="degree-laptop" aria-hidden="true"
      viewBox="0 0 320 205" fill="none" stroke="currentColor" strokeLinejoin="round">
      <path d="M6 187H314M30 193H290" strokeDasharray="2 5" opacity=".4" />
      <path d="M43 135H277L309 177V182Q309 187 300 187H20Q11 187 11 182V177Z" fill="var(--accent-soft)" />
      <path d="M11 177H309M132 177L136 181H184L188 177M129 174L131 164H189L191 174Z" />
      {[0, 1, 2, 3].map(row => (
        <path key={row} d={`M${51 - row * 4} ${143 + row * 5}h${218 + row * 8}`}
          strokeWidth="3" strokeDasharray="10 2" opacity=".65" />
      ))}
      <g className="degree-lid">
        <rect x="43" y="5" width="234" height="130" rx="8" fill="var(--bg-primary)" />
        <rect x="49" y="11" width="222" height="118" rx="4" fill="var(--accent-soft)" />
        <g className="degree-display">
          <path d="M49 32H271M64 21h3m4 0h3m4 0h3" />
          <path d="M140 52l20-8 20 8-20 8ZM147 55v9q13 8 26 0v-9M180 52v12" />
          {items.map((item, index) => (
            <text key={item.institution} x="160" y={89 + index * 21}
              textAnchor="middle" fill="currentColor" stroke="none">{item.degree}</text>
          ))}
        </g>
      </g>
    </svg>
  )
}
