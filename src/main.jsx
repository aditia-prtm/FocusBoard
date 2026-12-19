import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { queryClient } from './lib/queryClient.js'
import { AuthProvider } from './contexts/AuthContext.jsx'
import { FocusTimerProvider } from './contexts/FocusTimerContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <FocusTimerProvider>
          <BrowserRouter>
            <App />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#1b0e52',
                  color: '#ffffff',
                  border: '1px solid rgba(129, 140, 248, 0.25)',
                },
              }}
            />
          </BrowserRouter>
        </FocusTimerProvider>
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>
)
