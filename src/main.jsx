import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './auth/AuthProvider'
import { ThemeProvider } from './theme/ThemeProvider'
import '@fontsource/vazirmatn/400.css'
import '@fontsource/vazirmatn/500.css'
import '@fontsource/vazirmatn/600.css'
import '@fontsource/vazirmatn/700.css'
import './index.css'
import App from './App.jsx'
import './mobile-redesign.css'
import './light-theme.css'
import './product-v2.css'
import './design-system-v3.css'
import { FeedbackProvider } from './components/FeedbackProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider><FeedbackProvider><AuthProvider><App /></AuthProvider></FeedbackProvider></ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
