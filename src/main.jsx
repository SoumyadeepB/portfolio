import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App'
import { AppProviders } from './app/AppProviders'
import './styles/index.css'

const showResume = new URLSearchParams(window.location.search).has('resume')
const Resume = React.lazy(() => import('./features/resume/Resume'))
if (showResume) document.title = 'Soumyadeep Bhattacharjee | Résumé'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {showResume ? (
      <React.Suspense fallback={null}><Resume /></React.Suspense>
    ) : (
      <AppProviders><App /></AppProviders>
    )}
  </React.StrictMode>
)
