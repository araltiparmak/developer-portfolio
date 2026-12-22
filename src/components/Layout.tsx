import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'

export function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <main className="min-h-[max(940px,100svh)] px-7 pt-14 pb-[440px] wide:flex wide:min-h-[max(640px,100svh)] wide:items-center wide:px-[10.8%] wide:pt-10 wide:pb-18">
      <div className="max-w-[25rem] wide:max-w-[29rem]">
        <Outlet />
      </div>
    </main>
  )
}
