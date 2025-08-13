'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ChevronDown,
  Target,
  Zap,
  ShieldCheck,
  BotMessageSquare,
  BarChart3,
  Award,
  Users,
  PhoneCall,
  Mic,
  MessageSquare,
  Cog,
  ScrollText,
  Instagram,
  Linkedin,
} from 'lucide-react'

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
                      <button onClick={() => scrollToSection('metodologia')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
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
                      <button onClick={() => scrollToSection('contacto')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><PhoneCall className="w-4 h-4 text-[#34D399]" /> Contacto</button>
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
                      <button onClick={() => scrollToSection('contacto')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <PhoneCall className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Contacto</div>
                          <div className="text-gray-400 text-xs">Hablemos de tu proyecto</div>
                        </div>
                      </button>
                    </div>
                    <div className="mt-4 bg-white/5 border border-white/10 rounded-xl p-3">
                      <div className="text-sm font-semibold text.white mb-1">Demo guiada</div>
                      <div className="text-xs text-gray-400">Recorre la home y sus secciones clave en 2 minutos</div>
                    </div>
                  </div>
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
                      <button onClick={() => scrollToSection('contacto')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white"><PhoneCall className="w-4 h-4 text-[#34D399]" /> Contacto</button>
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
                      <button onClick={() => scrollToSection('contacto')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <PhoneCall className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Contacto</div>
                          <div className="text-gray-400 text-xs">Hablemos de tu proyecto</div>
                        </div>
                      </button>
                    </div>
                    <button onClick={() => scrollToSection('contacto')} className="mt-4 w-full text-left bg-white/5 border border-white/10 rounded-xl p-3 hover:bg-white/10 transition-colors">
                      <div className="text-sm font-semibold text-white mb-1">Demo guiada</div>
                      <div className="text-xs text-gray-400">Recorre la home y sus secciones clave en 2 minutos</div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <button onClick={() => scrollToSection('contacto')} className="px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-white bg-[#5E17EB] hover:bg-[#5E17EB]/90">Contacto</button>
          </nav>
          <div className="flex items-center gap-3 ml-2">
            <Link href="https://www.linkedin.com/company/uplabs-ai/" target="_blank" aria-label="LinkedIn" className="text-white/80 hover:text-white transition-colors">
              <Linkedin className="w-5 h-5" />
            </Link>
            <Link href="https://www.instagram.com" target="_blank" aria-label="Instagram" className="text-white/80 hover:text-white transition-colors">
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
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
              <button onClick={() => scrollToSection('metodologia')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">Consultoría</button>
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
            <button onClick={() => scrollToSection('contacto')} className="mt-2 block w-full text-left text-white transition-colors py-3 text-base sm:text-sm font-medium rounded-lg bg-[#5E17EB] hover:bg-[#5E17EB]/90 px-3">Contacto</button>
          </div>
        </nav>
      </div>
  </header>
  )
}

export default Header


