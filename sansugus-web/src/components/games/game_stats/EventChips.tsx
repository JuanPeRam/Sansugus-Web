import { cn } from '@/lib/utils'
import { matchPlayerInfo } from '../../types'
import { AssistGlyph, CardGlyph, GoalGlyph } from '@/components/icons/MatchIcons'

const Count = ({ n }: { n: number }) => (n > 1 ? <b className="ml-px text-[0.8em] font-extrabold">×{n}</b> : null)

export const GoalIcon = ({ n = 1 }: { n?: number }) => (
  <span className="inline-flex items-center gap-px" title={`${n} gol${n > 1 ? 'es' : ''}`}>
    <GoalGlyph title="Gol" />
    <Count n={n} />
  </span>
)

export const AssistIcon = ({ n = 1 }: { n?: number }) => (
  <span className="inline-flex items-center gap-px" title={`${n} asistencia${n > 1 ? 's' : ''}`}>
    <AssistGlyph title="Asistencia" />
    <Count n={n} />
  </span>
)

export const CardIcon = ({ color, n = 1 }: { color: 'yellow' | 'red'; n?: number }) => (
  <span className="inline-flex items-center gap-px" title={color === 'yellow' ? 'Tarjeta amarilla' : 'Tarjeta roja'}>
    <CardGlyph color={color} title={color === 'yellow' ? 'Tarjeta amarilla' : 'Tarjeta roja'} />
    <Count n={n} />
  </span>
)

/** Eventos de un jugador en el partido (goles, asistencias y tarjetas) */
export function EventChips({ p, className }: { p: matchPlayerInfo; className?: string }) {
  if (!p.Goles && !p.Asistencias && !p.Amarillas && !p.Rojas) return null
  return (
    <span className={cn('inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-[11px] leading-none text-white', className)}>
      {p.Goles > 0 && <GoalIcon n={p.Goles} />}
      {p.Asistencias > 0 && <AssistIcon n={p.Asistencias} />}
      {p.Amarillas > 0 && <CardIcon color="yellow" n={p.Amarillas} />}
      {p.Rojas > 0 && <CardIcon color="red" n={p.Rojas} />}
    </span>
  )
}
