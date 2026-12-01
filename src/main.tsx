import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import PublicLanding from './PublicLanding.tsx'
import LazyEshop from './eshop/LazyEshop.tsx'

// Na eshop.mynuta.cz se rovnou otevře e-shop, jinde přes ?prototyp=eshop.
const isEshopHost = window.location.hostname.startsWith('eshop.')
const prototype = new URLSearchParams(window.location.search).get('prototyp')
const Page = isEshopHost || prototype === 'eshop' ? LazyEshop : prototype === 'obchod' ? App : PublicLanding

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
