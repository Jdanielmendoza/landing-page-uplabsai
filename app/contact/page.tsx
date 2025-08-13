'use client'

import { useState } from 'react'
import { ParallaxProvider } from 'react-scroll-parallax'
import { Mail, MapPin, Linkedin, Twitter, Phone, Clock, ShieldCheck, MessageSquare, Mic, Bot, Users, Building, Zap, Target, CheckCircle } from 'lucide-react'
import Link from 'next/link'

// Componente para selector de país con código telefónico
const PhoneCountrySelector = ({ value, onChange }: { value: string; onChange: (value: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState({
    name: 'Bolivia',
    code: 'BO',
    dialCode: '+591',
    flag: '🇧🇴'
  })

  const countries = [
    { name: 'Bolivia', code: 'BO', dialCode: '+591', flag: '🇧🇴' },
    { name: 'Estados Unidos', code: 'US', dialCode: '+1', flag: '🇺🇸' },
    { name: 'México', code: 'MX', dialCode: '+52', flag: '🇲🇽' },
    { name: 'Argentina', code: 'AR', dialCode: '+54', flag: '🇦🇷' },
    { name: 'Brasil', code: 'BR', dialCode: '+55', flag: '🇧🇷' },
    { name: 'Chile', code: 'CL', dialCode: '+56', flag: '🇨🇱' },
    { name: 'Colombia', code: 'CO', dialCode: '+57', flag: '🇨🇴' },
    { name: 'Perú', code: 'PE', dialCode: '+51', flag: '🇵🇪' },
    { name: 'España', code: 'ES', dialCode: '+34', flag: '🇪🇸' },
    { name: 'Reino Unido', code: 'GB', dialCode: '+44', flag: '🇬🇧' },
    { name: 'Alemania', code: 'DE', dialCode: '+49', flag: '🇩🇪' },
    { name: 'Francia', code: 'FR', dialCode: '+33', flag: '🇫🇷' },
    { name: 'Italia', code: 'IT', dialCode: '+39', flag: '🇮🇹' },
    { name: 'Canadá', code: 'CA', dialCode: '+1', flag: '🇨🇦' },
    { name: 'Australia', code: 'AU', dialCode: '+61', flag: '🇦🇺' },
    { name: 'China', code: 'CN', dialCode: '+86', flag: '🇨🇳' },
    { name: 'Japón', code: 'JP', dialCode: '+81', flag: '🇯🇵' },
    { name: 'Corea del Sur', code: 'KR', dialCode: '+82', flag: '🇰🇷' },
    { name: 'India', code: 'IN', dialCode: '+91', flag: '🇮🇳' },
    { name: 'Singapur', code: 'SG', dialCode: '+65', flag: '🇸🇬' },
    { name: 'Emiratos Árabes Unidos', code: 'AE', dialCode: '+971', flag: '🇦🇪' },
    { name: 'Israel', code: 'IL', dialCode: '+972', flag: '🇮🇱' },
    { name: 'Sudáfrica', code: 'ZA', dialCode: '+27', flag: '🇿🇦' }
  ]

  const handleCountrySelect = (country: typeof countries[0]) => {
    setSelectedCountry(country)
    setIsOpen(false)
    // Actualizar el valor con el código del país
    const phoneNumber = value.replace(/^\+\d+\s*/, '') // Remover código anterior
    onChange(`${country.dialCode} ${phoneNumber}`)
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const phoneValue = e.target.value
    // Mantener el código del país seleccionado
    const phoneNumber = phoneValue.replace(/^\+\d+\s*/, '') // Remover código anterior
    onChange(`${selectedCountry.dialCode} ${phoneNumber}`)
  }

  return (
    <div className="relative">
      <div className="flex gap-2">
        {/* Selector de país */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-2 bg-black/30 border border-gray-600 text-white px-3 py-2 rounded-md focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 w-24"
          >
            <span className="text-lg">{selectedCountry.flag}</span>
            <span className="text-sm">{selectedCountry.dialCode}</span>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {/* Dropdown de países */}
          {isOpen && (
            <div className="absolute top-full left-0 mt-1 bg-black/95 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl z-50 max-h-60 overflow-y-auto min-w-[200px]">
              {countries.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => handleCountrySelect(country)}
                  className="flex items-center space-x-3 w-full px-4 py-2 text-left text-white hover:bg-white/10 transition-colors"
                >
                  <span className="text-lg">{country.flag}</span>
                  <span className="text-sm">{country.name}</span>
                  <span className="text-xs text-gray-400 ml-auto">{country.dialCode}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        
        {/* Input de teléfono */}
        <input
          type="tel" 
          placeholder="Celular" 
          value={value.replace(/^\+\d+\s*/, '')} // Mostrar solo el número sin código
          onChange={handlePhoneChange}
          className="flex w-full rounded-md border px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base"
        />
      </div>
    </div>
  )
}

// Header Component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isContactDropdownOpen, setIsContactDropdownOpen] = useState(false)

  const handleScroll = () => {
    const scrolled = window.scrollY > 10
    if (scrolled) {
      document.querySelector('.header')?.classList.add('scrolled')
    } else {
      document.querySelector('.header')?.classList.remove('scrolled')
    }
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
    setIsContactDropdownOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 header bg-black/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/home" className="flex items-center space-x-2">
            <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-6 sm:h-8" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => {
                const element = document.getElementById('soluciones')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform text-gray-300 hover:text-white hover:bg-white/10"
            >
              Soluciones
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('industrias')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform text-gray-300 hover:text-white hover:bg-white/10"
            >
              Industrias
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('metodologia')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform text-gray-300 hover:text-white hover:bg-white/10"
            >
              Metodología
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('resultados')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform text-gray-300 hover:text-white hover:bg-white/10"
            >
              Resultados
            </button>
            <div className="relative">
              <button
                onMouseEnter={() => setIsContactDropdownOpen(true)}
                onMouseLeave={() => setIsContactDropdownOpen(false)}
                className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform text-gray-300 hover:text-white hover:bg-white/10"
              >
                Contacto
              </button>
              {isContactDropdownOpen && (
                <div 
                  onMouseEnter={() => setIsContactDropdownOpen(true)}
                  onMouseLeave={() => setIsContactDropdownOpen(false)}
                  className="absolute top-full left-0 mt-2 bg-black/90 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden transition-all duration-300 ease-out transform origin-top scale-95 opacity-0 animate-in slide-in-from-top-2"
                >
                  
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/10 py-4">
            <div className="flex flex-col space-y-2">
              <button
                onClick={() => {
                  setIsMenuOpen(false); // Cierra el menú al hacer clic
                  scrollToSection('soluciones');
                }}
                className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors"
              >
                Soluciones
              </button>
              <button
                onClick={() => {
                  setIsMenuOpen(false); // Cierra el menú al hacer clic
                  scrollToSection('industrias');
                }}
                className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors"
              >
                Industrias
              </button>
              <button
                onClick={() => {
                  setIsMenuOpen(false); // Cierra el menú al hacer clic
                  scrollToSection('metodologia');
                }}
                className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors"
              >
                Metodología
              </button>
              <button
                onClick={() => {
                  setIsMenuOpen(false); // Cierra el menú al hacer clic
                  scrollToSection('resultados');
                }}
                className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors"
              >
                Resultados
              </button>
              <Link
                href="/contact"
                className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors"
              >
                Contacto
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

// Hero Section
const HeroSection = () => (
  <section className="relative py-20 text-center pt-40">
    <div className="max-w-4xl mx-auto px-4 sm:px-6">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6">
        ¿Cómo podemos ayudarte?
      </h1>
      <p className="text-base sm:text-lg lg:text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
        Conecta con nuestro equipo de expertos en agentes de IA y descubre cómo podemos transformar tu negocio
      </p>
    </div>
  </section>
)

// Cards de Contacto
const ContactCards = () => (
  <section className="py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Card 1: Consultoría */}
        <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 overflow-hidden">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
          <div className="relative z-10">
            <div className="mb-6 inline-block bg-white/10 p-4 rounded-xl transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
              <Users className="h-8 w-8 text-purple-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">Consultoría Estratégica</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Evaluamos tus procesos actuales y diseñamos una estrategia personalizada de automatización con agentes de IA
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">Análisis de procesos</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">ROI proyectado</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">Roadmap de implementación</span>
              </div>
            </div>
            <button className="w-full mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300">
              Solicitar Consultoría
            </button>
          </div>
        </div>

        {/* Card 2: Demo */}
        <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 overflow-hidden">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-blue-500/10 to-blue-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
          <div className="relative z-10">
            <div className="mb-6 inline-block bg-white/10 p-4 rounded-xl transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
              <Bot className="h-8 w-8 text-blue-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">Demo Personalizada</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Experimenta con nuestros agentes de IA en un entorno controlado diseñado específicamente para tu industria
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">Demo en vivo</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">Casos de uso reales</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">30 minutos</span>
              </div>
            </div>
            <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300">
              Agendar Demo
            </button>
          </div>
        </div>

        {/* Card 3: Soporte */}
        <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 overflow-hidden">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-green-500/10 to-green-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
          <div className="relative z-10">
            <div className="mb-6 inline-block bg-white/10 p-4 rounded-xl transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
              <MessageSquare className="h-8 w-8 text-green-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">Soporte Técnico</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Nuestro equipo de expertos está disponible 24/7 para resolver cualquier consulta sobre nuestros agentes de IA
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">Soporte 24/7</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">Chat en vivo</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">Respuesta inmediata</span>
              </div>
            </div>
            <button className="w-full mt-6 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300">
              Contactar Soporte
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
)

// Formulario Principal
const ContactForm = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    email: '',
    telefono: '',
    proceso: ''
  })
  const [errors, setErrors] = useState<{[key: string]: string}>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es requerido'
    if (!formData.empresa.trim()) newErrors.empresa = 'La empresa es requerida'
    if (!formData.email.trim()) newErrors.email = 'El email es requerido'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email inválido'
    else {
      // Validar que no sea un correo personal
      const personalDomains = ['gmail.com', 'outlook.com', 'hotmail.com', 'yahoo.com', 'yahoo.es', 'live.com', 'msn.com']
      const emailDomain = formData.email.split('@')[1]?.toLowerCase()
      if (personalDomains.includes(emailDomain)) {
        newErrors.email = 'Ingresa un correo corporativo'
      }
    }
    if (!formData.telefono.trim()) {
        newErrors.telefono = 'El celular es requerido'
    } else {
        const digitsOnly = formData.telefono.replace(/[^0-9]/g, ''); // Elimina todo excepto dígitos
        if (digitsOnly.length < 7 || digitsOnly.length > 15) {
            newErrors.telefono = 'El celular debe tener entre 7 y 15 dígitos'
        }
    }
    if (!formData.proceso.trim()) newErrors.proceso = 'El proceso es requerido'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    
    setIsSubmitting(true)
    // Simular envío
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitted(true)
    setIsSubmitting(false)
    
    // Reset form después de 3 segundos
    setTimeout(() => {
        setFormData({nombre: '', empresa: '', email: '', proceso: '', telefono: ''})
        setIsSubmitted(false)
    }, 3000)
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-4 sm:p-6 md:p-8 lg:p-12 backdrop-blur-sm transition-all duration-500 ease-out overflow-hidden transform-gpu">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 blur-3xl"></div>
          <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-purple-500/10 to-purple-500/5 blur-2xl"></div>
          <div className="relative z-10">
            <div className="text-center mb-6 sm:mb-8 md:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 leading-tight">Automate Processes with AI Agents</h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10 md:mb-12">We help businesses reduce costs and increase productivity with Voice and Text AI Agents with hyper realistic capabilities</p>
            </div>
            
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">¡Mensaje Enviado!</h3>
                  <p className="text-gray-400">Nos contactaremos contigo muy pronto</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                        <div className="relative">
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-20">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                            </div>
                            <input
                                type="text"
                                value={formData.nombre}
                                onChange={(e) => handleChange('nombre', e.target.value)}
                                className={`flex w-full rounded-md border px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base pl-10 ${errors.nombre ? 'border-red-500' : ''}`}
                                placeholder="Nombre Completo *"
                            />
                        </div>
                        {errors.nombre && (
                          <div role="alert" className="relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground text-foreground bg-red-500/10 border-red-500/20 mt-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-x h-4 w-4 text-red-400">
                              <circle cx="12" cy="12" r="10"></circle>
                              <path d="m15 9-6 6"></path>
                              <path d="m9 9 6 6"></path>
                            </svg>
                            <div className="text-sm [&_p]:leading-relaxed text-red-400">{errors.nombre}</div>
                          </div>
                        )}
                    </div>
                    <div>
                        <div className="relative">
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-20">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                    <polyline points="9,22 9,12 15,12 15,22"></polyline>
                                </svg>
                            </div>
                            <input
                                type="text"
                                value={formData.empresa}
                                onChange={(e) => handleChange('empresa', e.target.value)}
                                className={`flex w-full rounded-md border px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base pl-10 ${errors.empresa ? 'border-red-500' : ''}`}
                                placeholder="Nombre de la Empresa *"
                            />
                        </div>
                        {errors.empresa && (
                          <div role="alert" className="relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground text-foreground bg-red-500/10 border-red-500/20 mt-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-x h-4 w-4 text-red-400">
                              <circle cx="12" cy="12" r="10"></circle>
                              <path d="m15 9-6 6"></path>
                              <path d="m9 9 6 6"></path>
                            </svg>
                            <div className="text-sm [&_p]:leading-relaxed text-red-400">{errors.empresa}</div>
                          </div>
                        )}
                    </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                        <div className="relative">
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-20">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                    <polyline points="22,6 12,13 2,6"></polyline>
                                </svg>
                            </div>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                                className={`flex w-full rounded-md border px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base pl-10 ${errors.email ? 'border-red-500' : ''}`}
                                placeholder="Email Corporativo *"
                            />
                        </div>
                        {errors.email && (
                          <div role="alert" className="relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground text-foreground bg-red-500/10 border-red-500/20 mt-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-x h-4 w-4 text-red-400">
                              <circle cx="12" cy="12" r="10"></circle>
                              <path d="m15 9-6 6"></path>
                              <path d="m9 9 6 6"></path>
                            </svg>
                            <div className="text-sm [&_p]:leading-relaxed text-red-400">{errors.email}</div>
                          </div>
                        )}
                    </div>
                    <div>
                        <div className="relative">
                            <PhoneCountrySelector 
                                value={formData.telefono}
                                onChange={(value) => handleChange('telefono', value)}
                            />
                        </div>
                        {errors.telefono && (
                          <div role="alert" className="relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground text-foreground bg-red-500/10 border-red-500/20 mt-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-x h-4 w-4 text-red-400">
                              <circle cx="12" cy="12" r="10"></circle>
                              <path d="m15 9-6 6"></path>
                              <path d="m9 9 6 6"></path>
                            </svg>
                            <div className="text-sm [&_p]:leading-relaxed text-red-400">{errors.telefono}</div>
                          </div>
                        )}
                    </div>
                </div>

                <div>
                    <div className="relative">
                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-20">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                                <circle cx="12" cy="12" r="10"></circle>
                                <line x1="12" x2="12" y1="17" y2="17"></line>
                            </svg>
                        </div>
                        <input
                            type="text"
                            value={formData.proceso}
                            onChange={(e) => handleChange('proceso', e.target.value)}
                            className={`flex w-full rounded-md border px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base pl-10 ${errors.proceso ? 'border-red-500' : ''}`}
                            placeholder="¿En qué proceso busca mejorar? *"
                        />
                    </div>
                    {errors.proceso && (
                      <div role="alert" className="relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground text-foreground bg-red-500/10 border-red-500/20 mt-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-x h-4 w-4 text-red-400">
                          <circle cx="12" cy="12" r="10"></circle>
                          <path d="m15 9-6 6"></path>
                          <path d="m9 9 6 6"></path>
                        </svg>
                        <div className="text-sm [&_p]:leading-relaxed text-red-400">{errors.proceso}</div>
                      </div>
                    )}
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary hover:bg-primary/90 h-10 px-4 w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm sm:text-base md:text-lg lg:text-xl py-3 sm:py-4 md:py-6 mt-6 sm:mt-8 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed font-light"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      <span>Agendar Reunión</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-4 w-full bg-[#10141C] hover:bg-[#10141C]/80 border border-gray-600 text-gray-300 hover:text-white text-sm sm:text-base md:text-lg lg:text-xl py-3 sm:py-4 md:py-6 mt-4 transition-all duration-300 font-light"
                >
                  Más Información
                </button>
                <p className="text-center text-xs sm:text-sm text-gray-500 mt-4">* Campos obligatorios. Sus datos están protegidos y no serán compartidos.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Información de Contacto
const ContactInfo = () => (
  <section className="py-16">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-purple-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Email</h3>
          <p className="text-gray-400">contacto@uplabs.ai</p>
          <p className="text-sm text-gray-500 mt-2">Respuesta en 24h</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Phone className="w-8 h-8 text-blue-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Teléfono</h3>
          <p className="text-gray-400">+591 70000000</p>
          <p className="text-sm text-gray-500 mt-2">Lun-Vie 8AM-6PM</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-green-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Oficina</h3>
          <p className="text-gray-400">Edif. Manzana 40</p>
          <p className="text-sm text-gray-500 mt-2">Santa Cruz, Bolivia</p>
        </div>
      </div>
    </div>
  </section>
)

// Footer Component
const Footer = () => (
  <footer className="relative overflow-hidden border-t border-white/10 bg-[#05000E]/60 backdrop-blur-xl text-gray-400 text-sm">
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute -top-40 -left-40 h-[28rem] w-[28rem] bg-[#5E17EB]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[30rem] w-[30rem] bg-[#3b82f6]/8 rounded-full blur-[160px]" />
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
      <div>
        <div className="mb-4">
          <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-8" />
        </div>
        <p className="leading-relaxed">
          Automatizamos procesos de generación de leads, atención al cliente y
          optimización operativa mediante agentes de voz y texto impulsados por IA.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="text-white font-semibold mb-3">Soluciones</h4>
        <Link href="/home#soluciones" className="block hover:text-white transition-colors">Generación de Leads</Link>
        <Link href="/home#soluciones" className="block hover:text-white transition-colors">Atención al Cliente</Link>
        <Link href="/home#soluciones" className="block hover:text-white transition-colors">Optimización de Cobranzas</Link>
        <Link href="/home#soluciones" className="block hover:text-white transition-colors">Encuestas Inteligentes</Link>
      </div>
      <div className="space-y-3">
        <h4 className="text-white font-semibold mb-3">Empresa</h4>
        <Link href="/home#metodologia" className="block hover:text-white transition-colors">Metodología</Link>
        <Link href="/home#ventajas" className="block hover:text-white transition-colors">Ventajas</Link>
        <Link href="/home#resultados" className="block hover:text-white transition-colors">Resultados</Link>
        <Link href="/contact" className="block hover:text-white transition-colors">Contacto</Link>
        <Link href="/about" className="block hover:text-white transition-colors">Sobre Nosotros</Link>
        <Link href="/team" className="block hover:text-white transition-colors">Nuestro Equipo</Link>
      </div>
      <div className="space-y-3">
        <h4 className="text-white font-semibold mb-3">Certificaciones</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span>ISO 27001 - Seguridad</span>
          </div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span>SOC 2 Type II</span>
          </div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span>GDPR Compliance</span>
          </div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span>HIPAA Ready</span>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <h4 className="text-white font-semibold mb-3">Contacto</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Mail className="h-4 w-4 text-purple-400" />
            <span>contacto@uplabs.ai</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-purple-400" />
            <span>Santa Cruz, Bolivia</span>
          </div>
        </div>
        <div className="flex space-x-4 mt-4">
          <Link href="https://www.linkedin.com/company/uplabs-ai/" target="_blank" className="hover:text-white transition-colors">
            <Linkedin className="h-5 w-5" />
          </Link>
          <Link href="https://twitter.com" target="_blank" className="hover:text-white transition-colors">
            <Twitter className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
    <div className="border-t border-[#374151]/40 py-4 text-center text-xs text-gray-500">
      © {new Date().getFullYear()} UPLABS AI · Todos los derechos reservados
    </div>
  </footer>
)

export default function ContactPage() {
  return (
    <ParallaxProvider>
      <div className="bg-black">
        <Header />
        <main>
          <HeroSection />
          <ContactCards />
          <ContactForm />
          <ContactInfo />
        </main>
        <Footer />
      </div>
    </ParallaxProvider>
  )
}