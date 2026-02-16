'use client'
import { useEffect } from 'react'
import Aos from 'aos'

export default function AosWrapper() {
  useEffect(() => {
    Aos.init()
  }, [])
  return null
}
