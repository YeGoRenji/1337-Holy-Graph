import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Stats } from '@react-three/drei'
import { extend } from '@react-three/fiber'
import ScanMaterial from './materials/ScanMaterial.tsx'



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Stats/>
  </StrictMode>,
)
