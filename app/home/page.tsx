"use client"

import React, { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Mic,
    AudioLines,
  BrainCircuit,
  Scaling,
  FileText,
  DollarSign,
  HeartHandshake,
  BotMessageSquare,
  BadgePercent,
  MessageCircleQuestion,
  Search,
  Cog,
  ShieldCheck,
    Plug,
    PhoneCall,
    Database,
    Workflow,
    BarChart3,
    Sliders,
    FileAudio,
    Image as ImageIcon,
    ScrollText,
    ClipboardList,
    Gauge,
    ChevronDown,
  Linkedin,
  Twitter,
  Mail,
  MessageSquare,
  CheckCircle,
  TrendingDown,
  TrendingUp,
  Zap,
  Target,
  Landmark,
  HeartPulse,
  Home,
  ShoppingBag,
  Instagram,
  Award,
  Users,
  CalendarClock,
  Briefcase,
  PhoneOff,
  Loader2,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ParallaxProvider, Parallax } from 'react-scroll-parallax';
import Vapi from '@vapi-ai/web'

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
        <div className="mt-16 sm:mt-16 md:mt-20 flex justify-center">
          <a
            id="cta-agentes-agendar-reunion"
            data-section="agentes"
            href="/meeeting/form/1"
            aria-label="Agendar Reunión"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary hover:bg-primary/90 h-10 group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-4 sm:px-8 md:px-10 py-7 sm:py-4 md:py-5 text-base sm:text-lg transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform-gpu w-[300px] min-h-[88px] sm:min-h-[48px] md:min-h-[56px] [&_svg]:!w-6 [&_svg]:!h-6 sm:[&_svg]:!w-7 sm:[&_svg]:!h-7"
          >
            <div className="relative z-10 flex flex-col items-center justify-center space-y-2 sm:space-y-0 sm:flex-row sm:space-x-3 sm:mr-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase h-6 w-6 sm:h-7 sm:w-7 text-white/90"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
              <span className="relative z-10 font-light text-center text-sm sm:text-base leading-tight">Agendar Reunión</span>
            </div>
          </a>
        </div>
        
        {/* Input de teléfono */}
        <Input 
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

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isContactDropdownOpen, setIsContactDropdownOpen] = useState(false)
  const [openSol, setOpenSol] = useState(false)
  const [openRec, setOpenRec] = useState(false)
  const [openEmp, setOpenEmp] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
    setIsContactDropdownOpen(false)
    setOpenSol(false)
    setOpenRec(false)
    setOpenEmp(false)
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'backdrop-blur-lg bg-black/90 border-b border-white/10 shadow-2xl' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 md:py-4 flex justify-between items-center">
        <div className="flex items-center">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="hover:opacity-80 transition-opacity duration-200 touch-manipulation p-1"
            aria-label="Ir al inicio"
          >
            <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-5 sm:h-6 md:h-8" />
          </button>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-4">
          <nav className="flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl shadow-black/20">
            <div className="relative flex items-center" onMouseLeave={() => setOpenSol(false)}>
              <button onClick={() => scrollToSection('soluciones')} className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">Soluciones</button>
              <button
                aria-label="Abrir Soluciones"
                className="px-2 py-2 rounded-xl transition-colors text-gray-300 hover:text-white hover:bg-white/10"
                type="button"
                onMouseEnter={() => { setOpenSol(true); setOpenRec(false); setOpenEmp(false) }}
              >
                <ChevronDown className="h-4 w-4 opacity-70" />
              </button>
              {/* Mega menú: 3 columnas + bloque promo */}
              <div
                onMouseEnter={() => setOpenSol(true)}
                onMouseLeave={() => setOpenSol(false)}
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[min(100vw,1100px)] bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-300 ease-out transform origin-top ${openSol ? 'opacity-100 visible scale-100' : 'opacity-0 invisible -translate-y-1 scale-95'}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                  {/* Columna Soluciones */}
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">SOLUCIONES</div>
                    <div className="space-y-2">
                      <button onClick={() => scrollToSection('agentes')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <Mic className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Agentes de Voz</div>
                          <div className="text-gray-400 text-xs">Llamadas con IA + handoff humano</div>
                        </div>
                      </button>
                      <button onClick={() => scrollToSection('agentes')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <MessageSquare className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Agentes de Texto</div>
                          <div className="text-gray-400 text-xs">Chat omnicanal con memoria</div>
                        </div>
                      </button>
                      <button onClick={() => scrollToSection('soluciones')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <Cog className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Automatizaciones</div>
                          <div className="text-gray-400 text-xs">RPA y orquestación de procesos</div>
                        </div>
                      </button>
                     <button onClick={() => (window.location.href = '/consulting')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <ScrollText className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Consultoría</div>
                          <div className="text-gray-400 text-xs">Estrategia y diseño conversacional</div>
                        </div>
                      </button>
                    </div>
                  </div>
                  {/* Columna Secciones Home */}
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">SECCIONES DEL HOME</div>
                    <div className="grid grid-cols-2 gap-2">
                      <button onClick={() => scrollToSection('metodologia')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><Target className="w-4 h-4 text-[#34D399]" /> Metodología</button>
                      <button onClick={() => scrollToSection('soluciones')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><Zap className="w-4 h-4 text-[#34D399]" /> Soluciones</button>
                      <button onClick={() => scrollToSection('ventajas')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><ShieldCheck className="w-4 h-4 text-[#34D399]" /> Beneficios</button>
                      <button onClick={() => scrollToSection('agentes')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><BotMessageSquare className="w-4 h-4 text-[#34D399]" /> Agentes IA</button>
                      <button onClick={() => scrollToSection('resultados')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><BarChart3 className="w-4 h-4 text-[#34D399]" /> Métricas</button>
                      <button onClick={() => scrollToSection('exito')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><Award className="w-4 h-4 text-[#34D399]" /> Casos de Éxito</button>
                      <button onClick={() => scrollToSection('team')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><Users className="w-4 h-4 text-[#34D399]" /> Team</button>
                      <Link href="/meeeting/form/1" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white">
                        <PhoneCall className="w-4 h-4 text-[#34D399]" /> Contacto
                      </Link>
                    </div>
                  </div>
                  {/* Columna Recursos/Empresa */}
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">RECURSOS & EMPRESA</div>
                    <div className="space-y-2">
                      <button onClick={() => scrollToSection('exito')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <Award className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Casos de Éxito</div>
                          <div className="text-gray-400 text-xs">Resultados por industria</div>
                        </div>
                      </button>
                      <button onClick={() => scrollToSection('resultados')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <BarChart3 className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Métricas de Impacto</div>
                          <div className="text-gray-400 text-xs">KPIs y performance</div>
                        </div>
                      </button>
                      <button onClick={() => scrollToSection('team')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <Users className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                         <div className="text-white text-sm font-medium">Team</div>
                          <div className="text-gray-400 text-xs">Equipo y cultura</div>
                        </div>
                      </button>
                      <Link href="/meeeting/form/1" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <PhoneCall className="w-4 h-4 text-[#34D399] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Contacto</div>
                          <div className="text-gray-400 text-xs">Hablemos de tu proyecto</div>
                        </div>
                      </Link>
                    </div>
                    <div className="mt-4 bg-white/5 border border-white/10 rounded-xl p-3">
                      <div className="text-sm font-semibold text-white mb-1">Demo guiada</div>
                      <div className="text-xs text-gray-400">Recorre la home y sus secciones clave en 2 minutos</div>
                    </div>
                  </div>
                </div>
                <div className="mt-16 sm:mt-16 md:mt-20 flex justify-center">
                  <a
                    id="cta-resultados-consultoria"
                    data-section="resultados"
                    href="/consulting"
                    aria-label="Consultoría"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary hover:bg-primary/90 h-10 group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-4 sm:px-8 md:px-10 py-7 sm:py-4 md:py-5 text-base sm:text-lg transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform-gpu w-[300px] min-h-[88px] sm:min-h-[48px] md:min-h-[56px] [&_svg]:!w-6 [&_svg]:!h-6 sm:[&_svg]:!w-7 sm:[&_svg]:!h-7"
                  >
                    <div className="relative z-10 flex flex-col items-center justify-center space-y-2 sm:space-y-0 sm:flex-row sm:space-x-3 sm:mr-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase h-6 w-6 sm:h-7 sm:w-7 text-white/90"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
                      <span className="relative z-10 font-light text-center text-sm sm:text-base leading-tight">Consultoría</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="relative flex items-center" onMouseLeave={() => setOpenRec(false)}>
              <button onClick={() => scrollToSection('exito')} className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">Recursos</button>
              <button
                aria-label="Abrir Recursos"
                className="px-2 py-2 rounded-xl transition-colors text-gray-300 hover:text-white hover:bg-white/10"
                type="button"
                onMouseEnter={() => { setOpenRec(true); setOpenSol(false); setOpenEmp(false) }}
              >
                <ChevronDown className="h-4 w-4 opacity-70" />
              </button>
              {/* Mega menú Recursos: 3 columnas + promo */}
              <div
                onMouseEnter={() => setOpenRec(true)}
                onMouseLeave={() => setOpenRec(false)}
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[min(100vw,1100px)] bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-300 ease-out transform origin-top ${openRec ? 'opacity-100 visible scale-100' : 'opacity-0 invisible -translate-y-1 scale-95'}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">RECURSOS</div>
                    <div className="space-y-2">
                      <button onClick={() => scrollToSection('exito')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <Award className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Casos de Éxito</div>
                          <div className="text-gray-400 text-xs">Resultados por industria</div>
                        </div>
                      </button>
                      <button onClick={() => scrollToSection('resultados')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <BarChart3 className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Métricas de Impacto</div>
                          <div className="text-gray-400 text-xs">KPIs y performance</div>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">SECCIONES DEL HOME</div>
                    <div className="grid grid-cols-2 gap-2">
                      <button onClick={() => scrollToSection('metodologia')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white"><Target className="w-4 h-4 text-[#34D399]" /> Metodología</button>
                      <button onClick={() => scrollToSection('agentes')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white"><BotMessageSquare className="w-4 h-4 text-[#34D399]" /> Agentes IA</button>
                      <button onClick={() => scrollToSection('ventajas')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white"><ShieldCheck className="w-4 h-4 text-[#34D399]" /> Beneficios</button>
                      <Link href="/meeeting/form/1" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white">
                        <PhoneCall className="w-4 h-4 text-[#34D399]" /> Contacto
                      </Link>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">SOPORTE & EMPRESA</div>
                    <div className="space-y-2">
                      <button onClick={() => scrollToSection('team')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <Users className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                         <div className="text-white text-sm font-medium">Team</div>
                          <div className="text-gray-400 text-xs">Equipo y cultura</div>
                        </div>
                      </button>
                      <Link href="/meeeting/form/1" className="mt-4 w-full text-left bg-white/5 border border-white/10 rounded-xl p-3 hover:bg-white/10 transition-colors">
                          <div className="text-white text-sm font-medium">Contacto</div>
                          <div className="text-gray-400 text-xs">Hablemos de tu proyecto</div>
                      </Link>
                    </div>
                    <button onClick={() => scrollToSection('contacto')} className="mt-4 w-full text-left bg-white/5 border border-white/10 rounded-xl p-3 hover:bg-white/10 transition-colors">
                      <div className="text-sm font-semibold text-white mb-1">Demo guiada</div>
                      <div className="text-xs text-gray-400">Recorre la home y sus secciones clave en 2 minutos</div>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative flex items-center" onMouseLeave={() => setOpenEmp(false)}>
              <button onClick={() => scrollToSection('team')} className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">Empresa</button>
              <button
                aria-label="Abrir Empresa"
                className="px-2 py-2 rounded-xl transition-colors text-gray-300 hover:text-white hover:bg-white/10"
                type="button"
                onMouseEnter={() => { setOpenEmp(true); setOpenSol(false); setOpenRec(false) }}
              >
                <ChevronDown className="h-4 w-4 opacity-70" />
              </button>
              {/* Mega menú Empresa: 3 columnas + promo */}
              <div
                onMouseEnter={() => setOpenEmp(true)}
                onMouseLeave={() => setOpenEmp(false)}
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[min(100vw,1100px)] bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-300 ease-out transform origin-top ${openEmp ? 'opacity-100 visible scale-100' : 'opacity-0 invisible -translate-y-1 scale-95'}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">SOBRE NOSOTROS</div>
                    <div className="space-y-2">
                      <button onClick={() => scrollToSection('team')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <Users className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                         <div className="text-white text-sm font-medium">Team</div>
                          <div className="text-gray-400 text-xs">Equipo multidisciplinario</div>
                        </div>
                      </button>
                      <button onClick={() => scrollToSection('metodologia')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <Target className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Metodología</div>
                          <div className="text-gray-400 text-xs">Cómo trabajamos</div>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">RECURSOS CLAVE</div>
                    <div className="space-y-2">
                      <button onClick={() => scrollToSection('exito')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <Award className="w-4 h-4 text-[#34D399] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Casos de Éxito</div>
                          <div className="text-gray-400 text-xs">Historias reales</div>
                        </div>
                      </button>
                      <button onClick={() => scrollToSection('resultados')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <BarChart3 className="w-4 h-4 text-[#34D399] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Métricas</div>
                          <div className="text-gray-400 text-xs">KPIs e impacto</div>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">CONTACTO</div>
                    <div className="space-y-2">
                      <Link href="/meeeting/form/1" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <PhoneCall className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Habla con nosotros</div>
                          <div className="text-gray-400 text-xs">Agenda una demo</div>
                        </div>
                      </Link>
                    </div>
                    <Link href="/meeeting/form/1" className="mt-4 w-full text-left bg-white/5 border border-white/10 rounded-xl p-3 hover:bg-white/10 transition-colors">
                      <div className="text-sm font-semibold text-white mb-1">Demo guiada</div>
                      <div className="text-xs text-gray-400">Recorre la home y sus secciones clave en 2 minutos</div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <Link href="/meeeting/form/1" className="px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-white bg-[#5E17EB] hover:bg-[#5E17EB]/90">Meeting</Link>
          </nav>
          <div className="flex items-center gap-3 ml-2">
            <Link href="https://www.linkedin.com/company/uplabs-ai/" target="_blank" aria-label="LinkedIn" className="text-white/80 hover:text-white transition-colors">
              <Linkedin className="w-5 h-5" />
            </Link>
            <Link href="https://www.instagram.com" target="_blank" aria-label="Instagram" className="text-white/80 hover:text-white transition-colors">
              <Instagram className="w-5 h-5" />
            </Link>
          </div>

          {/* Language Switch */}

        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-white p-2.5 sm:p-3 hover:bg-white/10 rounded-lg transition-colors touch-manipulation"
          aria-label="Abrir o cerrar menú"
        >
          <div className="w-6 h-6 flex flex-col justify-between">
            <span className={`block h-0.5 w-full bg-white transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2.5' : ''}`}></span>
            <span className={`block h-0.5 w-full bg-white transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block h-0.5 w-full bg-white transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden absolute top-full left-0 right-0 backdrop-blur-lg bg-black/95 border-b border-white/10 transition-all duration-300 ${
        isMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
      }`}>
        <nav className="px-4 sm:px-6 py-4 sm:py-6 space-y-2 sm:space-y-4">
          <div>
            <div className="text-gray-400 text-xs uppercase tracking-wide px-3 mb-1">Soluciones</div>
            <div className="grid grid-cols-1 gap-2">
              <button onClick={() => scrollToSection('agentes')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">Agentes IA</button>
              <button onClick={() => scrollToSection('soluciones')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">Automatizaciones</button>
             <button onClick={() => (window.location.href = '/consulting')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">Consultoría</button>
            </div>
          </div>
          <div className="pt-2 border-t border-white/10">
            <div className="text-gray-400 text-xs uppercase tracking-wide px-3 mb-1">Recursos</div>
            <div className="grid grid-cols-1 gap-2">
              <button onClick={() => scrollToSection('exito')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">Casos de Éxito</button>
              <button onClick={() => scrollToSection('resultados')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">Métricas de Impacto</button>
            </div>
          </div>
          <div className="pt-2 border-t border-white/10">
            <button onClick={() => scrollToSection('team')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">Empresa</button>
            <Link href="/meeeting/form/1" className="mt-2 block w-full text-left text-white transition-colors py-3 text-base sm:text-sm font-medium rounded-lg bg-[#5E17EB] hover:bg-[#5E17EB]/90 px-3">Contacto</Link>
          </div>
        </nav>
      </div>
  </header>
)
}

const HeroAnimation = ({ userLevel = 0, assistantLevel = 0 }: { userLevel?: number; assistantLevel?: number }) => {
     const canvasRef = useRef<HTMLCanvasElement>(null);
     const mouseRef = useRef({ x: 0, y: 0 });
     const isHoveringRef = useRef(false);
     const userLevelRef = useRef(0)
     const assistantLevelRef = useRef(0)
     const frameCountRef = useRef(0)
     const smoothedMixRef = useRef(0)

     useEffect(() => { userLevelRef.current = userLevel }, [userLevel])
     useEffect(() => { assistantLevelRef.current = assistantLevel }, [assistantLevel])
 
     useEffect(() => {
         const canvas = canvasRef.current;
         if (canvas) {
             const scene = new THREE.Scene();
             const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
             const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
             
             renderer.setSize(canvas.clientWidth, canvas.clientHeight);
             renderer.setPixelRatio(window.devicePixelRatio);
             renderer.setClearColor(0x000000, 0);
 
             const cubeRenderTarget = new THREE.WebGLCubeRenderTarget(256, {
                 format: THREE.RGBAFormat,
                 generateMipmaps: true,
                 minFilter: THREE.LinearMipmapLinearFilter,
             });
             const cubeCamera = new THREE.CubeCamera(1, 1000, cubeRenderTarget);
 
             const shellMaterial = new THREE.MeshPhysicalMaterial({
                 color: 0x050505,
                 metalness: 0,
                 roughness: 0.0,
                 transmission: 0.98,
                 ior: 1.7, 
                 reflectivity: 0.9, 
                 envMap: cubeRenderTarget.texture,
                 envMapIntensity: 2.5,
                 transparent: true,
             });
                          // Esfera optimizada: menos segmentos para mejor rendimiento
              const shellGeometry = new THREE.SphereGeometry(12, 32, 32);
             const shell = new THREE.Mesh(shellGeometry, shellMaterial);
             scene.add(shell);
 
             const particlesCount = 2500;
             const positions = new Float32Array(particlesCount * 3);
             for (let i = 0; i < particlesCount; i++) {
                 let theta = Math.acos(THREE.MathUtils.randFloatSpread(2));
                 let phi = THREE.MathUtils.randFloatSpread(360);
                                  // Partículas ajustadas al nuevo tamaño de la esfera
                  positions[i * 3] = 10 * Math.sin(theta) * Math.cos(phi);
                  positions[i * 3 + 1] = 10 * Math.sin(theta) * Math.sin(phi);
                  positions[i * 3 + 2] = 10 * Math.cos(theta);
             }
             const particlesGeometry = new THREE.BufferGeometry();
             particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
 
             // Guardar posiciones originales y velocidades para física ligera
             const originalPositions = new Float32Array(positions.length);
             originalPositions.set(positions);
             const velocities = new Float32Array(positions.length); // inicia en cero
 
             const particleMaterial = new THREE.ShaderMaterial({
                 uniforms: {
                     uTime: { value: 0.0 },
                     uSize: { value: 28.0 * renderer.getPixelRatio() },
                     uNoiseAmp: { value: 0.0 }
                 },
                 vertexShader: `
                     uniform float uTime;
                     uniform float uSize;
                     uniform float uNoiseAmp;
                     
                     vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                     vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                     vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
                     vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
 
                     float snoise(vec3 v) {
                         const vec2 C = vec2(1.0/6.0, 1.0/3.0);
                         const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
                         vec3 i = floor(v + dot(v, C.yyy));
                         vec3 x0 = v - i + dot(i, C.xxx);
                         vec3 g = step(x0.yzx, x0.xyz);
                         vec3 l = 1.0 - g;
                         vec3 i1 = min(g.xyz, l.zxy);
                         vec3 i2 = max(g.xyz, l.zxy);
                         vec3 x1 = x0 - i1 + C.xxx;
                         vec3 x2 = x0 - i2 + C.yyy;
                         vec3 x3 = x0 - D.yyy;
                         i = mod289(i);
                         vec4 p = permute(permute(permute(
                                     i.z + vec4(0.0, i1.z, i2.z, 1.0))
                                 + i.y + vec4(0.0, i1.y, i2.y, 1.0))
                                 + i.x + vec4(0.0, i1.x, i2.x, 1.0));
                         float n_ = 0.142857142857;
                         vec3 ns = n_ * D.wyz - D.xzx;
                         vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
                         vec4 x_ = floor(j * ns.z);
                         vec4 y_ = floor(j - 7.0 * x_);
                         vec4 x = x_ * ns.x + ns.yyyy;
                         vec4 y = y_ * ns.x + ns.yyyy;
                         vec4 h = 1.0 - abs(x) - abs(y);
                         vec4 b0 = vec4(x.xy, y.xy);
                         vec4 b1 = vec4(x.zw, y.zw);
                         vec4 s0 = floor(b0) * 2.0 + 1.0;
                         vec4 s1 = floor(b1) * 2.0 + 1.0;
                         vec4 sh = -step(h, vec4(0.0));
                         vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
                         vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
                         vec3 p0 = vec3(a0.xy, h.x);
                         vec3 p1 = vec3(a0.zw, h.y);
                         vec3 p2 = vec3(a1.xy, h.z);
                         vec3 p3 = vec3(a1.zw, h.w);
                         vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
                         p0 *= norm.x;
                         p1 *= norm.y;
                         p2 *= norm.z;
                         p3 *= norm.w;
                         vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
                         m = m * m;
                         return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
                     }
 
                     void main() {
                         vec4 modelPosition = modelMatrix * vec4(position, 1.0);
                         float time = uTime * 0.15;
                         float noiseFreq = 0.5;
                         float noiseAmp = 1.5 + uNoiseAmp; // audio-driven deformación
                         vec3 noisePos = vec3(
                             snoise(modelPosition.xyz * noiseFreq + time),
                             snoise(modelPosition.yzx * noiseFreq + time),
                             snoise(modelPosition.zxy * noiseFreq + time)
                         );
                         modelPosition.xyz += noisePos * noiseAmp;
                         vec4 viewPosition = viewMatrix * modelPosition;
                         vec4 projectedPosition = projectionMatrix * viewPosition;
                         gl_Position = projectedPosition;
                         gl_PointSize = uSize * (1.0 / -viewPosition.z);
                     }
                 `,
                 fragmentShader: `
                     uniform float uTime;
                     void main() {
                         float dist = distance(gl_PointCoord, vec2(0.5));
                         float strength = smoothstep(0.5, 0.0, dist);
                         vec3 color1 = vec3(0.51, 0.93, 1.0); // 82ECFF
                         vec3 color2 = vec3(0.62, 0.0, 1.0); // 9D00FF
                         vec3 mixedColor = mix(color1, color2, sin(uTime + gl_FragCoord.x * 0.01) * 0.5 + 0.5);
                         gl_FragColor = vec4(mixedColor, strength);
                     }
                 `,
                 transparent: true,
                 blending: THREE.AdditiveBlending,
                 depthWrite: false,
             });
 
             const energyCore = new THREE.Points(particlesGeometry, particleMaterial);
             scene.add(energyCore);
 
             const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
             scene.add(ambientLight);
 
             camera.position.z = 25;
 
             const controls = new OrbitControls(camera, renderer.domElement);
             controls.enableDamping = true;
             controls.enableZoom = false;
             controls.enablePan = false;
             controls.minDistance = 20;
             controls.maxDistance = 40;
             controls.minPolarAngle = Math.PI / 3;
             controls.maxPolarAngle = 2 * Math.PI / 3;
 
             const clock = new THREE.Clock();
             
             // Event listeners para hover y seguimiento del mouse
             const handleMouseMove = (event: MouseEvent) => {
                 const rect = canvas.getBoundingClientRect();
                 mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
                 mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
             };
 
             const handleMouseEnter = () => {
                 isHoveringRef.current = true;
             };
 
             const handleMouseLeave = () => {
                 isHoveringRef.current = false;
             };
 
             canvas.addEventListener('mousemove', handleMouseMove);
             canvas.addEventListener('mouseenter', handleMouseEnter);
             canvas.addEventListener('mouseleave', handleMouseLeave);
 
             const animate = () => {
                 requestAnimationFrame(animate);
                 const elapsedTime = clock.getElapsedTime();
                 particleMaterial.uniforms.uTime.value = elapsedTime;
                 frameCountRef.current += 1;
                 
                 // Animación de seguimiento del mouse cuando hay hover
                 if (isHoveringRef.current) {
                     const targetX = mouseRef.current.x * 5; // Sensibilidad del movimiento
                     const targetY = mouseRef.current.y * 3;
                     
                     // Suavizar el movimiento de la esfera
                     shell.position.x += (targetX - shell.position.x) * 0.05;
                     shell.position.y += (targetY - shell.position.y) * 0.05;
                     energyCore.position.x += (targetX - energyCore.position.x) * 0.05;
                     energyCore.position.y += (targetY - energyCore.position.y) * 0.05;
                 } else {
                     // Volver a la posición original cuando no hay hover
                     shell.position.x += (0 - shell.position.x) * 0.02;
                     shell.position.y += (0 - shell.position.y) * 0.02;
                     energyCore.position.x += (0 - energyCore.position.x) * 0.02;
                     energyCore.position.y += (0 - energyCore.position.y) * 0.02;
                 }

                 // Mezcla de audio (usuario + asistente) previa a física
                 const uLevelAudio = Math.min(Math.max(userLevelRef.current, 0), 1)
                 const aLevelAudio = Math.min(Math.max(assistantLevelRef.current, 0), 1)
                 const audioMixLevel = Math.max(uLevelAudio * 0.8, aLevelAudio * 1.0)

                 // Física ligera: resortes hacia posición original + dispersión por mouse y audio
                 const STIFFNESS = 0.02;  // retorno un poco más firme
                 const DAMPING = 0.92;    // amortiguación ligeramente mayor
                 // Dirección del mouse en espacio mundo (aprox)
                 const mouseDir = new THREE.Vector3(mouseRef.current.x, mouseRef.current.y, 0.5)
                   .unproject(camera)
                   .sub(camera.position)
                   .normalize();
                 const posAttr = particlesGeometry.getAttribute('position') as THREE.BufferAttribute;
                 const arr = posAttr.array as Float32Array;
                 for (let i = 0; i < arr.length; i += 3) {
                   const px = arr[i];
                   const py = arr[i + 1];
                   const pz = arr[i + 2];
                   const ox = originalPositions[i];
                   const oy = originalPositions[i + 1];
                   const oz = originalPositions[i + 2];

                   // Vector hacia original (muelle)
                   velocities[i] += (ox - px) * STIFFNESS;
                   velocities[i + 1] += (oy - py) * STIFFNESS;
                   velocities[i + 2] += (oz - pz) * STIFFNESS;

                   // Empuje radial, reforzado en dirección del mouse (aplica a toda la esfera con base alta)
                   if (isHoveringRef.current) {
                     const len = Math.sqrt(px * px + py * py + pz * pz) || 1.0;
                     const ux = px / len; const uy = py / len; const uz = pz / len;
                     const closeness = Math.max(0, ux * mouseDir.x + uy * mouseDir.y + uz * mouseDir.z); // 0..1
                     const push = 0.05 + 0.22 * closeness; // fuerza de dispersión reducida
                     velocities[i] += ux * push;
                     velocities[i + 1] += uy * push;
                     velocities[i + 2] += uz * push;
                   }

                   // Empuje radial por audio (usuario/IA)
                   if (audioMixLevel > 0.02) {
                     const lenA = Math.sqrt(px * px + py * py + pz * pz) || 1.0;
                     const uxA = px / lenA; const uyA = py / lenA; const uzA = pz / lenA;
                     const pushAudio = audioMixLevel * 0.12; // fuerza de dispersión por audio reducida
                     velocities[i] += uxA * pushAudio;
                     velocities[i + 1] += uyA * pushAudio;
                     velocities[i + 2] += uzA * pushAudio;
                   }

                   // Amortiguación
                   velocities[i] *= DAMPING;
                   velocities[i + 1] *= DAMPING;
                   velocities[i + 2] *= DAMPING;

                   // Integración
                   arr[i] = px + velocities[i];
                   arr[i + 1] = py + velocities[i + 1];
                   arr[i + 2] = pz + velocities[i + 2];
                 }
                 posAttr.needsUpdate = true;

                 // Modulación por niveles de audio (usuario y asistente)
                 const u = Math.min(Math.max(userLevelRef.current, 0), 1)
                 const a = Math.min(Math.max(assistantLevelRef.current, 0), 1)
                 const rawMix = Math.max(u * 0.8, a * 1.0) // prioriza asistente si habla
                 // Suavizado exponencial para evitar picos y reducir costos de repintado
                 smoothedMixRef.current += (rawMix - smoothedMixRef.current) * 0.12
                 const mix = smoothedMixRef.current

                 // Inyectar audio en shader para deformación por ruido
                 particleMaterial.uniforms.uNoiseAmp.value = Math.min(1.5, mix * 1.2)

                 // Aumentar deformación general cuando hay hover
                 const hoverBoost = isHoveringRef.current ? 0.06 : 0.0
                 const scaleFactor = 1 + Math.min(0.12, mix * 0.09 + hoverBoost)
                 shell.scale.setScalar(scaleFactor)

                 // Actualiza el envMap con menos frecuencia para mejor rendimiento
                 if (frameCountRef.current % 20 === 0) {
                   const prevVisible = shell.visible
                   shell.visible = false;
                   cubeCamera.update(renderer, scene);
                   shell.visible = prevVisible;
                 }
                 // Partículas más grandes durante dispersión (hover o audio)
                 const dispersionActive = isHoveringRef.current || audioMixLevel > 0.05
                 const baseSize = dispersionActive ? 32.0 : 30.0
                 const sizeBoost = dispersionActive ? 30.0 : 28.0
                 particleMaterial.uniforms.uSize.value = (baseSize + mix * sizeBoost) * renderer.getPixelRatio()

                 //----------------------------- la esfera se ve con el movimiento fluido
                 shell.visible = false; 
                 cubeCamera.update(renderer, scene);
                 shell.visible = true;
                 //-----------------------------
                 controls.update();
                 renderer.render(scene, camera);
             };
             animate();
 
             const handleResize = () => {
                 const container = canvas.parentElement;
                 if (container) {
                     const width = container.clientWidth;
                     const height = container.clientHeight;
                     camera.aspect = width / height;
                     camera.updateProjectionMatrix();
                     renderer.setSize(width, height);
                 }
             };
 
             window.addEventListener('resize', handleResize);
             handleResize(); // Initial resize
 
             return () => {
                 window.removeEventListener('resize', handleResize);
                 canvas.removeEventListener('mousemove', handleMouseMove);
                 canvas.removeEventListener('mouseenter', handleMouseEnter);
                 canvas.removeEventListener('mouseleave', handleMouseLeave);
             };
         }
     }, []);
 
     return <canvas ref={canvasRef} className="w-full h-full" />;
 };
 
 
 const Hero = () => {
   const vapiRef = useRef<any>(null)
   const [isStarting, setIsStarting] = useState(false)
   const [isCalling, setIsCalling] = useState(false)
   const [micLevel, setMicLevel] = useState(0)
   const [assistantLevel, setAssistantLevel] = useState(0)
   const assistantId = process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID
   const publicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY
   // Web Audio nodes for mic metering
   const audioCtxRef = useRef<AudioContext | null>(null)
   const analyserRef = useRef<AnalyserNode | null>(null)
   const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null)
   const micStreamRef = useRef<MediaStream | null>(null)
   const meterIntervalRef = useRef<number | null>(null)
 
   const requestMicrophone = async () => {
     const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
     micStreamRef.current = stream
     if (!audioCtxRef.current) {
       audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
     }
     const ctx = audioCtxRef.current!
     analyserRef.current = ctx.createAnalyser()
     analyserRef.current.fftSize = 512
     analyserRef.current.smoothingTimeConstant = 0.9
     sourceRef.current = ctx.createMediaStreamSource(stream)
     sourceRef.current.connect(analyserRef.current)
     // Start metering loop a 30 FPS aprox para reducir carga
     const data = new Uint8Array(analyserRef.current.frequencyBinCount)
     if (meterIntervalRef.current) window.clearInterval(meterIntervalRef.current)
     meterIntervalRef.current = window.setInterval(() => {
       if (!analyserRef.current) return
       analyserRef.current.getByteTimeDomainData(data)
       let sum = 0
       for (let i = 0; i < data.length; i++) {
         const v = (data[i] - 128) / 128
         sum += v * v
       }
       const rms = Math.sqrt(sum / data.length)
       const level = Math.min(1, rms * 2.2)
       setMicLevel(level)
     }, 33)
   }
 
   const stopMeter = () => {
     if (meterIntervalRef.current) window.clearInterval(meterIntervalRef.current)
     meterIntervalRef.current = null
     setMicLevel(0)
     if (sourceRef.current) {
       try { sourceRef.current.disconnect() } catch {}
       sourceRef.current = null
     }
     analyserRef.current = null
     if (audioCtxRef.current) {
       try { audioCtxRef.current.close() } catch {}
       audioCtxRef.current = null
     }
     if (micStreamRef.current) {
       micStreamRef.current.getTracks().forEach(t => t.stop())
       micStreamRef.current = null
     }
   }
 
   const handleVoiceClick = async () => {
     if (!publicKey || !assistantId) {
       console.error('Faltan variables de entorno NEXT_PUBLIC_VAPI_PUBLIC_KEY o NEXT_PUBLIC_VAPI_ASSISTANT_ID')
       return
     }
 
     // Si ya estamos en llamada, el clic finaliza
     if (isCalling && vapiRef.current) {
       try {
         vapiRef.current.stop()
       } catch (e) {
         console.error('No se pudo finalizar la llamada', e)
       }
       stopMeter()
       return
     }
 
     // Iniciar llamada
     try {
       setIsStarting(true)
       await requestMicrophone()
       if (!vapiRef.current) {
         const instance = new Vapi(publicKey)
         instance.on('error', (e: any) => console.error('Vapi error', e))
         instance.on('call-start', () => {
           setIsCalling(true)
           setIsStarting(false)
         })
         instance.on('call-end', () => {
           setIsCalling(false)
           setIsStarting(false)
           stopMeter()
           setAssistantLevel(0)
         })
         // Nivel de volumen del asistente (0..1)
         instance.on('volume-level', (volume: number) => {
           const clamped = Math.max(0, Math.min(1, volume))
           setAssistantLevel(clamped)
         })
         // Transcripciones y mensajes
         instance.on('message', (message: any) => {
           if (!message) return
           if (message.type === 'transcript') {
             const who: 'IA' | 'Usuario' = message.role === 'assistant' ? 'IA' : 'Usuario'
             // Ej: message.transcript contiene el texto reconocido
             console.log(`[${who}]`, message.transcript)
           } else if (message.type === 'function-call') {
             console.log('[Función llamada]', message.functionCall?.name, message.functionCall?.parameters)
           } else if (message.type === 'status-update') {
             // estados de llamada del servidor si llegan por client messages
             // console.log('[Estado]', message.call?.status)
           }
         })
         vapiRef.current = instance
       }
       await vapiRef.current.start(assistantId)
     } catch (e) {
       console.error('No se pudo iniciar la llamada de Vapi', e)
       setIsStarting(false)
     }
   }
 
   return (
     <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden bg-black pt-16 sm:pt-20">
       {/* Mobile-optimized background */}
       <div 
         className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] sm:w-[150%] h-[120%] sm:h-[150%] opacity-45"
         style={{
           background: "radial-gradient(circle at center, #7c3aed 5%, transparent 40%)",
           animation: "breathe 6s ease-in-out infinite"
         }}
       />
       <style jsx>{`
         @keyframes breathe {
           0%, 100% {
             transform: translate(-50%, -50%) scale(0.6);
           }
           50% {
             transform: translate(-50%, -50%) scale(1.8);
           }
         }
       `}</style>
       <div className="absolute inset-0 bg-black/50" />
       
       {/* Mobile-optimized content */}
       <div className="relative z-10 px-4 sm:px-6 py-8 sm:py-16 md:py-20 space-y-4 sm:space-y-6 md:space-y-8">
         {/* Mobile-optimized title */}
         <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white tracking-tight leading-tight max-w-4xl mx-auto px-2">
           Inteligencia Artificial para
           <br className="block sm:hidden" />
           <br className="hidden sm:block" />
           <span className="block mt-1 sm:mt-2 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
             Reducir Costos
           </span>
         </h1>
         
         {/* Mobile-optimized description */}
         <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-2 sm:px-4">
           Incrementa productividad y transforma tu negocio
         </p>
         
         {/* Mobile-optimized animation container */}
         <div className="flex justify-center pt-4 sm:pt-8 md:pt-12 lg:pt-16 h-[220px] sm:h-[250px] md:h-[350px] lg:h-[450px] xl:h-[550px]">
           <HeroAnimation userLevel={micLevel} assistantLevel={assistantLevel} />
         </div>
         
         {/* Mobile-optimized buttons */}
         <div className="flex flex-col items-center gap-4 pt-8 sm:pt-8 md:pt-12 lg:pt-16 px-4">
           <Button 
             onClick={handleVoiceClick}
             id="cta-hero-agente-ia" data-section="hero" className="group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-4 sm:px-8 md:px-10 py-7 sm:py-4 md:py-5 text-base sm:text-lg transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform-gpu w-[300px] min-h-[88px] sm:min-h-[48px] md:min-h-[56px] [&_svg]:!w-6 [&_svg]:!h-6 sm:[&_svg]:!w-7 sm:[&_svg]:!h-7 overflow-hidden ring-1 ring-white/10"
             aria-label={isCalling ? "Finalizar llamada con agente IA" : isStarting ? "Conectando con la IA" : "Habla con nuestro agente de voz"}
             disabled={isStarting}
           >
            <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-0 h-[140%] w-10 -translate-y-1/2 -translate-x-full rotate-12 bg-white/15 blur-sm opacity-0 group-hover:opacity-100 group-hover:translate-x-[750%] transition-all duration-700 ease-out rounded-[inherit]" />
             <div className="relative z-10 flex flex-col items-center justify-center space-y-2 sm:space-y-0 sm:flex-row sm:space-x-3 sm:mr-0">
               {isStarting ? (
                 <Loader2 className="h-6 w-6 sm:h-7 sm:w-7 text-white/90 animate-spin" />
               ) : isCalling ? (
                 <PhoneOff className="h-6 w-6 sm:h-7 sm:w-7 text-white/90" />
               ) : (
                 <Mic className="h-6 w-6 sm:h-7 sm:w-7 text-white/90" />
               )}
               <span className="relative z-10 font-light text-center text-sm sm:text-base leading-tight">
                 {isStarting ? 'Conectando con la IA…' : isCalling ? 'Finalizar llamada' : 'Hablar con Nuestro Agente IA'}
               </span>
             </div>
           </Button>
           <div className="flex justify-center">
             <Button 
               asChild
               className="group relative text-white rounded-2xl px-4 sm:px-8 md:px-10 py-7 sm:py-4 md:py-5 text-base sm:text-lg transition-all duration-300 border border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-sm w-[300px] min-h-[88px] sm:min-h-[48px] md:min-h-[56px] hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 transform-gpu [&_svg]:!w-6 [&_svg]:!h-6 sm:[&_svg]:!w-7 sm:[&_svg]:!h-7"
               aria-label="Agendar Reunion"
             >
              <Link id="cta-hero-agendar-reunion" data-section="hero" href="/meeeting/form/1">
                 <div className="relative z-10 flex flex-col items-center justify-center space-y-2 sm:space-y-0 sm:flex-row sm:space-x-3 sm:mr-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-presentation h-6 w-6 sm:h-7 sm:w-7 text-white/90"><rect x="3" y="3" width="18" height="12" rx="2"></rect><path d="M12 15v6"></path><path d="M7 21h10"></path><path d="M7 9l3 3 3-4 3 2"></path></svg>
                   <span className="relative z-10 font-light text-center text-sm sm:text-base leading-tight">Agendar Reunion</span>
                 </div>
               </Link>
             </Button>
           </div>
         </div>
       </div>
     </section>
   )
 }


  const Methodology = () => (
          <section id="metodologia" className="relative bg-gradient-to-br from-[#897FD2]/10 via-[#897FD2]/8 to-[#897FD2]/12 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden" style={{ scrollMarginTop: '100px' }}>
      {/* Parallax Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <Parallax translateY={[-80, 80]} speed={0} className="absolute top-16 left-8">
          <div className="w-64 h-64 bg-[#AA89FA]/60 rounded-full blur-3xl animate-pulse"></div>
        </Parallax>
        <Parallax translateY={[60, -60]} speed={0} className="absolute bottom-16 right-8">
          <div className="w-56 h-56 bg-[#FF89ED]/60 rounded-full blur-2xl animate-pulse"></div>
        </Parallax>
      </div>
    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
      <Parallax translateY={[-10, 10]}>
                       <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">Metodología</h2>
        <p className="text-base sm:text-lg lg:text-xl text-gray-400 mb-12 sm:mb-16 max-w-3xl mx-auto leading-relaxed">Integramos IA a tu empresa en 3 pasos</p>
      </Parallax>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
         <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 overflow-hidden transform-gpu">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(124, 58, 237, 0.15), transparent 100%)"}}></div>
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
          <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-purple-500/10 to-purple-500/5 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
          <div className="relative z-10">
            <div className="mb-4 inline-block transition-all duration-300 group-hover:scale-110">
              <span className="text-indigo-400 text-5xl sm:text-6xl md:text-7xl font-bold block text-center">1</span>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-3 sm:mb-4 transition-colors duration-300 group-hover:text-purple-100">Diagnóstico</h3>
              <p className="text-sm sm:text-base lg:text-lg text-gray-400 transition-colors duration-300 group-hover:text-gray-300 leading-relaxed">Entendemos tus procesos e identificamos oportunidades de integración IA con un alto ROI</p>
          </div>
        </div>
                 <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 overflow-hidden transform-gpu">
           <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(124, 58, 237, 0.15), transparent 100%)"}}></div>
           <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
           <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-purple-500/10 to-purple-500/5 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
          <div className="relative z-10">
            <div className="mb-4 inline-block transition-all duration-300 group-hover:scale-110">
              <span className="text-indigo-400 text-5xl sm:text-6xl md:text-7xl font-bold block text-center">2</span>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-3 sm:mb-4 transition-colors duration-300 group-hover:text-purple-100">Adaptación</h3>
               <p className="text-sm sm:text-base lg:text-lg text-gray-400 transition-colors duration-300 group-hover:text-gray-300 leading-relaxed">Ajustamos nuestras soluciones a tus procesos y sistemas</p>
          </div>
        </div>
         <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 overflow-hidden transform-gpu">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(124, 58, 237, 0.15), transparent 100%)"}}></div>
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
          <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-purple-500/10 to-purple-500/5 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
          <div className="relative z-10">
            <div className="mb-4 inline-block transition-all duration-300 group-hover:scale-110">
              <span className="text-indigo-400 text-5xl sm:text-6xl md:text-7xl font-bold block text-center">3</span>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-3 sm:mb-4 transition-colors duration-300 group-hover:text-purple-100">Implementación</h3>
              <p className="text-sm sm:text-base lg:text-lg text-gray-400 transition-colors duration-300 group-hover:text-gray-300 leading-relaxed">Guiamos a tu equipo en la adopción del sistema hasta la fase de soporte posintegración</p>
          </div>
        </div>

        
      </div>
      <div className="mt-16 sm:mt-16 md:mt-20 flex justify-center">
        <a
          id="cta-metodologia-agendar-reunion"
          data-section="metodologia"
          href="/meeeting/form/1"
          aria-label="Agendar Reunión"
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary hover:bg-primary/90 h-10 group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-4 sm:px-8 md:px-10 py-7 sm:py-4 md:py-5 text-base sm:text-lg transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform-gpu w-[300px] min-h-[88px] sm:min-h-[48px] md:min-h-[56px] [&_svg]:!w-6 [&_svg]:!h-6 sm:[&_svg]:!w-7 sm:[&_svg]:!h-7"
        >
          <div className="relative z-10 flex flex-col items-center justify-center space-y-2 sm:space-y-0 sm:flex-row sm:space-x-3 sm:mr-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase h-6 w-6 sm:h-7 sm:w-7 text-white/90"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
            <span className="relative z-10 font-light text-center text-sm sm:text-base leading-tight">Agendar Reunión</span>
          </div>
        </a>
      </div>
    </div>
  </section>
)

const Solutions = () => {
    const solutions = [
        { title: "Generación de Leads", description: "Agentes IA diseñados con psicología de ventas para calificar, clasificar y gestionar leads entrantes. Registro automático del prospecto en cada fase, visible en tu sistema de gestión de clientes.", icon: <DollarSign className="h-6 w-6 text-indigo-400"/>, featured: true },
        { title: "Atención al Cliente", description: "Agentes IA entrenados con la información de tu negocio para resolver consultas frecuentes, registrar interesados y ejecutar estrategias de remarketing", icon: <HeartHandshake className="h-6 w-6 text-indigo-400"/> },
        { title: "Cobranzas", description: "Optimización de procesos de pago y cobro a través de medios conversacionales de texto, integrado a plataformas de pago y garantizando una óptima experiencia de usuario por un canal único.", icon: <BadgePercent className="h-6 w-6 text-indigo-400"/> },
        { title: "Encuestas", description: "Agentes IA de voz y texto para encuestamiento masivo con importación de data en tiempo real, detección de emociones y alertas procesables para intervención humana", icon: <MessageCircleQuestion className="h-6 w-6 text-indigo-400"/> },
        { title: "Automatización de Procesos", description: "Relevamos tus procesos clave, identificamos oportunidades de optimización y construimos innovación sobre tu operatividad actual.", icon: <BotMessageSquare className="h-6 w-6 text-indigo-400"/> },
    ]
                    return (
          <section id="soluciones" className="relative bg-gradient-to-br from-[#AA89FA]/10 via-[#AA89FA]/8 to-[#AA89FA]/12 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden" style={{ scrollMarginTop: '100px' }}>
            {/* Parallax Background Elements */}
            <div className="absolute inset-0 opacity-10">
              <Parallax translateY={[-100, 100]} speed={0} className="absolute top-32 right-20">
                <div className="w-40 h-40 bg-[#89FAB7]/60 rounded-full blur-3xl animate-pulse"></div>
              </Parallax>
              <Parallax translateY={[80, -80]} speed={0} className="absolute bottom-32 left-20">
                <div className="w-28 h-28 bg-[#A370FF]/60 rounded-full blur-2xl animate-pulse"></div>
              </Parallax>
            </div>
             <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
                 <Parallax translateY={[-8, 8]}>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">Soluciones</h2>
                                        <p className="text-base sm:text-lg lg:text-xl text-gray-400 mb-12 sm:mb-16 max-w-4xl mx-auto leading-relaxed">Agentes y automatizaciones construidos con IA para escalar la eficiencia operativa</p>
                 </Parallax>
                 
                 {/* Grid unificado - 12 columnas con tamaños por popularidad */}
                 <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
                     {/* Generación de Leads - grande (col-span-8) */}
                    <div className="md:col-span-8 group relative bg-gradient-to-br from-[#897FD2]/20 to-[#AA89FA]/10 border border-[#897FD2]/30 rounded-xl p-4 sm:p-6 md:p-8 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-[#897FD2]/30 hover:border-[#897FD2]/50 hover:shadow-2xl hover:shadow-[#897FD2]/30 hover:scale-105 text-left overflow-hidden transform-gpu">
                         <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(137, 127, 210, 0.25), transparent 100%)"}}></div>
                         <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-[#897FD2]/20 to-[#897FD2]/10 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-[#AA89FA]/20 to-[#AA89FA]/10 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="relative z-10">
                             <div className="mb-4 md:mb-6 inline-block bg-white/20 p-3 md:p-4 rounded-lg transition-all duration-300 group-hover:bg-white/30 group-hover:scale-110">
                                 {React.cloneElement(solutions[0].icon, { className: "h-6 w-6 md:h-8 md:w-8 text-white transition-colors duration-300 group-hover:text-[#AA89FA]" })}
                             </div>
                             <h3 className="text-xl md:text-2xl font-semibold text-white mb-3 md:mb-4 transition-colors duration-300 group-hover:text-[#AA89FA]">{solutions[0].title}</h3>
                             <p className="text-sm md:text-base lg:text-lg text-gray-300 transition-colors duration-300 group-hover:text-gray-200 leading-relaxed">{solutions[0].description}</p>
                         </div>
                    </div>
 
                     {/* Atención al Cliente - mediana (col-span-4) */}
                    <div className="md:col-span-4 group relative bg-gradient-to-br from-[#FF89ED]/20 to-[#FF89ED]/10 border border-[#FF89ED]/30 rounded-xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-[#FF89ED]/30 hover:border-[#FF89ED]/50 hover:shadow-2xl hover:shadow-[#FF89ED]/30 hover:scale-105 text-left overflow-hidden transform-gpu">
                         <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(255, 137, 237, 0.25), transparent 100%)"}}></div>
                         <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-[#FF89ED]/20 to-[#FF89ED]/10 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-[#FF89ED]/20 to-[#FF89ED]/10 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="relative z-10">
                             <div className="mb-4 inline-block bg-white/10 p-3 rounded-lg transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                                 {React.cloneElement(solutions[1].icon, { className: "h-6 w-6 text-[#FF89ED] transition-colors duration-300 group-hover:text-[#FF89ED]" })}
                             </div>
                             <h3 className="text-lg md:text-xl font-semibold text-white mb-3 transition-colors duration-300 group-hover:text-[#FF89ED]">{solutions[1].title}</h3>
                             <p className="text-sm md:text-base text-gray-400 transition-colors duration-300 group-hover:text-gray-300">{solutions[1].description}</p>
                         </div>
                    </div>
 
                     {/* Automatización de Procesos - mediana (col-span-6) */}
                    <div className="md:col-span-6 group relative bg-gradient-to-br from-[#6AB7FF]/20 to-[#6AB7FF]/10 border border-[#6AB7FF]/30 rounded-xl p-4 sm:p-6 md:p-8 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-[#6AB7FF]/30 hover:border-[#6AB7FF]/50 hover:shadow-2xl hover:shadow-[#6AB7FF]/30 hover:scale-105 text-left overflow-hidden transform-gpu">
                         <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(106, 183, 255, 0.25), transparent 100%)"}}></div>
                         <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-[#6AB7FF]/20 to-[#6AB7FF]/10 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-[#6AB7FF]/20 to-[#6AB7FF]/10 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="relative z-10">
                             <div className="mb-4 md:mb-6 inline-block bg-white/20 p-3 md:p-4 rounded-lg transition-all duration-300 group-hover:bg-white/30 group-hover:scale-110">
                                 {React.cloneElement(solutions[4].icon, { className: "h-6 w-6 md:h-8 md:w-8 text-white transition-colors duration-300 group-hover:text-[#6AB7FF]" })}
                             </div>
                             <h3 className="text-xl md:text-2xl font-semibold text-white mb-3 md:mb-4 transition-colors duration-300 group-hover:text-[#6AB7FF]">{solutions[4].title}</h3>
                             <p className="text-sm md:text-base lg:text-lg text-gray-300 transition-colors duration-300 group-hover:text-gray-200 leading-relaxed">{solutions[4].description}</p>
                         </div>
                    </div>
 
                     {/* Cobranzas - pequeña (col-span-3) */}
                    <div className="md:col-span-3 group relative bg-gradient-to-br from-[#89FAB7]/20 to-[#89FAB7]/10 border border-[#89FAB7]/30 rounded-xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-[#89FAB7]/30 hover:border-[#89FAB7]/50 hover:shadow-2xl hover:shadow-[#89FAB7]/30 hover:scale-105 text-left overflow-hidden transform-gpu">
                         <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(137, 250, 183, 0.25), transparent 100%)"}}></div>
                         <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-[#89FAB7]/20 to-[#89FAB7]/10 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-[#89FAB7]/20 to-[#89FAB7]/10 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="relative z-10">
                             <div className="mb-4 inline-block bg-white/10 p-3 rounded-lg transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                                 {React.cloneElement(solutions[2].icon, { className: "h-6 w-6 text-[#89FAB7] transition-colors duration-300 group-hover:text-[#89FAB7]" })}
                             </div>
                             <h3 className="text-base md:text-lg font-semibold text-white mb-3 transition-colors duration-300 group-hover:text-[#89FAB7]">{solutions[2].title}</h3>
                             <p className="text-xs md:text-sm text-gray-400 transition-colors duration-300 group-hover:text-gray-300">{solutions[2].description}</p>
                         </div>
                    </div>
 
                     {/* Encuestas - pequeña (col-span-3) */}
                    <div className="md:col-span-3 group relative bg-gradient-to-br from-[#A370FF]/20 to-[#A370FF]/10 border border-[#A370FF]/30 rounded-xl p-4 sm:p-6 md:p-8 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-[#A370FF]/30 hover:border-[#A370FF]/50 hover:shadow-2xl hover:shadow-[#A370FF]/30 hover:scale-105 text-left overflow-hidden transform-gpu">
                         <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(163, 112, 255, 0.25), transparent 100%)"}}></div>
                         <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-[#A370FF]/20 to-[#A370FF]/10 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-[#A370FF]/20 to-[#A370FF]/10 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="relative z-10">
                             <div className="mb-4 inline-block bg-white/10 p-3 rounded-lg transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                                 {React.cloneElement(solutions[3].icon, { className: "h-6 w-6 text-[#A370FF] transition-colors duration-300 group-hover:text-[#A370FF]" })}
                             </div>
                             <h3 className="text-lg md:text-xl font-semibold text-white mb-3 transition-colors duration-300 group-hover:text-[#A370FF]">{solutions[3].title}</h3>
                             <p className="text-sm md:text-base text-gray-400 transition-colors duration-300 group-hover:text-gray-300">{solutions[3].description}</p>
                         </div>
                    </div>
                 </div>

                 {/* Botón independiente: Consultoría */}
                 <div className="mt-16 sm:mt-16 md:mt-20 flex justify-center">
                   <a
                     id="cta-soluciones-consultoria"
                     data-section="soluciones"
                     href="/consulting"
                     aria-label="Consultoría"
                     className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary hover:bg-primary/90 h-10 group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-4 sm:px-8 md:px-10 py-7 sm:py-4 md:py-5 text-base sm:text-lg transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform-gpu w-[300px] min-h-[88px] sm:min-h-[48px] md:min-h-[56px] [&_svg]:!w-6 [&_svg]:!h-6 sm:[&_svg]:!w-7 sm:[&_svg]:!h-7"
                   >
                     <div className="relative z-10 flex flex-col items-center justify-center space-y-2 sm:space-y-0 sm:flex-row sm:space-x-3 sm:mr-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase h-6 w-6 sm:h-7 sm:w-7 text-white/90"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
                      <span className="relative z-10 font-light text-center text-sm sm:text-base leading-tight">Consultoría</span>
                     </div>
                   </a>
                 </div>
            </div>
        </section>
    )
}


  const CompetitiveAdvantage = () => {
    const benefits = [
      {
        key: "servicio",
        small: "Servicio",
        big: "24/7",
        icon: (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white w-6 h-6 sm:w-8 sm:h-8">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12,6 12,12 16,14"></polyline>
              </svg>
        )
      },
      {
        key: "integracion",
        small: "Integración",
        big: "TOTAL",
        icon: (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white w-6 h-6 sm:w-8 sm:h-8">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
              </svg>
        )
      },
      {
        key: "dashboards",
        small: "Dashboards con data",
        big: "ESTRATÉGICA",
        icon: (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white w-6 h-6 sm:w-8 sm:h-8">
                <path d="M3 3v18h18"></path>
                <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"></path>
              </svg>
        )
      },
      {
        key: "escalabilidad",
        small: "Escalabilidad",
        big: "ILIMITADA",
        icon: (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white w-6 h-6 sm:w-8 sm:h-8">
                <path d="M12 2v20M2 12h20"></path>
              </svg>
        )
      },
      {
        key: "trato",
        small: "Trato",
        big: "PERSONALIZADO",
        icon: <HeartHandshake className="text-white w-6 h-6 sm:w-8 sm:h-8" />
      },
      {
        key: "cumplimiento",
        small: "Cumplimiento",
        big: "CERTIFICADO",
        icon: <ShieldCheck className="text-white w-6 h-6 sm:w-8 sm:h-8" />
      }
    ] as const

    const normalize = (s: string) => s.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, "")
    const sortedByLengthDesc = [...benefits]
      .map(b => ({ ...b, score: normalize(b.big).length }))
      .sort((a, b) => b.score - a.score)

    // Desired visual positions in a 3x2 grid: centers (2,5) longest; near-centers (3,4); sides (1,6)
    const targetPositions = [2, 5, 3, 4, 1, 6]
    const positioned = sortedByLengthDesc.map((b, i) => ({ ...b, position: targetPositions[i] || (i + 1) }))
    const finalOrder = positioned.sort((a, b) => a.position - b.position)

    // Manual swap requested: swap "escalabilidad" with "servicio"
    const idxEsc = finalOrder.findIndex(i => i.key === "escalabilidad")
    const idxServ = finalOrder.findIndex(i => i.key === "servicio")
    if (idxEsc !== -1 && idxServ !== -1) {
      const temp = finalOrder[idxEsc]
      finalOrder[idxEsc] = finalOrder[idxServ]
      finalOrder[idxServ] = temp
    }

    // Manual swap requested: swap "cumplimiento" with "servicio"
    const idxCum = finalOrder.findIndex(i => i.key === "cumplimiento")
    const idxServAfter = finalOrder.findIndex(i => i.key === "servicio")
    if (idxCum !== -1 && idxServAfter !== -1) {
      const temp2 = finalOrder[idxCum]
      finalOrder[idxCum] = finalOrder[idxServAfter]
      finalOrder[idxServAfter] = temp2
    }

    return (
      <section id="ventajas" className="relative bg-gradient-to-br from-[#FF89ED]/10 via-[#FF89ED]/8 to-[#FF89ED]/12 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-24 text-white overflow-hidden" style={{ scrollMarginTop: '100px' }}>
        {/* Parallax Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <Parallax translateY={[-90, 90]} speed={0} className="absolute top-16 left-8">
            <div className="w-64 h-64 bg-[#89FAB7]/60 rounded-full blur-3xl animate-pulse"></div>
          </Parallax>
          <Parallax translateY={[70, -70]} speed={0} className="absolute bottom-16 right-8">
            <div className="w-56 h-56 bg-[#6AB7FF]/60 rounded-full blur-2xl animate-pulse"></div>
          </Parallax>
            </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
         <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 sm:mb-6 leading-tight">Beneficos Clave</h2>
         <p className="text-base sm:text-lg lg:text-xl text-gray-400 mb-12 sm:mb-16 max-w-3xl mx-auto leading-relaxed">Diferenciadores reales y medibles</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 sm:gap-x-8 sm:gap-y-14 md:gap-x-10 md:gap-y-16 text-center">
            {finalOrder.map(item => (
              <div key={item.key} className="group cursor-pointer">
            <div className="mb-2 sm:mb-3 flex justify-center">
                  {item.icon}
            </div>
                <p className="font-bold text-base sm:text-lg md:text-xl transition-all duration-300 group-hover:scale-110">{item.small}</p>
                <p className="font-thin text-2xl sm:text-3xl md:text-4xl tracking-wider transition-all duration-300 group-hover:scale-110">{item.big}</p>
          </div>
            ))}
        </div>
          <div className="mt-16 sm:mt-16 md:mt-20 flex justify-center">
            <a
              id="cta-ventajas-consultoria"
              data-section="ventajas"
              href="/consulting"
              aria-label="Consultoría"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary hover:bg-primary/90 h-10 group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-4 sm:px-8 md:px-10 py-7 sm:py-4 md:py-5 text-base sm:text-lg transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform-gpu w-[300px] min-h-[88px] sm:min-h-[48px] md:min-h-[56px] [&_svg]:!w-6 [&_svg]:!h-6 sm:[&_svg]:!w-7 sm:[&_svg]:!h-7"
            >
              <div className="relative z-10 flex flex-col items-center justify-center space-y-2 sm:space-y-0 sm:flex-row sm:space-x-3 sm:mr-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase h-6 w-6 sm:h-7 sm:w-7 text-white/90"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
                <span className="relative z-10 font-light text-center text-sm sm:text-base leading-tight">Consultoría</span>
              </div>
            </a>
        </div>
        </div>
    </section>
)
  }

const AgentTypes = () => {
  const tabs = ["Agentes de Voz", "Agentes de Texto"] as const
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Agentes de Voz")
  
  const agentData: Record<typeof tabs[number], {
    icon: JSX.Element;
    title: string;
    mainText: string;
    subText: string;
    metrics: string[];
    features: string[];
  }> = {
    "Agentes de Voz": {
      icon: (
        <div className="relative">
            <Mic className="text-5xl text-[#7423FF]" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#82ECFF] rounded-full animate-pulse"></div>
        </div>
      ),
      title: "AGENTES DE VOZ",
      mainText: "Llamadas automáticas con IA conversacional",
      subText: "Atención 24/7, verificación de identidad y handoff a humano",
      metrics: ["99.9% precisión", "Respuesta <2s", "Voice ID"],
      features: [
        "Clonación de Voz: Replicación de alta fidelidad de cualquier voz para interacciones personalizadas.",
        "Integración API: Conexión nativa con CRMs, ERPs y middlewares para un flujo de datos unificado.",
        "Guiones Adaptativos: Scripts dinámicos que se ajustan en tiempo real según el curso de la conversación.",
        "Integración con Central Telefónica: Conexión directa con tu PBX para operar dentro de tu ecosistema telefónico.",
        "Acceso a Datos en Tiempo Real: Consulta de bases de datos en vivo para informar y guiar cada interacción.",
        "Flujo Conversacional Personalizado: Diseño de lógicas y rutas de conversación a medida para cumplir objetivos específicos.",
        "Análisis de Sentimiento: Medición en tiempo real de la emoción del interlocutor para modular la respuesta.",
        "Resúmenes y Grabaciones: Generación automática de resúmenes y grabación completa de llamadas.",
        "Dashboards Analíticos: Visualización de métricas de rendimiento, KPIs y análisis de interacciones.",
        "Personalización Avanzada: Configuración detallada de acento, tono, velocidad y lógica de respuesta del IA."
      ]
    },
    "Agentes de Texto": {
      icon: (
        <div className="relative">
          <MessageSquare className="text-5xl text-[#34D399]" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#22c55e] rounded-full animate-pulse"></div>
        </div>
      ),
      title: "AGENTES DE TEXTO",
      mainText: "Chat omnicanal con IA conversacional",
      subText: "Soporte multilenguaje y handoff a humano",
      metrics: ["Memoria conversacional", "Multilenguaje", "Multimedia"],
      features: [
        "Guiones Adaptativos: Scripts de texto dinámicos que evolucionan según la interacción del usuario.",
        "Soporte Multimedia: Envío, recepción y análisis de documentos, imágenes y video.",
        "Lectura de Audio: Transcripción automática de mensajes de voz a texto para su procesamiento.",
        "Interpretación de Imágenes: Análisis de imágenes (Computer Vision) para entender y reaccionar al contexto visual.",
        "Respuestas Hiperrealistas: Texto que emula patrones de habla humana, incluyendo pausas y correcciones.",
        "Integraciones Nativas: Conexión directa con plataformas clave como WhatsApp, Instagram, SMS y más.",
        "Acceso a Datos en Tiempo Real: Personalización de respuestas mediante la consulta de datos externos en vivo.",
        "Flujo Conversacional Personalizado: Creación de árboles de decisión y flujos de chat para automatizar procesos.",
        "Análisis de Sentimiento: Detección de intención, tono y emociones complejas (ej. ironía) en texto.",
        "Resúmenes y Registros: Generación de resúmenes y logs completos de cada conversación.",
        "Dashboards de Engagement: Paneles para monitorizar la interacción del usuario, tasas de conversión y métricas de rendimiento.",
        "Personalización Avanzada: Ajuste de la personalidad, estilo de escritura y lógica del agente IA."
      ]
    }
  }

  // Removed tabDescriptions as per request to hide descriptive blurbs under tabs

  return (
    <section id="agentes" className="relative bg-gradient-to-br from-[#0A0A0A]/90 via-[#0A0A0A]/95 to-[#0A0A0A]/90 py-16 sm:py-20 lg:py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <Parallax translateY={[-50, 50]} speed={0} className="absolute top-20 right-32">
          <div className="w-32 h-32 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        </Parallax>
        <Parallax translateY={[50, -50]} speed={0} className="absolute bottom-20 left-32">
          <div className="w-28 h-28 bg-green-500/20 rounded-full blur-2xl animate-pulse"></div>
        </Parallax>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-12 sm:mb-16 leading-tight">
          Agentes IA
        </h2>
        
        {/* Tabs */}
        <div className="flex justify-center mb-8 sm:mb-12 px-4">
          <div className="flex flex-wrap justify-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl shadow-black/20">
            {tabs.map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm sm:text-base font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 ${
                  activeTab === tab 
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/30' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab description removed intentionally */}

        {/* Content Cards · Propuesta 3: Grid Asimétrico (1 grande + 2 medias + 3 pequeñas) */}
        <div className="relative">
          {tabs.map((tab) => {
            const data = agentData[tab];
            const isActive = activeTab === tab;
            
            // Preparación de features parseadas
            const parsedFeatures = data.features.map((feature) => {
                        const [rawTitle, ...rest] = feature.split(":");
                        const title = (rawTitle || "").trim();
                        const description = rest.join(":").trim();

                        const Icon = (() => {
                          const key = title.toLowerCase();
                          if (tab === "Agentes de Voz") {
                            if (key.startsWith("clonación") || key.includes("voz")) return AudioLines;
                            if (key.includes("api")) return Plug;
                            if (key.includes("guiones")) return ScrollText;
                            if (key.includes("central")) return PhoneCall;
                            if (key.includes("tiempo real") || key.includes("datos")) return Database;
                            if (key.includes("flujo")) return Workflow;
                            if (key.includes("sentimiento")) return HeartPulse;
                            if (key.includes("resúmenes") || key.includes("grabaciones") || key.includes("grabación")) return FileAudio;
                            if (key.includes("dashboards")) return BarChart3;
                            if (key.includes("personalización")) return Sliders;
                            return CheckCircle;
                          } else {
                            // Agentes de Texto
                            if (key.includes("guiones")) return ScrollText;
                            if (key.includes("multimedia") || key.includes("imágenes") || key.includes("video")) return ImageIcon;
                            if (key.includes("audio")) return FileAudio;
                            if (key.includes("imágenes")) return ImageIcon;
                            if (key.includes("hiperreal")) return Landmark;
                            if (key.includes("integraciones")) return Plug;
                            if (key.includes("tiempo real") || key.includes("datos")) return Database;
                            if (key.includes("flujo")) return Workflow;
                            if (key.includes("sentimiento")) return HeartPulse;
                            if (key.includes("resúmenes") || key.includes("registros")) return ClipboardList;
                            if (key.includes("engagement")) return Gauge;
                            if (key.includes("personalización")) return Sliders;
                            return CheckCircle;
                          }
                        })();

              return { title, description, Icon };
            });

            // Distribución por tab
            let bigHighlights = [] as { title: string; description: string; Icon: any }[];
            let medium1 = [] as { title: string; description: string; Icon: any }[];
            let medium2 = [] as { title: string; description: string; Icon: any }[];
            let small = [] as { title: string; description: string; Icon: any }[];

            if (tab === "Agentes de Texto") {
              // Texto: 4 (grande), 4 (mediana 1), 4 (mediana 2), resto a pequeñas (máx 3)
              bigHighlights = parsedFeatures.slice(0, 4);
              const restAllText = parsedFeatures.slice(4);
              medium1 = restAllText.slice(0, 4);
              medium2 = restAllText.slice(4, 8);
              small = restAllText.slice(8, 11); // hasta 3
            } else {
              // Voz: 4 (grande), resto en medianas (3 y 3), y pequeñas (3) excluyendo ciertos ítems
              bigHighlights = parsedFeatures.slice(0, 4);
              const restAll = parsedFeatures.slice(4);
              const smallFilter = ({ title }: { title: string }) => {
                const t = title.toLowerCase();
                if (t === 'acceso a datos en tiempo real') return false;
                if (t.includes('dashboard')) return false;
                if (t.includes('resúmenes') || t.includes('resumenes') || t.includes('grabaciones')) return false;
                if (t.includes('sentimiento')) return false;
                if (t.includes('flujo conversacional')) return false;
                if (t.includes('personalización') || t.includes('personalizacion')) return false;
                return true;
              };
              small = restAll.filter(smallFilter).slice(0, 3);
              const restExcludingSmall = restAll.filter(item => !small.some(s => s.title === item.title));
              medium1 = restExcludingSmall.slice(0, 3);
              medium2 = restExcludingSmall.slice(3, 6);
            }

                        return (
              <div
                key={tab}
                className={`transition-all duration-500 ease-in-out ${isActive ? 'opacity-100' : 'opacity-0'}`}
                style={{ display: isActive ? 'block' : 'none' }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6">
                  {/* Card Grande */}
                  <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm overflow-hidden transform-gpu transition-all duration-500 hover:scale-[1.02] hover:border-white/20 col-span-1 md:col-span-2 lg:col-span-3 lg:row-span-2">
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-[#5E17EB]/20 to-[#5E17EB]/10 blur-3xl transition-all duration-700 group-hover:scale-150" />
                    <div className="relative z-10 text-left">
                      <div className="mb-6 inline-flex items-center justify-center bg-white/10 p-6 rounded-xl">
                        {data.icon}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-3 will-change-transform origin-center transition-transform duration-300 ease-out transform-gpu hover:scale-[1.01]">
                        {data.title}
                      </h3>
                      
                      <ul className="space-y-3">
                        {bigHighlights.map(({ title, description, Icon }, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <Icon className={`mt-0.5 h-5 w-5 ${tab === 'Agentes de Voz' ? 'text-[#C8B4FF]' : 'text-[#86EFAC]'} transition-transform duration-300 group-hover:scale-110`} />
                            <div className="text-sm">
                            <div className="text-white font-medium text-lg sm:text-xl">{title}</div>
                              {description && <div className="text-gray-400 leading-relaxed">{description}</div>}
                        </div>
                          </li>
                        ))}
                    </ul>
                    </div>
                  </div>

                  {/* Card Mediana 1 */}
                  <div className="group relative bg-[#0A0A0A]/60 border border-[#1A1A1C] rounded-2xl p-6 backdrop-blur-sm overflow-hidden transform-gpu transition-all duration-500 hover:scale-[1.02] hover:border-[#374151] col-span-1 md:col-span-2 lg:col-span-3">
                    <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-gradient-to-br from-[#5E17EB]/15 to-transparent blur-2xl group-hover:scale-150 transition-all duration-700" />
                    <div className="relative z-10 text-left">
                      <ul className="space-y-3">
                        {medium1.map(({ title, description, Icon }, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <Icon className={`mt-0.5 h-5 w-5 ${tab === 'Agentes de Voz' ? 'text-[#AD82FF]' : 'text-[#34D399]'} transition-transform duration-300 group-hover:scale-110`} />
                            <div className="text-sm">
                              <div className="text-white font-medium text-lg sm:text-xl">{title}</div>
                              {description && <div className="text-gray-400">{description}</div>}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Mediana 2 */}
                  {medium2.length > 0 && (
                  <div className="group relative bg-[#0A0A0A]/60 border border-[#1A1A1C] rounded-2xl p-6 backdrop-blur-sm overflow-hidden transform-gpu transition-all duration-500 hover:scale-[1.02] hover:border-[#374151] col-span-1 md:col-span-2 lg:col-span-3">
                    <div className="absolute -left-6 -bottom-6 h-28 w-28 rounded-full bg-gradient-to-tr from-[#5E17EB]/15 to-transparent blur-2xl group-hover:scale-150 transition-all duration-700" />
                    <div className="relative z-10 text-left">
                      <ul className="space-y-3">
                        {medium2.map(({ title, description, Icon }, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <Icon className={`mt-0.5 h-5 w-5 ${tab === 'Agentes de Voz' ? 'text-[#C8B4FF]' : 'text-[#82ECFF]'} transition-transform duration-300 group-hover:scale-110`} />
                            <div className="text-sm">
                              <div className="text-white font-medium text-lg sm:text-xl">{title}</div>
                              {description && <div className="text-gray-400">{description}</div>}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  )}

                  {/* 3 Cards Pequeñas */}
                  {small.map(({ title, description, Icon }, i) => (
                    <div
                      key={i}
                      className="group relative bg-[#0A0A0A]/60 border border-[#1A1A1C] rounded-2xl p-5 backdrop-blur-sm overflow-hidden transform-gpu transition-all duration-500 hover:scale-[1.02] hover:border-[#374151] col-span-1 md:col-span-1 lg:col-span-2"
                    >
                      <div className="relative z-10 flex items-start gap-3">
                        <div className="inline-flex items-center justify-center bg-white/10 p-2 rounded-lg">
                          <Icon className={`${tab === 'Agentes de Voz' ? 'text-[#D782FF]' : 'text-[#6AB7FF]'} h-5 w-5 transition-transform duration-300 group-hover:scale-110`} />
                        </div>
                        <div>
                          <div className="font-medium text-white text-lg sm:text-xl">{title}</div>
                          {description && <div className="text-xs text-gray-400 leading-relaxed">{description}</div>}
                        </div>
                      </div>
                    </div>
                  ))}
                  </div>
                </div>
            );
          })}
        </div>
        <div className="mt-16 sm:mt-16 md:mt-20 flex justify-center">
          <a
            id="cta-agentes-agendar-reunion"
            data-section="agentes"
            href="/meeeting/form/1"
            aria-label="Agendar Reunión"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary hover:bg-primary/90 h-10 group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-4 sm:px-8 md:px-10 py-7 sm:py-4 md:py-5 text-base sm:text-lg transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform-gpu w-[300px] min-h-[88px] sm:min-h-[48px] md:min-h-[56px] [&_svg]:!w-6 [&_svg]:!h-6 sm:[&_svg]:!w-7 sm:[&_svg]:!h-7"
          >
            <div className="relative z-10 flex flex-col items-center justify-center space-y-2 sm:space-y-0 sm:flex-row sm:space-x-3 sm:mr-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase h-6 w-6 sm:h-7 sm:w-7 text-white/90"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
              <span className="relative z-10 font-light text-center text-sm sm:text-base leading-tight">Agendar Reunión</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

const Results = () => {
    const results = [
        { 
            value: "30%", 
            label: "de reducción en costos", 
            sublabel: "frente a un humano",
            icon: <TrendingDown className="text-3xl text-white" />
        },
        { 
            value: "40%", 
            label: "de mejora en satisfacción al cliente", 
            sublabel: "por índice de respuesta inmediata",
            icon: <TrendingUp className="text-3xl text-white" />
        },
        { 
            value: "x5", 
            label: "incremento en recolección de data", 
            sublabel: "estratégica",
            icon: <Zap className="text-3xl text-white" />
        },
        { 
            value: "300%", 
            label: "de incremento en ventas", 
            sublabel: "por seguimiento y gestión IA",
            icon: <Target className="text-3xl text-white" />
        },
    ]
                    return (
                      <section id="resultados" className="relative bg-gradient-to-br from-[#A370FF]/10 via-[#A370FF]/8 to-[#A370FF]/12 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden" style={{ scrollMarginTop: '100px' }}>
            {/* Parallax Background Elements */}
            <div className="absolute inset-0 opacity-10">
              <Parallax translateY={[-120, 120]} speed={0} className="absolute top-24 left-24">
                <div className="w-44 h-44 bg-[#9CA3AF]/60 rounded-full blur-3xl animate-pulse"></div>
              </Parallax>
              <Parallax translateY={[100, -100]} speed={0} className="absolute bottom-24 right-24">
                <div className="w-36 h-36 bg-[#7E22CE]/60 rounded-full blur-2xl animate-pulse"></div>
              </Parallax>
            </div>
                 <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
                 <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">Métricas de Impacto</h2>
                 <p className="text-base sm:text-lg lg:text-xl text-gray-400 mb-12 sm:mb-16 max-w-3xl mx-auto leading-relaxed">Impacto medible en las métricas que definen tu negocio</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {results.map((r,i) => (
                         <div key={i} className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-blue-400/20 rounded-xl p-4 sm:p-6 backdrop-blur-sm text-center overflow-hidden transition-all duration-500 ease-out hover:bg-white/10 hover:border-blue-400/40 hover:shadow-2xl hover:shadow-blue-500/20 hover:scale-105 transform-gpu">
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(59, 130, 246, 0.15), transparent 100%)"}}></div>
                            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-blue-500/10 to-blue-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
                            <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-blue-500/10 to-blue-500/5 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                            <div className="relative z-10">
                                <div className="mb-4 flex justify-center">
                                    <div className="inline-block bg-white/10 p-3 rounded-lg transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                                        {r.icon}
                                    </div>
                                </div>
                                <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-3 transition-colors duration-300 group-hover:text-blue-100">{r.value}</p>
                                <p className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-white transition-colors duration-300 group-hover:text-blue-50">{r.label}</p>
                                <div className="text-gray-400 text-xs sm:text-sm md:text-base mt-1 sm:mt-2 transition-colors duration-300 group-hover:text-gray-300 leading-relaxed">{r.sublabel}</div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-16 sm:mt-16 md:mt-20 flex justify-center">
                  <a
                    id="cta-resultados-consultoria"
                    data-section="resultados"
                    href="/consulting"
                    aria-label="Consultoría"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary hover:bg-primary/90 h-10 group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-4 sm:px-8 md:px-10 py-7 sm:py-4 md:py-5 text-base sm:text-lg transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform-gpu w-[300px] min-h-[88px] sm:min-h-[48px] md:min-h-[56px] [&_svg]:!w-6 [&_svg]:!w-7 sm:[&_svg]:!h-7"
                  >
                    <div className="relative z-10 flex flex-col items-center justify-center space-y-2 sm:space-y-0 sm:flex-row sm:space-x-3 sm:mr-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase h-6 w-6 sm:h-7 sm:w-7 text-white/90"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
                      <span className="relative z-10 font-light text-center text-sm sm:text-base leading-tight">Consultoría</span>
                    </div>
                  </a>
                </div>
            </div>
        </section>
    )
}

const IndustrySuccess = () => {
  const [activeTab, setActiveTab] = useState("Banca")
  const tabs = ["Banca", "Seguros", "Salud", "Inmobiliaria", "Retail"] as const
  
  const industryData: Record<typeof tabs[number], {
    icon: JSX.Element;
    title: string;
    mainText: string;
    subText: string;
  }> = {
    "Banca": {
      icon: (
        <Landmark className="w-10 h-10 text-white" />
      ),
      title: "BANCA",
      mainText: "“Reducimos un 30% los costos operativos y elevamos la satisfacción del cliente con atención 24/7.”",
      subText: "Director de Operaciones, Banco regional"
    },
    "Seguros": {
      icon: (
        <ShieldCheck className="w-10 h-10 text-white" />
      ),
      title: "SEGUROS",
      mainText: "“Agilizamos la gestión de siniestros un 60% y mejoramos el NPS con bots omnicanal.”",
      subText: "Gerente de Operaciones, Aseguradora"
    },
    "Salud": {
      icon: (
        <HeartPulse className="w-10 h-10 text-white" />
      ),
      title: "SALUD",
      mainText: "“Atención inmediata 24/7 y agenda inteligente: +40% en satisfacción del paciente.”",
      subText: "Gerente de Atención, Red de clínicas"
    },
    "Inmobiliaria": {
      icon: (
        <Home className="w-10 h-10 text-white" />
      ),
      title: "INMOBILIARIA",
      mainText: "“x5 en datos de prospectos y +35% en conversión con seguimiento automatizado.”",
      subText: "Head of Sales, Inmobiliaria"
    },
    "Retail": {
      icon: (
        <ShoppingBag className="w-10 h-10 text-white" />
      ),
      title: "RETAIL",
      mainText: "“+45% en ventas online con remarketing conversacional y recomendaciones IA.”",
      subText: "Ecommerce Manager, Retail"
    }
  }
      return (
      <section id="exito" className="relative bg-gradient-to-br from-[#6AB7FF]/10 via-[#6AB7FF]/8 to-[#6AB7FF]/12 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
        {/* Parallax Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <Parallax translateY={[-110, 110]} speed={0} className="absolute top-20 right-32">
            <div className="w-38 h-38 bg-[#9CA3AF]/60 rounded-full blur-3xl animate-pulse"></div>
          </Parallax>
          <Parallax translateY={[90, -90]} speed={0} className="absolute bottom-20 left-32">
            <div className="w-30 h-30 bg-[#A370FF]/60 rounded-full blur-2xl animate-pulse"></div>
          </Parallax>
        </div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-12 sm:mb-16 leading-tight">Casos de Éxito Comprobados</h2>
        <div className="flex justify-center mb-6 sm:mb-8 px-4">
          <div className="flex flex-wrap justify-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl shadow-black/20">
            {tabs.map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 sm:px-4 md:px-6 py-2 sm:py-3 text-sm sm:text-base font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 ${
                  activeTab === tab 
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="relative h-64 flex items-center justify-center">
          {tabs.map((tab, index) => {
            const isActive = activeTab === tab;
            const data = industryData[tab];
            
            return (
              <div
                key={tab}
                className={`absolute w-full max-w-3xl transition-all duration-500 ease-in-out ${
                  isActive 
                    ? 'opacity-100 z-10' 
                    : 'opacity-0 z-0'
                }`}
              >
                <div className="group relative bg-gradient-to-r from-purple-600/50 to-indigo-600/50 border border-white/10 backdrop-blur-sm p-6 sm:p-8 rounded-xl transition-transform duration-300 ease-out transform-gpu hover:scale-[1.02]">
                  <div className="flex items-start gap-4 sm:gap-6">
                    <div className="inline-flex items-center justify-center bg-white/10 p-3 sm:p-4 rounded-lg">
                      <div className="text-4xl">
                        {data.icon}
                      </div>
                    </div>
                    <div className="text-left">
                      <div className="text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#C5D0FD] mb-1 sm:mb-2">{data.title}</div>
                      <p className="text-lg sm:text-2xl text-indigo-50 leading-relaxed italic mb-2">{data.mainText}</p>
                      <div className="mt-2 flex items-center gap-2 text-xs sm:text-sm text-indigo-200">
                        <span className="h-px w-5 bg-indigo-200/40" />
                        <span>{data.subText}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-16 sm:mt-16 md:mt-20 flex justify-center">
          <a
            id="cta-exito-consultoria"
            data-section="exito"
            href="/consulting"
            aria-label="Consultoría"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary hover:bg-primary/90 h-10 group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-4 sm:px-8 md:px-10 py-7 sm:py-4 md:py-5 text-base sm:text-lg transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform-gpu w-[300px] min-h-[88px] sm:min-h-[48px] md:min-h-[56px] [&_svg]:!w-6 [&_svg]:!h-6 sm:[&_svg]:!w-7 sm:[&_svg]:!h-7"
          >
            <div className="relative z-10 flex flex-col items-center justify-center space-y-2 sm:space-y-0 sm:flex-row sm:space-x-3 sm:mr-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase h-6 w-6 sm:h-7 sm:w-7 text-white/90"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
              <span className="relative z-10 font-light text-center text-sm sm:text-base leading-tight">Consultoría</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}

const ConsultoriaSection = () => {
  return (
    <section id="consultoria" className="relative bg-gradient-to-br from-[#0A0A0A]/90 via-[#0A0A0A]/95 to-[#0A0A0A]/90 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <Parallax translateY={[-100, 100]} speed={0} className="absolute top-24 left-24">
          <div className="w-44 h-44 bg-[#7423FF]/50 rounded-full blur-3xl animate-pulse" />
        </Parallax>
        <Parallax translateY={[100, -100]} speed={0} className="absolute bottom-24 right-24">
          <div className="w-36 h-36 bg-[#6AB7FF]/50 rounded-full blur-2xl animate-pulse" />
        </Parallax>
      </div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <Parallax translateY={[-8, 8]}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6">¿Cómo podemos ayudarte?</h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-400 mb-12 max-w-2xl mx-auto">Conecta con nuestro equipo de expertos en agentes de IA y descubre cómo podemos transformar tu negocio</p>
          </div>
        </Parallax>
        {/* Se removió el grid antiguo basado en items */}

        {/* Bloque de Consultoría: tarjetas de servicios */}
        <div className="pt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card: Consultoría Estratégica */}
            <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 overflow-hidden lg:order-2">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
              <div className="relative z-10">
                <div className="mb-6 inline-block bg-white/10 p-4 rounded-xl transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users h-8 w-8 text-purple-400">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-white mb-4">Consultoría Estratégica</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">Evaluamos tus procesos y diseñamos una estrategia personalizada de automatización con agentes de IA</p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big h-5 w-5 text-green-400">
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span className="text-gray-300">Análisis de procesos</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big h-5 w-5 text-green-400">
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span className="text-gray-300">ROI proyectado</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big h-5 w-5 text-green-400">
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span className="text-gray-300">Roadmap de implementación</span>
                  </div>
                </div>
               <Link href="/consulting" className="w-full mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300 inline-block text-center">
                  Solicitar Consultoría
                </Link>
              </div>
            </div>

            {/* Card: Demo Personalizada */}
            <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 overflow-hidden lg:order-1">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-blue-500/10 to-blue-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
              <div className="relative z-10">
                <div className="mb-6 inline-block bg-white/10 p-4 rounded-xl transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bot h-8 w-8 text-blue-400">
                    <path d="M12 8V4H8"></path>
                    <rect width="16" height="12" x="4" y="8" rx="2"></rect>
                    <path d="M2 14h2"></path>
                    <path d="M20 14h2"></path>
                    <path d="M15 13v2"></path>
                    <path d="M9 13v2"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-white mb-4">Demo Personalizada</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">Experimenta con nuestros agentes de IA en un entorno controlado diseñado específicamente para tu industria</p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big h-5 w-5 text-green-400">
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span className="text-gray-300">Demo en vivo</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big h-5 w-5 text-green-400">
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span className="text-gray-300">Casos de uso reales</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big h-5 w-5 text-green-400">
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span className="text-gray-300">30 minutos</span>
                  </div>
                </div>
                <Link href="/meeeting/form/1" className="w-full mt-6 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300 inline-block text-center">
                  Agendar Demo
                </Link>
              </div>
            </div>

            {/* Card: Soporte Técnico */}
            <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 overflow-hidden lg:order-3">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-green-500/10 to-green-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
              <div className="relative z-10">
                <div className="mb-6 inline-block bg-white/10 p-4 rounded-xl transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square h-8 w-8 text-green-400">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-white mb-4">Soporte Técnico</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">Nuestro equipo de expertos está disponible 24/7 para resolver cualquier consulta sobre nuestros agentes de IA</p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big h-5 w-5 text-green-400">
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span className="text-gray-300">Soporte 24/7</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big h-5 w-5 text-green-400">
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span className="text-gray-300">Chat en vivo</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big h-5 w-5 text-green-400">
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    <span className="text-gray-300">Respuesta inmediata</span>
                  </div>
                </div>
                <Link href="/meeeting/form/1" className="w-full mt-6 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300 inline-block text-center">
                  Contactar Soporte
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const CTAForm = () => {
     const [formData, setFormData] = useState({
         nombre: '',
         empresa: '',
         email: '',
         proceso: '',
         telefono: ''
     })
     const [errors, setErrors] = useState<{[key: string]: string}>({})
     const [isSubmitting, setIsSubmitting] = useState(false)
     const [isSubmitted, setIsSubmitted] = useState(false)

     const validateForm = () => {
         const newErrors: {[key: string]: string} = {}
         
         if (!formData.nombre.trim()) newErrors.nombre = 'Nombre es requerido'
         if (!formData.empresa.trim()) newErrors.empresa = 'Empresa es requerida'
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
         setIsSubmitting(false)
         setIsSubmitted(true)
         
         // Reset form después de 3 segundos
         setTimeout(() => {
             setFormData({nombre: '', empresa: '', email: '', proceso: '', telefono: ''})
             setIsSubmitted(false)
         }, 3000)
     }

     const handleChange = (field: string, value: string) => {
         setFormData(prev => ({...prev, [field]: value}))
         if (errors[field]) {
             setErrors(prev => ({...prev, [field]: ''}))
         }
     }

                return (
          <section id="contacto" className="hidden relative bg-gradient-to-br from-[#9CA3AF]/10 via-[#9CA3AF]/8 to-[#9CA3AF]/12 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden" style={{ scrollMarginTop: '100px' }}>
            {/* Parallax Background Elements */}
            <div className="absolute inset-0 opacity-10">
              <Parallax translateY={[-130, 130]} speed={0} className="absolute top-32 left-32">
                <div className="w-40 h-40 bg-[#7E22CE]/60 rounded-full blur-3xl animate-pulse"></div>
              </Parallax>
              <Parallax translateY={[110, -110]} speed={0} className="absolute bottom-32 right-32">
                <div className="w-34 h-34 bg-[#A370FF]/60 rounded-full blur-2xl animate-pulse"></div>
              </Parallax>
            </div>
              <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
                  <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-4 sm:p-6 md:p-8 lg:p-12 backdrop-blur-sm transition-all duration-500 ease-out overflow-hidden transform-gpu">
                     <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 blur-3xl"></div>
                     <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-purple-500/10 to-purple-500/5 blur-2xl"></div>
                     <div className="relative z-10">
                         <div className="text-center mb-6 sm:mb-8 md:mb-12">
                             <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 leading-tight">Escala tu Negocio con Nosotros</h2>
                             <p className="text-base sm:text-lg lg:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">Recibe una llamada para implementar IA funcional adaptada a tu empresa</p>
                         </div>
                         
                         {isSubmitted ? (
                             <div className="text-center py-12">
                                 <div className="mb-6">
                                     <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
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
                                                     <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                                                     <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                                 </svg>
                                             </div>
                                             <Input 
                                                 type="text" 
                                                 placeholder="Nombre Completo *" 
                                                 value={formData.nombre}
                                                 onChange={(e) => handleChange('nombre', e.target.value)}
                                                 className={`bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base pl-10 ${errors.nombre ? 'border-red-500' : ''}`}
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
                                             <Input 
                                                 type="text" 
                                                 placeholder="Nombre de la Empresa *" 
                                                 value={formData.empresa}
                                                 onChange={(e) => handleChange('empresa', e.target.value)}
                                                 className={`bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base pl-10 ${errors.empresa ? 'border-red-500' : ''}`}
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
                                             <Input 
                                                 type="email" 
                                                 placeholder="Email Corporativo *" 
                                                 value={formData.email}
                                                 onChange={(e) => handleChange('email', e.target.value)}
                                                 className={`bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base pl-10 ${errors.email ? 'border-red-500' : ''}`}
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
                                         <Input 
                                             type="text" 
                                             placeholder="¿En qué proceso busca mejorar? *" 
                                             value={formData.proceso}
                                             onChange={(e) => handleChange('proceso', e.target.value)}
                                             className={`bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base pl-10 ${errors.proceso ? 'border-red-500' : ''}`}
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

                                  <Button 
                                      type="submit" 
                                      disabled={isSubmitting}
                                      className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs sm:text-sm md:text-base h-9 sm:h-10 px-3 sm:px-4 mt-4 sm:mt-6 transition-all duration-300 transform-gpu hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed font-light"
                                  >
                                     {isSubmitting ? (
                                         <span className="flex items-center justify-center">
                                             <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                             </svg>
                                             Enviando...
                                         </span>
                                       ) : 'Recibir Llamada y Agendar Consultoría'}
                                 </Button>
                                 
                                 <p className="text-center text-xs sm:text-sm text-gray-500 mt-4">
                                     * Campos obligatorios. Tus datos están protegidos y no serán compartidos.
                                 </p>
                    </form>
                         )}
                     </div>
                </div>
            </div>
        </section>
    )
}

const TeamSection = () => {
  return (
          <section id="team" className="relative bg-gradient-to-br from-[#6B4BFF]/10 via-[#6B4BFF]/8 to-[#6B4BFF]/12 py-8 sm:py-10 md:py-12 lg:py-14 overflow-hidden" style={{ scrollMarginTop: '100px' }}>
      {/* Background subtle circles */}
      <div className="absolute inset-0 opacity-10">
        <Parallax translateY={[-90, 90]} speed={0} className="absolute top-24 left-16">
          <div className="w-36 h-36 bg-[#7E22CE]/60 rounded-full blur-3xl"></div>
        </Parallax>
        <Parallax translateY={[80, -80]} speed={0} className="absolute bottom-24 right-16">
          <div className="w-28 h-28 bg-[#6AB7FF]/60 rounded-full blur-2xl"></div>
        </Parallax>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        <div className="group relative bg-gradient-to-r from-indigo-600/30 to-purple-600/30 border border-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-xl overflow-hidden transform-gpu transition-transform duration-300 ease-out hover:scale-[1.02]">
          {/* Decorative soft halo */}
          <div className="pointer-events-none absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Photo circle */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden ring-2 ring-white/10 shadow-lg bg-black/30">
                <img src="/placeholder-user.jpg" alt="Team" className="w-full h-full object-cover" />
                {/* Empty circle note: replace image as needed */}
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-8 text-center lg:text-left">
             <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3">Team</h2>
              <div className="space-y-3 text-xs sm:text-sm lg:text-base text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light italic">
                <p>
                  En Uplabs, contamos con un equipo de expertos en IA y diseño de experiencia de usuario con una sólida trayectoria en el sector.
                </p>
                <p>
                  Hemos liderado proyectos exitosos, optimizando procesos y elevando la satisfacción del cliente en diversas industrias. Ponemos toda esta experiencia y conocimiento a tu servicio para que tu empresa pueda alcanzar sus objetivos.
                </p>
              </div>

              {/* Small avatars row (placeholders) */}
              <div className="mt-4 flex justify-center lg:justify-start -space-x-2">
                {["/placeholder-user.jpg","/placeholder-user.jpg","/placeholder-user.jpg"].map((src, i) => (
                  <img key={i} src={src} alt="Member" className="w-8 h-8 rounded-full ring-2 ring-white/10 object-cover" />
                ))}
              </div>

                             {/* Consultoría Button */}
               <div className="mt-6 flex justify-center lg:justify-end">
                 <Link
                   id="cta-team-consultoria"
                   data-section="team"
                   href="/consulting"
                   aria-label="Consultoría"
                   className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary hover:bg-primary/90 h-10 group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl px-3 py-2 text-sm transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-105 transform-gpu [&_svg]:!w-4 [&_svg]:!h-4"
                 >
                   <div className="relative z-10 flex items-center gap-2">
                     <Briefcase className="h-4 w-4 text-white/90" />
                     <span className="relative z-10 font-medium">Consultoría</span>
                   </div>
                 </Link>
               </div>
            </div>
          </div>

          {/* Bottom gradient stripe (franja) */}
          <div className="absolute left-4 right-4 -bottom-2 h-1 rounded-full bg-gradient-to-r from-indigo-400 via-purple-500 to-fuchsia-500 blur-sm opacity-80"></div>
        </div>
      </div>
    </section>
  )
}


// Footer Corporativo
const Footer = () => (
  <footer className="relative overflow-hidden border-t border-white/10 bg-[#05000E]/60 backdrop-blur-xl text-gray-400 text-sm">
    {/* Decorative Blurs */}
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
        <Link href="/home?section=soluciones" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Generación de Leads</Link>
        <Link href="/home?section=soluciones" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Atención al Cliente</Link>
        <Link href="/home?section=soluciones" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Cobranzas</Link>
        <Link href="/home?section=soluciones" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Encuestas</Link>
         <div className="pt-1">
          <Link href="/consulting" className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-white transition-colors hover:bg-white/10">
             Consultoría
           </Link>
         </div>
      </div>
      <div className="space-y-3">
        <h4 className="text-white font-semibold mb-3">Empresa</h4>
        <Link href="/home?section=metodologia" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Metodología</Link>
        <Link href="/home?section=ventajas" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Beneficos Clave</Link>
        <Link href="/home?section=resultados" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Métricas de Impacto</Link>
        <Link href="/home?section=team" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Team</Link>
        <Link href="/meeeting/form/1" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Contacto</Link>
      </div>
      <div className="space-y-3">
        <h4 className="text-white font-semibold mb-3">Certificaciones</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span>ISO 27001 - Seguridad</span>
          </div>
          <div className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span>SOC 2 Type II</span>
          </div>
          <div className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span>GDPR Compliance</span>
          </div>
          <div className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span>HIPAA Ready</span>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <h4 className="text-white font-semibold mb-3">Contacto</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
            <Mail className="h-4 w-4 text-purple-400" />
            <span>contacto@uplabs.ai</span>
          </div>
          <div className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
            <svg className="h-4 w-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Nueva York, EE. UU.</span>
          </div>
        </div>
        <div className="flex space-x-4 mt-4">
          <Link href="https://www.linkedin.com/company/uplabs-ai/" target="_blank" className="hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-110">
            <Linkedin className="h-5 w-5" />
          </Link>
          <Link href="https://www.instagram.com" target="_blank" className="hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-110">
            <Instagram className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
    <div className="border-t border-[#374151]/40 py-4 text-center text-xs text-gray-500">
      © {new Date().getFullYear()} UPLABS AI · Todos los derechos reservados
    </div>
  </footer>
)

export default function LandingPage() {
  const searchParams = useSearchParams()

  useEffect(() => {
    const section = searchParams.get('section')
    if (!section) return
    
    // Esperar a que el DOM esté completamente montado
    const timer = setTimeout(() => {
      const element = document.getElementById(section)
      if (!element) return
      
      // Scroll suave a la sección
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      })
      
      // Compensación por header fijo después del scroll
      setTimeout(() => {
        window.scrollBy({ 
          top: -100, 
          left: 0, 
          behavior: 'instant' as ScrollBehavior 
        })
      }, 500)
    }, 100)
    
    return () => clearTimeout(timer)
  }, [searchParams])
  return (
      <div className="bg-black">
        <main>
            <Hero />
            <Solutions />
            <Methodology />
            <CompetitiveAdvantage />
            <AgentTypes />
            <Results />
            <IndustrySuccess />
        <ConsultoriaSection />
            <CTAForm />
            <TeamSection />
        </main>
      </div>
  )
}
