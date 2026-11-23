import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { prefetchPages, router } from '@/app/router'
import { whenIdle } from '@/lib/idle'
import '@/styles/index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

if (!navigator.connection?.saveData) {
  window.addEventListener('load', () => whenIdle(prefetchPages), { once: true })
}
