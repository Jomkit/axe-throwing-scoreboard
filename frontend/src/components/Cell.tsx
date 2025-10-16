import { cn } from '@/lib/utils'

type CellProps = {
  round: number
  score: number | null
  isActive?: boolean
}

const Cell = ({ round, score, isActive = false }: CellProps) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-lg border bg-background/80 px-3 py-4 text-center shadow-xs',
        isActive && 'border-primary ring-2 ring-primary/20',
      )}
    >
      <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground">R{round}</span>
      <span className="text-lg font-semibold">{score ?? '–'}</span>
    </div>
  )
}

export default Cell
