import { FormEvent, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router'

import PlayerScore from '@/components/PlayerScore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ROUNDS_PER_MATCH, VALID_SCORES, scoreSchema, useScore } from '@/hooks/useScore'

const PLAYERS_STORAGE_KEY = 'players'

const readStoredPlayerNames = (): string[] => {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const storedValue = window.localStorage.getItem(PLAYERS_STORAGE_KEY)
    if (!storedValue) {
      return []
    }

    const parsed = JSON.parse(storedValue)
    if (Array.isArray(parsed) && parsed.every((entry) => typeof entry === 'string')) {
      return parsed as string[]
    }
  } catch (error) {
    console.warn('Unable to read stored players', error)
  }

  return []
}

const Board = () => {
  const navigate = useNavigate()
  const [playerNames] = useState<string[]>(() => readStoredPlayerNames())
  const [scoreInput, setScoreInput] = useState('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (playerNames.length === 0) {
      navigate('/scoreboard/setup', { replace: true })
    }
  }, [navigate, playerNames])

  const { players, totals, currentPlayerIndex, currentRound, isGameOver, submitScore } = useScore(playerNames)

  const winnerIndexes = useMemo(() => {
    if (!isGameOver || totals.length === 0) {
      return new Set<number>()
    }

    const highestScore = Math.max(...totals)
    return new Set(totals.map((total, index) => (total === highestScore ? index : -1)).filter((index) => index >= 0))
  }, [isGameOver, totals])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (scoreInput.trim() === '') {
      setError('Please enter a score before submitting.')
      return
    }

    const parsedScore = scoreSchema.safeParse({ score: scoreInput })
    if (!parsedScore.success) {
      setError(parsedScore.error.errors[0]?.message ?? 'Invalid score')
      return
    }

    const didSubmit = submitScore(parsedScore.data.score)
    if (!didSubmit) {
      setError('The match is already complete.')
      return
    }

    setError(null)
    setScoreInput('')
  }

  const matchHeading = isGameOver
    ? 'Match complete'
    : `Round ${Math.min(currentRound, ROUNDS_PER_MATCH)} · ${players[currentPlayerIndex]?.name ?? 'Player'} to throw`

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{matchHeading}</h2>
        <p className="text-muted-foreground">
          Log each throw and we&apos;ll total the scores automatically. Valid scores are {VALID_SCORES.join(', ')}.
        </p>
      </div>

      <div className="space-y-4">
        {players.map((player, index) => (
          <PlayerScore
            key={`${player.name}-${index}`}
            name={player.name}
            scores={player.scores}
            total={totals[index] ?? 0}
            isActive={!isGameOver && index === currentPlayerIndex}
            isWinner={isGameOver && winnerIndexes.has(index)}
            activeRoundIndex={!isGameOver && index === currentPlayerIndex ? Math.max(currentRound - 1, 0) : undefined}
          />
        ))}
      </div>

      {players.length > 0 && (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl border bg-card p-6 shadow-sm sm:flex-row">
          <div className="flex flex-1 flex-col gap-2">
            <label htmlFor="score" className="text-sm font-medium text-muted-foreground">
              Enter {players[currentPlayerIndex]?.name ?? 'player'}&apos;s score
            </label>
            <Input
              id="score"
              name="score"
              inputMode="numeric"
              autoComplete="off"
              value={scoreInput}
              onChange={(event) => setScoreInput(event.target.value)}
              disabled={isGameOver}
              placeholder="e.g. 6"
              className="bg-white text-black"
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>
          <div className="flex items-end justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => navigate('/scoreboard/setup')}>
              Restart setup
            </Button>
            <Button type="submit" className="submitBtn" disabled={isGameOver}>
              Submit score
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}

export default Board
