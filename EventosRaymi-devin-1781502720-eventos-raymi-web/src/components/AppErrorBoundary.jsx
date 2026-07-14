import { Component } from 'react'

export default class AppErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error no controlado en la aplicación', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          role="alert"
          className="flex min-h-screen items-center justify-center bg-cream px-6 text-center"
        >
          <div className="max-w-lg rounded-2xl border border-red-200 bg-white p-8 shadow-lg">
            <h1 className="font-serif text-3xl font-bold text-navy">Algo salió mal</h1>
            <p className="mt-3 text-sm leading-relaxed text-navy-700/70">
              No pudimos mostrar esta página. Recárgala para intentarlo nuevamente.
            </p>
            <button
              type="button"
              className="btn-navy mt-6"
              onClick={() => window.location.reload()}
            >
              Recargar página
            </button>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}
