'use client'
import React, { useEffect, useState } from 'react'

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <a
      href="#"
      className={`back-to-top text-center`}
      id="back-to-top"
      style={{
        display: isVisible ? 'block' : 'none',
      }}
      onClick={scrollToTop}>
      <i className="mdi mdi-chevron-up d-block"></i>
    </a>
  )
}

export default BackToTop
