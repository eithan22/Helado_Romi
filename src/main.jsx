import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// El orden importa: variables.css define los tokens que global.css consume.
import './styles/variables.css'
import './styles/global.css'

// API de React 18 (createRoot). StrictMode avisa en desarrollo de patrones
// que darian problemas; no se ejecuta en el build de produccion.
createRoot(document.getElementById('raiz')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
