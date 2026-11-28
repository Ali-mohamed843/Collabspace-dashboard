import { useEffect } from 'react'
import { ScrollRestoration, useLocation, useNavigationType } from 'react-router'

const byPath = (location) => location.pathname

export function PageScroll() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])

  return <ScrollRestoration getKey={byPath} />
}
