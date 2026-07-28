import React from 'react'

type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  to: string
  // Accept but ignore router-specific props from @tanstack/react-router for compatibility
  activeOptions?: unknown
  activeProps?: unknown
}

// Whitelist of anchor attributes to forward to the DOM element.
const ALLOWED_ANCHOR_ATTRS = new Set([
  'href', 'target', 'download', 'rel', 'hreflang', 'type', 'ping', 'referrerPolicy',
  'className', 'title', 'id', 'style', 'role', 'tabIndex', 'aria-label', 'aria-hidden',
  'aria-current', 'aria-describedby', 'aria-labelledby'
])

function filterAnchorProps(rest: Record<string, any>) {
  const out: Record<string, any> = {}
  for (const key of Object.keys(rest)) {
    if (ALLOWED_ANCHOR_ATTRS.has(key) || key.startsWith('aria-')) {
      out[key] = rest[key]
    }
  }
  return out
}

export function Link({ to, children, onClick, className, activeOptions, activeProps, ...rest }: LinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      (e.button && e.button !== 0)
    ) {
      // let the browser handle modified clicks and non-left clicks
      return
    }
    e.preventDefault()

    // If this is a navigation to a different path, push a new history entry.
    // If it's the same path, avoid pushing duplicate history but still scroll to top.
    const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/'
    if (currentPath !== to) {
      history.pushState({}, '', to)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }

    // Always scroll to top when navigating via the SPA links
    if (typeof window !== 'undefined') {
      try {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      } catch (err) {
        // Fallback for older browsers
        window.scrollTo(0, 0)
      }
    }

    if (onClick) onClick(e)
  }

  const isActive = typeof window !== 'undefined' && window.location.pathname === to
  const combinedClassName = [className, isActive ? 'active' : null].filter(Boolean).join(' ')

  const anchorProps = filterAnchorProps(rest as Record<string, any>)

  return (
    <a href={to} onClick={handleClick} className={combinedClassName} {...anchorProps}>
      {children}
    </a>
  )
}

export default Link
