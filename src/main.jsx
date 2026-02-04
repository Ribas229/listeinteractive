import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ThemeCouleur from './context/ThemeContext.jsx'

createRoot(document.getElementById('root')).render(
  <ThemeCouleur>
    <App />
  </ThemeCouleur>,
)
