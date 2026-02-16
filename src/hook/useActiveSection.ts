import { useEffect, useState } from 'react'

const useActiveSection = (sectionIds: string[]) => {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] ?? null)

  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPos = window.scrollY + 150

          for (const id of sectionIds) {
            const section = document.getElementById(id)
            if (section) {
              const top = section.offsetTop
              const height = section.offsetHeight

              if (scrollPos >= top && scrollPos < top + height) {
                setActiveSection(id)
                return
              }
            }
          }

          ticking = false
        })

        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [sectionIds])

  return activeSection
}

export default useActiveSection
