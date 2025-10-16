import { NavLink } from 'react-router'

const navLinkClasses =
  'text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[active=true]:text-foreground'

const Navbar = () => {
  return (
    <nav className="flex w-full items-center justify-between">
      <NavLink to="/" viewTransition className={navLinkClasses}>
        Home
      </NavLink>
      <NavLink to="/scoreboard" viewTransition className={navLinkClasses}>
        Scoreboard
      </NavLink>
    </nav>
  )
}

export default Navbar
