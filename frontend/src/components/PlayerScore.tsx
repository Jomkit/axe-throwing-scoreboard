import Cell from './Cell'
import { cn } from '@/lib/utils'

type PlayerScoreProps = {
  name: string
  scores: (number | null)[]
  total: number
  isActive: boolean
  isWinner: boolean
  activeRoundIndex?: number
}

const PlayerScore = ({ name, scores, total, isActive, isWinner, activeRoundIndex }: PlayerScoreProps) => {
  return (
    <section
      className={cn(
        'rounded-xl border bg-card p-4 shadow-sm transition-shadow',
        isActive && 'border-primary shadow-md ring-2 ring-primary/20',
        isWinner && 'border-emerald-500/80 bg-emerald-50 text-emerald-900 dark:border-emerald-400/40 dark:bg-emerald-950/30',
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Player</p>
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{name}</h3>
        </div>
        <div className="flex items-center gap-2">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Total</p>
          <span className="text-2xl font-bold sm:text-3xl">{total}</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-10">
        {scores.map((score, index) => (
          <Cell
            key={`${name}-round-${index}`}
            round={index + 1}
            score={score}
            isActive={isActive && activeRoundIndex === index}
          />
        ))}
      </div>
    </section>
  )
}

export default PlayerScore
