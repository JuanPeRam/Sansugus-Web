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

/** Gol: balón con el pentágono central naranja, costuras finas y paneles grises en el borde */
export function GoalGlyph({ className, title }: IconProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 24 24" className={cn('h-[1.15em] w-[1.15em] shrink-0', className)} {...svgProps(title)}>
      <defs>
        <clipPath id={`gc${id}`}><circle cx="12" cy="12" r="9.5" /></clipPath>
      </defs>
      <circle cx="12" cy="12" r="9.5" fill="#fff" />
      <g clipPath={`url(#gc${id})`}>
        {/* costuras del pentágono central hacia los paneles del borde */}
        <path d="M12 8.2V4.2M15.6 10.8l3.8-1.2M14.2 15l2.4 3.2M9.8 15l-2.4 3.2M8.4 10.8l-3.8-1.2" stroke="#9a9a9a" strokeWidth="0.9" strokeLinecap="round" />
        {/* paneles del borde */}
        <path
          d="M9.4 2.4L12 4.2l2.6-1.8-.6-1.6h-3.4z M20.6 7.4l-1.2 2.2.4 3.1 2.6.6.2-4.4z M3.4 7.4l1.2 2.2-.4 3.1-2.6.6-.2-4.4z M18.2 20.8l-1.6-2.6-3 .1-.8 2.9 3.6 1.4z M5.8 20.8l1.6-2.6 3 .1.8 2.9-3.6 1.4z"
          fill="#b9b9b9"
        />
      </g>
      <path d="M12 8.2l3.6 2.6-1.4 4.2H9.8l-1.4-4.2z" fill="#E37F0C" />
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="#d6d6d6" strokeWidth="0.8" />
    </svg>
  )
}

/** Asistencia: balón pequeño y la flecha curva del pase que sale de él */
export function AssistGlyph({ className, title }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn('h-[1.15em] w-[1.15em] shrink-0', className)} {...svgProps(title)}>
      <path d="M8.6 15.2C10 10 13.6 7.4 18.4 7.2" fill="none" stroke="#E37F0C" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M15 3.4l4.6 3.8-4.4 4" fill="none" stroke="#E37F0C" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* balón */}
      <circle cx="6.6" cy="18" r="4.6" fill="#fff" />
      <path d="M6.6 16.1l1.8 1.3-.7 2.1H5.5l-.7-2.1z" fill="#E37F0C" />
      <path d="M6.6 16.1v-2.2M8.4 17.4l2.1-.7M7.7 19.5l1.3 1.8M5.5 19.5l-1.3 1.8M4.8 17.4l-2.1-.7" stroke="#9a9a9a" strokeWidth="0.7" strokeLinecap="round" />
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
