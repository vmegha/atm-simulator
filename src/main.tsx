import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ATMProvider } from './context/AtmContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ATMProvider>
      <App />
    </ATMProvider>
  </StrictMode>,
)
