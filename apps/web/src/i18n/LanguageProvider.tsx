import { useState, type ReactNode } from 'react'
import { LanguageContext, type Language } from './translations'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const nextLanguage = language === 'es' ? 'en' : 'es'

  function changeLanguage() {
    document.documentElement.lang = nextLanguage
    setLanguage(nextLanguage)
  }

  return (
    <LanguageContext value={language}>
      {children}
      <button
        className="fixed bottom-4 right-4 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-700"
        lang={nextLanguage}
        onClick={changeLanguage}
        type="button"
      >
        {nextLanguage === 'en' ? 'English' : 'Español'}
      </button>
    </LanguageContext>
  )
}
