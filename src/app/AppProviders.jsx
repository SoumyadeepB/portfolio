import { ThemeProvider } from '@/features/theme/ThemeProvider'
import { ErrorBoundary } from './ErrorBoundary'

export function AppProviders({ children }) {
  return (
    <ErrorBoundary>
      <ThemeProvider>{children}</ThemeProvider>
    </ErrorBoundary>
  )
}
