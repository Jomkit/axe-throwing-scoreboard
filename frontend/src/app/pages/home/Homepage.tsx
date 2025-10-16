import { Link } from 'react-router'

const Homepage = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">World Axe Throwing League</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Axe Throwing Scoreboard</h1>
      </div>
      <p className="max-w-xl text-balance text-muted-foreground">
        Track solo and head-to-head matches, log every throw, and see who comes out on top after ten rounds of competitive axe
        throwing.
      </p>
      <div>
        <Link to="/scoreboard/setup" viewTransition>
          <button className="submitBtn">Start a Match</button>
        </Link>
      </div>
    </div>
  )
}

export default Homepage
