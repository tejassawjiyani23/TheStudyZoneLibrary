import React from 'react'

interface State {
  hasError: boolean
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Optionally log to an error reporting service
    // console.error('ErrorBoundary caught', error, info)
  }

  reset = () => this.setState({ hasError: false })

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 text-center">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Something went wrong while loading this section.</h2>
            <p className="mb-4 text-sm text-muted-foreground">Try reloading the page or come back later.</p>
            <div className="flex items-center justify-center gap-3">
              <button onClick={() => window.location.reload()} className="px-4 py-2 bg-gold text-primary-foreground rounded">Reload</button>
              <button onClick={this.reset} className="px-4 py-2 border rounded">Dismiss</button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
