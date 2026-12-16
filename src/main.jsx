import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import App from './App.jsx'

// El orden importa: variables.css define los tokens que global.css consume.
import './styles/variables.css'
import './styles/global.css'

// API de React 18 (createRoot). StrictMode avisa en desarrollo de patrones
// que darian problemas; no se ejecuta en el build de produccion.
createRoot(document.getElementById('raiz')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
