import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { SettingsContext, type Language, type ThemeMode, type TranslationKey } from './settingsContext'
import { translations } from './translations'

function readLanguage(): Language {
  const saved = window.localStorage.getItem('novaplay-language')
  return saved === 'kk' || saved === 'en' || saved === 'ru' ? saved : 'kk'
}

function readTheme(): ThemeMode {
  const saved = window.localStorage.getItem('novaplay-theme')
  return saved === 'light' || saved === 'dark' ? saved : 'dark'
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(readLanguage)
  const [theme, setTheme] = useState<ThemeMode>(readTheme)

  useEffect(() => {
    window.localStorage.setItem('novaplay-language', language)
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    window.localStorage.setItem('novaplay-theme', theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  const value = useMemo(
    () => ({
      language,
      theme,
      setLanguage,
      toggleTheme: () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
      t: (key: TranslationKey) => translations[language][key],
    }),
    [language, theme],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}
