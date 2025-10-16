import { useEffect, useMemo, useState } from 'react'
import { z } from 'zod'

export const ROUNDS_PER_MATCH = 10
export const VALID_SCORES = [0, 1, 2, 3, 4, 5, 6, 8, 10] as const

export const scoreSchema = z.object({
  score: z.coerce
    .number({ invalid_type_error: 'Score must be a number' })
    .int({ message: 'Score must be a whole number' })
    .refine((value) => VALID_SCORES.includes(value as (typeof VALID_SCORES)[number]), {
      message: `Score must be one of: ${VALID_SCORES.join(', ')}`,
    }),
})

export type ScoreboardPlayer = {
  name: string
  scores: (number | null)[]
}

export type UseScoreResult = {
  players: ScoreboardPlayer[]
  totals: number[]
  currentPlayerIndex: number
  currentRound: number
  isGameOver: boolean
  submitScore: (score: number) => boolean
  reset: () => void
}

const createInitialPlayers = (names: string[]): ScoreboardPlayer[] =>
  names.map((name) => ({ name, scores: Array<(number | null)>(ROUNDS_PER_MATCH).fill(null) }))

export const useScore = (playerNames: string[]): UseScoreResult => {
  const [turnIndex, setTurnIndex] = useState(0)
  const [players, setPlayers] = useState<ScoreboardPlayer[]>(() => createInitialPlayers(playerNames))

  useEffect(() => {
    setPlayers(createInitialPlayers(playerNames))
    setTurnIndex(0)
  }, [playerNames])

  const totalTurns = playerNames.length * ROUNDS_PER_MATCH
  const isGameOver = playerNames.length === 0 || turnIndex >= totalTurns

  const currentPlayerIndex = playerNames.length === 0 ? 0 : turnIndex % playerNames.length
  const currentRound = playerNames.length === 0 ? 0 : Math.floor(turnIndex / playerNames.length) + 1

  const submitScore = (score: number) => {
    if (playerNames.length === 0 || turnIndex >= totalTurns) {
      return false
    }

    setPlayers((prevPlayers) => {
      const nextPlayers = prevPlayers.map((player) => ({ ...player, scores: [...player.scores] as (number | null)[] }))
      const roundIndex = Math.floor(turnIndex / playerNames.length)
      nextPlayers[currentPlayerIndex].scores[roundIndex] = score
      return nextPlayers
    })

    setTurnIndex((prev) => prev + 1)
    return true
  }

  const reset = () => {
    setPlayers(createInitialPlayers(playerNames))
    setTurnIndex(0)
  }

  const totals = useMemo(
    () =>
      players.map((player) =>
        player.scores.reduce<number>((accumulator, value) => accumulator + (value ?? 0), 0),
      ),
    [players],
  )

  return {
    players,
    totals,
    currentPlayerIndex,
    currentRound,
    isGameOver,
    submitScore,
    reset,
  }
}
