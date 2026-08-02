import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { HelmetProvider } from 'react-helmet-async'
import logoUrl from '@/assets/Study_Zone_Library_Logo.webp?url'

// Simple path-based router to serve the three pages for deployment
// Exports from the route files are added so pages can be rendered directly.
const Home = React.lazy(() => import('./routes/index'))
const About = React.lazy(() => import('./routes/about'))
const Visit = React.lazy(() => import('./routes/visit'))

const routes: Record<string, React.ComponentType | React.LazyExoticComponent<any>> = {
  '/': Home,
  '/index': Home,
  '/about': About,
  '/visit': Visit,
}

function App() {
  const [path, setPath] = React.useState<string>(window.location.pathname || '/')

  React.useEffect(() => {
    const onPop = () => setPath(window.location.pathname || '/')
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // Ensure favicon is set for SPA clients (dev and prod) using the built asset URL
  React.useEffect(() => {
    try {
      const head = document.getElementsByTagName('head')[0]
      let link: HTMLLinkElement | null = head.querySelector("link[rel~='icon']")
      if (!link) {
        link = document.createElement('link')
        link.rel = 'icon'
        head.appendChild(link)
      }
      link.href = logoUrl
    } catch (e) {
      // ignore in non-browser environments
    }
  }, [])

  React.useEffect(() => {
    const scriptUrl = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9855175356359761'
    const existing = document.querySelector(`script[src="${scriptUrl}"]`)

    if (!existing) {
      const script = document.createElement('script')
      script.async = true
      script.src = scriptUrl
      script.crossOrigin = 'anonymous'
      document.head.appendChild(script)
    }
  }, [])

  const Page = routes[path] || Home
  return (
    <React.Suspense fallback={<div aria-busy="true">Loading…</div>}>
      <Page />
    </React.Suspense>
  )
}

import { ErrorBoundary } from './components/ErrorBoundary'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <ErrorBoundary>
        <React.Suspense fallback={<div aria-busy="true">Loading…</div>}>
          <App />
        </React.Suspense>
      </ErrorBoundary>
    </HelmetProvider>
  </React.StrictMode>
)
