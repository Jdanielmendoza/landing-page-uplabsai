'use client'

import { useState } from 'react'
import { Globe, Languages, Sparkles, Check } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'

export const LanguageSwitch = () => {
  const { language, setLanguage, isAutoDetected, detectedRegion } = useLanguage()
  const [isAnimating, setIsAnimating] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handleToggle = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setLanguage(language === 'es' ? 'en' : 'es')
      setIsAnimating(false)
    }, 300)
  }

  const isEnglish = language === 'en'

  return (
    <div className="relative">
      {/* Anillo de luz */}
      <div className={`absolute inset-0 rounded-full transition-all duration-500 ${
        isEnglish 
          ? 'bg-gradient-to-r from-blue-400 to-purple-500 blur-xl opacity-30' 
          : 'bg-gradient-to-r from-green-400 to-emerald-500 blur-xl opacity-30'
      } ${isHovered ? 'opacity-50' : ''}`}></div>
      
      {/* Switch principal */}
      <button
        onClick={handleToggle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative w-20 h-20 rounded-full transition-all duration-500 ease-in-out transform hover:scale-110 ${
          isEnglish 
            ? 'bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/50' 
            : 'bg-gradient-to-r from-green-500 to-emerald-600 shadow-lg shadow-green-500/50'
        } ${isAnimating ? 'scale-110' : 'scale-100'}`}
      >
        {/* Capa de cristal */}
        <div className="absolute inset-2 rounded-full bg-white/10 backdrop-blur-sm"></div>
        
        {/* Contenido central */}
        <div className="absolute inset-0 flex items-center justify-center">
          {isEnglish ? (
            <div className="text-center">
              <div className="text-2xl">🇺🇸</div>
              <div className="text-xs font-bold text-white">EN</div>
            </div>
          ) : (
            <div className="text-center">
              <div className="text-2xl">🇪🇸</div>
              <div className="text-xs font-bold text-white">ES</div>
            </div>
          )}
        </div>
        
        {/* Efectos de partículas */}
        <div className="absolute inset-0 rounded-full overflow-hidden">
          <div className={`absolute inset-0 transition-all duration-500 ${
            isEnglish ? 'animate-spin' : ''
          }`}>
            <div className="w-1 h-1 bg-yellow-300 rounded-full absolute top-2 left-4 animate-pulse"></div>
            <div className="w-1 h-1 bg-blue-300 rounded-full absolute top-4 right-2 animate-pulse delay-100"></div>
            <div className="w-1 h-1 bg-green-300 rounded-full absolute bottom-2 left-6 animate-pulse delay-200"></div>
          </div>
        </div>
        
        {/* Iconos de fondo */}
        <div className="absolute inset-0 flex items-center justify-between px-2 opacity-30">
          <Globe className="w-4 h-4 text-white" />
          <Languages className="w-4 h-4 text-white" />
        </div>
      </button>
      
      {/* Indicador de detección automática */}
      {isAutoDetected && (
        <div className="absolute -top-2 -right-2">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-1">
            <Sparkles className="w-3 h-3 text-white" />
          </div>
        </div>
      )}
    </div>
  )
}

// Componente de dropdown para idiomas
export const LanguageDropdown = () => {
  const { language, setLanguage, isAutoDetected, detectedRegion } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  const languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸', region: 'Bolivia' },
    { code: 'en', name: 'English', flag: '🇺🇸', region: 'United States' }
  ]

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-3 py-2 text-white hover:bg-white/20 transition-all duration-300"
      >
        <div className="text-lg">
          {languages.find(lang => lang.code === language)?.flag}
        </div>
        <span className="text-sm font-medium">
          {languages.find(lang => lang.code === language)?.code.toUpperCase()}
        </span>
        {isAutoDetected && (
          <Sparkles className="w-3 h-3 text-purple-300" />
        )}
      </button>
      
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg overflow-hidden z-50 min-w-[200px]">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code as 'es' | 'en')
                setIsOpen(false)
              }}
              className={`w-full p-3 flex items-center space-x-3 text-left hover:bg-white/20 transition-all duration-200 ${
                language === lang.code ? 'bg-purple-500/30' : ''
              }`}
            >
              <div className="text-xl">{lang.flag}</div>
              <div className="flex-1">
                <div className="font-semibold text-white">{lang.name}</div>
                <div className="text-xs text-gray-300">{lang.region}</div>
              </div>
              {language === lang.code && (
                <Check className="w-4 h-4 text-green-400" />
              )}
            </button>
          ))}
          
          {/* Información de detección automática */}
          {isAutoDetected && (
            <div className="p-3 border-t border-white/10">
              <div className="flex items-center space-x-2 text-xs text-gray-300">
                <Sparkles className="w-3 h-3 text-purple-300" />
                <span>Auto-detected: {detectedRegion}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
} 