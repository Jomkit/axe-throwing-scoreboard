import { Outlet } from 'react-router'

import Nav from '../Navbar'

const BaseLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
          <Nav />
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}

export default BaseLayout
