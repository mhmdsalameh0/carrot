'use client'

import logo from '@/assets/images/logo.svg'
import { useEffect, useRef, useState } from 'react'

const Preloader = () => {
  const [isVisible, setIsVisible] = useState(true)
  const [isClosing, setIsClosing] = useState(false)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const closeLoader = () => {
      closeTimerRef.current = setTimeout(() => {
        setIsClosing(true)
        hideTimerRef.current = setTimeout(() => setIsVisible(false), 380)
      }, 700)
    }

    if (document.readyState === 'complete') {
      closeLoader()
    } else {
      window.addEventListener('load', closeLoader, { once: true })
    }

    return () => {
      window.removeEventListener('load', closeLoader)
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div className={`app-loader ${isClosing ? 'is-hidden' : ''}`} aria-hidden="true">
      <div className="app-loader-wrap">
        <div className="app-loader-logo">
          <img src={logo.src} alt="Carrot" className="app-loader-logo-base" />
          <img src={logo.src} alt="Carrot" className="app-loader-logo-fill" />
        </div>
        <p className="app-loader-tagline mb-0">Blog To Log</p>
      </div>
    </div>
  )
}

export default Preloader
