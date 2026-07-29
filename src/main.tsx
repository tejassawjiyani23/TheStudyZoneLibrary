import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { HelmetProvider } from 'react-helmet-async'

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
