import { useEffect, useState } from 'react'

let activeLanguage = 'EN'

export function useLanguage() {
  const [language, setLanguage] = useState(activeLanguage)

  useEffect(() => {
    const handler = event => setLanguage(event.detail === 'FR' ? 'FR' : 'EN')
    window.addEventListener('azad-language', handler)
    return () => window.removeEventListener('azad-language', handler)
  }, [])

  return language
}

export function updateLanguage(language) {
  activeLanguage = language === 'FR' ? 'FR' : 'EN'
  window.dispatchEvent(new CustomEvent('azad-language', { detail: activeLanguage }))
}
