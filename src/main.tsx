import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { HelmetProvider } from 'react-helmet-async'

// Simple path-based router to serve the three pages for deployment
// Exports from the route files are added so pages can be rendered directly.
import Home from './routes/index'
import About from './routes/about'
import Visit from './routes/visit'

const routes: Record<string, React.ComponentType> = {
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
  return <Page />
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </React.StrictMode>
)
