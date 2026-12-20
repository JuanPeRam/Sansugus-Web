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

/** Gol: balón blanco con el pentágono central naranja */
export function GoalGlyph({ className, title }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn('h-[1.15em] w-[1.15em] shrink-0', className)} {...svgProps(title)}>
      <circle cx="12" cy="12" r="9.5" fill="#fff" />
      <path d="M12 7.4l4.4 3.2-1.7 5.2H9.3l-1.7-5.2z" fill="#E37F0C" />
    </svg>
  )
}

/** Asistencia: flecha curva de pase */
export function AssistGlyph({ className, title }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn('h-[1.15em] w-[1.15em] shrink-0', className)} {...svgProps(title)}>
      <path d="M4 19.5C4.8 11.5 9.8 7 18 7" fill="none" stroke="#E37F0C" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 3l5 4-5 4" fill="none" stroke="#E37F0C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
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
