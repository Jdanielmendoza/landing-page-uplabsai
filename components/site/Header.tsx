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
  CalendarClock,
  Briefcase,
} from 'lucide-react'

type HomeSectionNav = {
  id: string
  title: string
  label: string
  icon: JSX.Element
}

// Inventario centralizado de secciones del Home (id + titulares) y labels de navegación
const HOME_SECTIONS: HomeSectionNav[] = [
  { id: 'metodologia', title: 'Metodología', label: 'Metodología', icon: <Target className="w-4 h-4 text-[#34D399]" /> },
  { id: 'soluciones', title: 'Soluciones', label: 'Soluciones', icon: <Zap className="w-4 h-4 text-[#34D399]" /> },
  { id: 'ventajas', title: 'Beneficos Clave', label: 'Beneficios', icon: <ShieldCheck className="w-4 h-4 text-[#34D399]" /> },
  { id: 'agentes', title: 'Agentes IA', label: 'Agentes IA', icon: <BotMessageSquare className="w-4 h-4 text-[#34D399]" /> },
  { id: 'resultados', title: 'Métricas de Impacto', label: 'Métricas', icon: <BarChart3 className="w-4 h-4 text-[#34D399]" /> },
  { id: 'exito', title: 'Casos de Éxito Comprobados', label: 'Casos de Éxito', icon: <Award className="w-4 h-4 text-[#34D399]" /> },
  { id: 'consultoria', title: '¿Cómo podemos ayudarte?', label: 'Consultoría', icon: <ScrollText className="w-4 h-4 text-[#34D399]" /> },
  { id: 'team', title: 'Team', label: 'Team', icon: <Users className="w-4 h-4 text-[#34D399]" /> },
  { id: 'contacto', title: 'Escala tu Negocio con Nosotros', label: 'Contacto', icon: <PhoneCall className="w-4 h-4 text-[#34D399]" /> },
]

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [openSol, setOpenSol] = useState(false)
  const [openRec, setOpenRec] = useState(false)
  const [openEmp, setOpenEmp] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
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
          <Link
            href="/home"
            aria-label="Ir al inicio"
            className="hover:opacity-80 transition-opacity duration-200 touch-manipulation p-1"
          >
            <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-5 sm:h-6 md:h-8" />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-4">
          <nav className="flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl shadow-black/20">
            <div className="relative flex items-center" onMouseLeave={() => setOpenSol(false)}>
              <button onClick={() => scrollToSection('soluciones')} className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">Soluciones</button>
              <button aria-label="Abrir Soluciones" className="px-2 py-2 rounded-xl transition-colors text-gray-300 hover:text-white hover:bg-white/10" type="button" onMouseEnter={() => { setOpenSol(true); setOpenRec(false); setOpenEmp(false) }}>
                <ChevronDown className="h-4 w-4 opacity-70" />
              </button>
              {/* Mega menú */}
              <div onMouseEnter={() => setOpenSol(true)} onMouseLeave={() => setOpenSol(false)} className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[min(100vw,1100px)] bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-300 ease-out transform origin-top ${openSol ? 'opacity-100 visible scale-100' : 'opacity-0 invisible -translate-y-1 scale-95'}`}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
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
                       <Link href="/consulting" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <Briefcase className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Consultoría</div>
                          <div className="text-gray-400 text-xs">Estrategia y diseño conversacional</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">SECCIONES DEL HOME</div>
                    <div className="grid grid-cols-2 gap-2">
                      {HOME_SECTIONS.map((s) => (
                        s.id === 'contacto' ? (
                          <Link key={s.id} href="/meeeting/form/1" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white">
                            {s.icon} {s.label}
                          </Link>
                        ) : (
                          <button key={s.id} onClick={() => scrollToSection(s.id)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white">
                            {s.icon} {s.label}
                          </button>
                        )
                      ))}
                    </div>
                  </div>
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
                        <PhoneCall className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Contacto</div>
                          <div className="text-gray-400 text-xs">Hablemos de tu proyecto</div>
                        </div>
                      </Link>
                    </div>
                    <div className="mt-4 bg-white/5 border border-white/10 rounded-xl p-3">
                      <Link id="cta-soluciones-agendar" data-section="soluciones" href="/meeeting/form/1" className="block w-full text-left">
                        <div className="text-sm font-semibold text-white mb-1">Agendar Reunión</div>
                        <div className="text-xs text-gray-400">Reserva tu consultoría personalizada</div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative flex items-center" onMouseLeave={() => setOpenRec(false)}>
              <button onClick={() => scrollToSection('exito')} className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">Recursos</button>
              <button aria-label="Abrir Recursos" className="px-2 py-2 rounded-xl transition-colors text-gray-300 hover:text-white hover:bg-white/10" type="button" onMouseEnter={() => { setOpenRec(true); setOpenSol(false); setOpenEmp(false) }}>
                <ChevronDown className="h-4 w-4 opacity-70" />
              </button>
              {/* Mega menú Recursos */}
              <div onMouseEnter={() => setOpenRec(true)} onMouseLeave={() => setOpenRec(false)} className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[min(100vw,1100px)] bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-300 ease-out transform origin-top ${openRec ? 'opacity-100 visible scale-100' : 'opacity-0 invisible -translate-y-1 scale-95'}`}>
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
                      {HOME_SECTIONS.map((s) => (
                        s.id === 'contacto' ? (
                          <Link key={s.id} href="/meeeting/form/1" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white">
                            {s.icon} {s.label}
                          </Link>
                        ) : (
                          <button key={s.id} onClick={() => scrollToSection(s.id)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white">
                            {s.icon} {s.label}
                          </button>
                        )
                      ))}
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
                    <Link href="/meeeting/form/1" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <PhoneCall className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Contacto</div>
                          <div className="text-gray-400 text-xs">Hablemos de tu proyecto</div>
                        </div>
                      </Link>
                    </div>
                    <div className="mt-4">
                      <Link id="cta-recursos-consultoria" data-section="recursos" href="/consulting" className="block w-full">
                        <div className="w-full text-left bg-white/5 border border-white/10 rounded-xl p-3 hover:bg-white/10 transition-colors">
                          <div className="text-sm font-semibold text-white mb-1">Consultoría</div>
                          <div className="text-xs text-gray-400">Estrategia y implementación IA</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Link id="cta-header-meeting" data-section="header" href="/consulting" className="group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-4 py-2 text-sm font-medium transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform-gpu">
              <span className="relative z-10 flex items-center gap-2">
                <Briefcase className="h-4 w-4 sm:h-5 sm:w-5 text-white/90" />
                Consultoría
              </span>
            </Link>
          </nav>
          <div className="flex items-center gap-3 ml-2">
            <Link href="https://www.linkedin.com/company/uplabs-ai/" target="_blank" aria-label="LinkedIn" className="text-white/80 hover:text-white transition-colors">
              <Linkedin className="w-5 h-5" />
            </Link>
            <Link href="https://www.instagram.com/andres_cardozo/" target="_blank" aria-label="Instagram" className="text-white/80 hover:text-white transition-colors">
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
               <Link href="/consulting" className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">Consultoría</Link>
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


