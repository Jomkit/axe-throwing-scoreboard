import { useMemo } from 'react'
import { useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button } from './ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from './ui/form'
import { Input } from './ui/input'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'

const PLAYERS_STORAGE_KEY = 'players'

const playerNameSchema = z
  .string()
  .min(2, { message: 'Name must be at least 2 characters long' })
  .max(20, { message: 'Name must be 20 characters or less' })

const formSchema = z
  .object({
    playerCount: z.enum(['1', '2']),
    playerOne: playerNameSchema,
    playerTwo: playerNameSchema.optional(),
  })
  .superRefine((values, ctx) => {
    if (values.playerCount === '2' && !values.playerTwo) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Please enter a name for player two',
        path: ['playerTwo'],
      })
    }
  })

type StartGameFormValues = z.infer<typeof formSchema>

const readStoredPlayers = () => {
  if (typeof window === 'undefined') {
    return [] as string[]
  }

  try {
    const storedValue = window.localStorage.getItem(PLAYERS_STORAGE_KEY)
    if (!storedValue) {
      return [] as string[]
    }

    const parsed = JSON.parse(storedValue)
    if (Array.isArray(parsed) && parsed.every((entry) => typeof entry === 'string')) {
      return parsed as string[]
    }
  } catch (error) {
    console.warn('Unable to read stored players', error)
  }

  return [] as string[]
}

const StartGameForm = () => {
  const navigate = useNavigate()
  const storedPlayers = useMemo(() => readStoredPlayers(), [])

  const form = useForm<StartGameFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      playerCount: storedPlayers.length === 2 ? '2' : '1',
      playerOne: storedPlayers[0] ?? '',
      playerTwo: storedPlayers[1] ?? '',
    },
  })

  const selectedCount = form.watch('playerCount')

  const onSubmit = (values: StartGameFormValues) => {
    const players = [values.playerOne.trim()]

    if (values.playerCount === '2' && values.playerTwo) {
      players.push(values.playerTwo.trim())
    }

    window.localStorage.removeItem('playerOneName')
    window.localStorage.setItem(PLAYERS_STORAGE_KEY, JSON.stringify(players))
    navigate('/scoreboard', { replace: true })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 rounded-xl border bg-card p-6 shadow-sm">
        <FormField
          control={form.control}
          name="playerCount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>How many players?</FormLabel>
              <FormDescription>Select whether you&apos;re scoring a solo thrower or a head-to-head match.</FormDescription>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className="grid grid-cols-2 gap-4 sm:max-w-xs"
                >
                  <label
                    htmlFor="player-count-1"
                    className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border p-4 text-center"
                  >
                    <RadioGroupItem id="player-count-1" value="1" className="sr-only" />
                    <span className="text-lg font-semibold">1 Player</span>
                    <span className="text-xs text-muted-foreground">Track a solo session</span>
                  </label>
                  <label
                    htmlFor="player-count-2"
                    className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border p-4 text-center"
                  >
                    <RadioGroupItem id="player-count-2" value="2" className="sr-only" />
                    <span className="text-lg font-semibold">2 Players</span>
                    <span className="text-xs text-muted-foreground">Alternate between throwers</span>
                  </label>
                </RadioGroup>
              </FormControl>
            </FormItem>
          )}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="playerOne"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Player one name</FormLabel>
                <FormControl>
                  <Input placeholder="Player one" autoComplete="off" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {selectedCount === '2' && (
            <FormField
              control={form.control}
              name="playerTwo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Player two name</FormLabel>
                  <FormControl>
                    <Input placeholder="Player two" autoComplete="off" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </div>

        <div className="flex justify-end">
          <Button type="submit" className="submitBtn">
            Continue to scoreboard
          </Button>
        </div>
      </form>
    </Form>
  )
}

export default StartGameForm
