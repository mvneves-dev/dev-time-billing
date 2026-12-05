import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

console.info('%cDev Time Billing • Marcus V. Neves | NVX — https://github.com/mvneves-dev', 'color:#D4AF37;font-weight:600')

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>,
)
