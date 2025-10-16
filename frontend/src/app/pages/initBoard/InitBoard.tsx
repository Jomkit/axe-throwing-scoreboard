import StartGameForm from '@/components/StartGameForm'

const InitBoard = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Match Setup</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Who&apos;s throwing today?</h1>
        <p className="text-muted-foreground">
          Choose how many players you&apos;re tracking and set their names before jumping into the scoreboard.
        </p>
      </div>
      <StartGameForm />
    </div>
  )
}

export default InitBoard
