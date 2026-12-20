import { useId } from 'react'
import { cn } from '@/lib/utils'

/**
 * Iconos propios de Sansugus para los eventos del partido (sustituyen a los emojis,
 * que cambian de aspecto en cada sistema). SVG en línea, sin peticiones extra, con
 * los colores del club: naranja #E37F0C y negro. Se dibujan a 1em, así que toman el
 * tamaño del texto que los rodea; se leen bien desde 12 px.
 */

type IconProps = { className?: string; title?: string }

const svgProps = (title?: string) =>
  title ? { role: 'img' as const, 'aria-label': title } : { 'aria-hidden': true as const }

/** Gol: balón con el pentágono central naranja y una estela de velocidad */
export function GoalGlyph({ className, title }: IconProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 24 24" className={cn('h-[1.15em] w-[1.15em] shrink-0', className)} {...svgProps(title)}>
      <defs>
        <radialGradient id={`gb${id}`} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#ececec" />
          <stop offset="1" stopColor="#bdbdbd" />
        </radialGradient>
      </defs>
      {/* estela */}
      <path d="M1.5 9.5h4.2M0.8 13h3.6M1.8 16.5h3.4" stroke="#E37F0C" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="14" cy="13" r="8.6" fill={`url(#gb${id})`} stroke="#111" strokeWidth="1.3" />
      {/* pentágono central y paneles */}
      <path d="M14 9.6l3.1 2.25-1.18 3.65h-3.84l-1.18-3.65z" fill="#E37F0C" stroke="#111" strokeWidth="0.9" strokeLinejoin="round" />
      <path
        d="M14 9.6V5.6M17.1 11.85l3.7-1.2M15.92 15.5l2.3 3.2M12.08 15.5l-2.3 3.2M10.9 11.85l-3.7-1.2"
        stroke="#111" strokeWidth="1" strokeLinecap="round"
      />
      <path d="M12 4.6l2-1 2 1-.3 1.3h-3.4z M20 8.2l1.5 1.4.2 2.2-1.1.4-1.2-2.8z M8 8.2l-1.5 1.4-.2 2.2 1.1.4 1.2-2.8z M17.6 20.2l1.9-1 .1-1.5-1.3-.3-1.6 2.3z M10.4 20.2l-1.9-1-.1-1.5 1.3-.3 1.6 2.3z" fill="#111" />
    </svg>
  )
}

/** Asistencia: botín del club (suela y tacos naranjas) y la trayectoria curva del pase */
export function AssistGlyph({ className, title }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn('h-[1.15em] w-[1.15em] shrink-0', className)} {...svgProps(title)}>
      {/* trayectoria del pase */}
      <path d="M14.2 11.4C15.4 7 18 4.6 21.6 4.2" fill="none" stroke="#E37F0C" strokeWidth="1.9" strokeLinecap="round" strokeDasharray="0.1 3" />
      <path d="M18.6 2.4l3.3 1.8-1.9 3.2" fill="none" stroke="#E37F0C" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      {/* botín: caña, empeine y puntera hacia la derecha */}
      <path
        d="M2.6 8.2h4.6l2.2 3.4 4.4 1.1c1.8.4 3 1.7 3 3.3v.6H1.6V9.3c0-.6.4-1.1 1-1.1z"
        fill="#fff" stroke="#111" strokeWidth="1.1" strokeLinejoin="round"
      />
      <path d="M8.2 10.6l-1.3.9M9.6 12.2l-1.2 1M11.3 12.6l-.9 1.1" stroke="#111" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M1.6 8.9h5.3" stroke="#111" strokeWidth="1.1" />
      {/* suela y tacos */}
      <path d="M1.2 16.4h16.2v1.2c0 .7-.6 1.3-1.3 1.3H2.5c-.7 0-1.3-.6-1.3-1.3z" fill="#E37F0C" stroke="#111" strokeWidth="0.9" />
      <path d="M3.4 19v1.6M7 19v1.6M10.6 19v1.6M14.2 19v1.6" stroke="#E37F0C" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

/** Tarjeta: inclinada, con brillo y la esquina negra con la franja naranja del club */
export function CardGlyph({ color, className, title }: IconProps & { color: 'yellow' | 'red' }) {
  const id = useId().replace(/:/g, '')
  const [light, dark, edge] = color === 'yellow' ? ['#FFE14D', '#F2B705', '#8a6400'] : ['#FF4D4D', '#C81414', '#5e0606']
  return (
    <svg viewBox="0 0 24 24" className={cn('h-[1.15em] w-[1.15em] shrink-0', className)} {...svgProps(title)}>
      <defs>
        <linearGradient id={`cg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      <g transform="rotate(12 12 12)">
        <rect x="6" y="2.2" width="12.5" height="18.5" rx="2" fill="#000" opacity=".35" transform="translate(1.1 1.3)" />
        <rect x="6" y="2.2" width="12.5" height="18.5" rx="2" fill={`url(#cg${id})`} stroke={edge} strokeWidth="1" />
        <path d="M7.6 3.6h5.2L8 13.5H7.6z" fill="#fff" opacity=".28" />
        {/* esquina con la franja del club */}
        <path d="M13.2 20.7l5.3-5.3v3.3a2 2 0 0 1-2 2z" fill="#111" opacity=".85" />
        <path d="M15.2 20.7l3.3-3.3" stroke="#E37F0C" strokeWidth="1.2" />
      </g>
    </svg>
  )
}
