import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <main className="grid min-h-dvh place-items-center px-6 text-center">
        <div>
          <p className="section-eyebrow">System interruption</p>
          <h1 className="mt-5 text-4xl font-medium tracking-tight">The portfolio could not render.</h1>
          <button
            type="button"
            className="monastic-button monastic-button-primary mt-8"
            onClick={() => window.location.reload()}
          >
            Reload experience
          </button>
        </div>
      </main>
    )
  }
}
