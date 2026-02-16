'use client'
import logolight from '@/assets/images/logo-light.png'
import logo from '@/assets/images/logo.svg'
import useActiveSection from '@/hook/useActiveSection'
import useScrollEvent from '@/hook/useScrollEvent'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export type NavItem = {
  label: string
  href: string
}

export const sectionIds: NavItem[] = [
  { label: 'Home', href: 'home' },
  { label: 'Features', href: 'services' },
  { label: 'Showcase', href: 'work' },
  { label: 'Review', href: 'review' },
  { label: 'Pricing', href: 'price' },
  { label: 'Contact', href: 'contact' },
]
const Header = () => {
  const { scrollY } = useScrollEvent()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const activeSection = useActiveSection(sectionIds.map((item) => item.href))

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') {
      setTheme(stored)
      return
    }
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    setTheme(systemTheme)
  }, [])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    const root = document.documentElement
    root.classList.remove('theme-light', 'theme-dark')
    root.classList.add(`theme-${nextTheme}`)
    localStorage.setItem('theme', nextTheme)
  }

  return (
    <>
      <nav className={`navbar navbar-expand-lg fixed-top navbar-custom navbar-light sticky nav-${scrollY > 100 && 'sticky'}`}>
        <div className="container">
          <Link className="navbar-brand" href="/">
            <Image src={logo} className="l-dark" width={120} height={68} quality={100} alt="" />
            <Image src={logolight} className="l-light" width={120} height={68} quality={100} alt="" />
          </Link>
          <button className="navbar-toggler" type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-expanded={isMenuOpen}>
            <span className="mdi mdi-menu" />
          </button>
          <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navbarCollapse">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              {sectionIds.map((item, idx) => (
                <li key={idx} className={`nav-item ${activeSection === item.href ? 'active' : ''}`}>
                  <Link href={`#${item.href}`} className="nav-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="d-flex align-items-center">
              <button type="button" className="theme-toggle ms-3" onClick={toggleTheme} aria-label="Toggle theme">
                <span className={`mdi ${theme === 'dark' ? 'mdi-white-balance-sunny' : 'mdi-weather-night'}`} />
              </button>
              <Link href="#download" className="login-button mouse-down ms-3">
                Download
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Header
