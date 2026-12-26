import { UI_SIZES, applyScale, savedSize } from './uiScale'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

applyScale(UI_SIZES[savedSize()].scale)
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
