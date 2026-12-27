import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'

/** `plain` drops the landscape and gives the text the full width. */
export function Layout({ plain = false }: { plain?: boolean }) {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  if (plain) {
    return (
      <main data-plain className="mx-auto max-w-[68rem] px-6 py-14">
        <Outlet />
      </main>
    )
  }

  return (
    <main className="min-h-[max(940px,100svh)] px-6 pt-14 pb-[440px] wide:flex wide:min-h-[max(640px,100svh)] wide:items-center wide:px-[10.8%] wide:pt-8 wide:pb-10">
      <div className="max-w-[30rem]">
        <Outlet />
      </div>
    </main>
  )
}
