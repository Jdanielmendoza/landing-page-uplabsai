'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Language = 'es' | 'en'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  isAutoDetected: boolean
  detectedRegion: string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

interface LanguageProviderProps {
  children: React.ReactNode
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('es')
  const [isAutoDetected, setIsAutoDetected] = useState(false)
  const [detectedRegion, setDetectedRegion] = useState('')

  // Detectar idioma por región
  useEffect(() => {
    const detectLanguage = async () => {
      try {
        // Intentar obtener la ubicación del usuario
        const response = await fetch('https://ipapi.co/json/')
        const data = await response.json()
        
        const country = data.country_code?.toLowerCase()
        const region = data.country_name || 'Unknown'
        
        setDetectedRegion(region)
        
        // Detectar idioma basado en el país
        let detectedLang: Language = 'es'
        let autoDetected = false
        
        if (country === 'us' || country === 'ca' || country === 'gb' || country === 'au') {
          detectedLang = 'en'
          autoDetected = true
        } else if (country === 'bo' || country === 'es' || country === 'mx' || country === 'ar') {
          detectedLang = 'es'
          autoDetected = true
        }
        
        // Solo aplicar detección automática si no hay preferencia guardada
        const savedLanguage = localStorage.getItem('preferred-language')
        if (!savedLanguage && autoDetected) {
          setLanguageState(detectedLang)
          setIsAutoDetected(true)
        } else if (savedLanguage) {
          setLanguageState(savedLanguage as Language)
          setIsAutoDetected(false)
        }
        
      } catch (error) {
        console.log('No se pudo detectar la región automáticamente')
        // Fallback: usar español por defecto
        setLanguageState('es')
        setDetectedRegion('Bolivia')
        setIsAutoDetected(false)
      }
    }

    detectLanguage()
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('preferred-language', lang)
    setIsAutoDetected(false)
  }

  const value: LanguageContextType = {
    language,
    setLanguage,
    isAutoDetected,
    detectedRegion
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
} 