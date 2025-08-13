'use client'

import React, { useEffect, useState } from 'react'
import { Parallax } from 'react-scroll-parallax'
import {
  Clock,
  Headphones,
  Zap,
  LineChart,
  ShieldCheck,
  Users,
  Car,
  Shield,
  Landmark,
  Building2,
  Store,
  Hospital,
  Star,
  ArrowRight,
  ChevronDown,
  BotMessageSquare,
  BarChart3,
  Award,
  PhoneCall,
  Instagram,
  Linkedin,
  Mail,
  Target as TargetIcon,
  Mic,
  CalendarClock,
  MessageSquare,
  Cog,
  ScrollText
} from 'lucide-react'
import Link from 'next/link'

// Header (copiado desde home)
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isContactDropdownOpen, setIsContactDropdownOpen] = useState(false)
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
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:opacity-80 transition-opacity duration-200 touch-manipulation p-1" aria-label="Ir al inicio">
            <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-5 sm:h-6 md:h-8" />
          </button>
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
                      <button onClick={() => scrollToSection('metodologia')} className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <ScrollText className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Consultoría</div>
                          <div className="text-gray-400 text-xs">Estrategia y diseño conversacional</div>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">SECCIONES DEL HOME</div>
                    <div className="grid grid-cols-2 gap-2">
                      <button onClick={() => scrollToSection('metodologia')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><TargetIcon className="w-4 h-4 text-[#34D399]" /> Metodología</button>
                      <button onClick={() => scrollToSection('soluciones')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><Zap className="w-4 h-4 text-[#34D399]" /> Soluciones</button>
                      <button onClick={() => scrollToSection('ventajas')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><ShieldCheck className="w-4 h-4 text-[#34D399]" /> Beneficios</button>
                      <button onClick={() => scrollToSection('agentes')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><BotMessageSquare className="w-4 h-4 text-[#34D399]" /> Agentes IA</button>
                      <button onClick={() => scrollToSection('resultados')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><BarChart3 className="w-4 h-4 text-[#34D399]" /> Métricas</button>
                      <button onClick={() => scrollToSection('exito')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><Award className="w-4 h-4 text-[#34D399]" /> Casos de Éxito</button>
                      <button onClick={() => scrollToSection('team')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><Users className="w-4 h-4 text-[#34D399]" /> Team</button>
                      <button onClick={() => scrollToSection('contacto')} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><PhoneCall className="w-4 h-4 text-[#34D399]" /> Contacto</button>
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
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}

// Footer (copiado desde home)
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
        <Link href="/home?section=soluciones" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Generación de Leads</Link>
        <Link href="/home?section=soluciones" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Atención al Cliente</Link>
        <Link href="/home?section=soluciones" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Cobranzas</Link>
        <Link href="/home?section=soluciones" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Encuestas</Link>
        <div className="pt-1">
          <Link href="#metodologia" className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-white transition-colors hover:bg-white/10">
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

const ConsultingPage = () => {
  const comparisonRight = [
    { icon: <Clock className="h-5 w-5" />, text: 'Disponibilidad 24/7' },
    { icon: <Headphones className="h-5 w-5" />, text: 'Atención Inmediata' },
    { icon: <Zap className="h-5 w-5" />, text: 'Respuestas rápidas y precisas' },
    { icon: <LineChart className="h-5 w-5" />, text: 'Escalabilidad ilimitada' },
    { icon: <ShieldCheck className="h-5 w-5" />, text: 'Reducción de errores' },
    { icon: <Users className="h-5 w-5" />, text: 'Personalización a escala' },
  ]

  const useCases = [
    { number: 1, title: 'Atención al cliente', description: 'Responden en tiempo real y brindan una experiencia inmediata 24/7.' },
    { number: 2, title: 'Generación de Leads', description: 'Automatizan flujos de conversación para captar y calificar prospectos sin esfuerzo.' },
    { number: 3, title: 'Cobranzas', description: 'Realizan recordatorios, seguimientos automáticos y personalizados.' },
    { number: 4, title: 'Encuestas', description: 'Recolecta feedback con flujos automatizados, medibles y sin fricción.' },
  ]

  const processSteps = [
    'Reunión de descubrimiento',
    'Consultoría y relevamiento',
    'Recolección de accesos y docs',
    'Inicio de Desarrollo',
    'Prueba piloto',
    'Correcciones',
    'Versión de Producción',
    'Implementación y soporte',
  ]

  const industries = [
    { name: 'Automotriz', icon: <Car className="h-5 w-5" /> },
    { name: 'Seguros', icon: <Shield className="h-5 w-5" /> },
    { name: 'Banca', icon: <Landmark className="h-5 w-5" /> },
    { name: 'Inmobiliario', icon: <Building2 className="h-5 w-5" /> },
    { name: 'Retail', icon: <Store className="h-5 w-5" /> },
    { name: 'Salud', icon: <Hospital className="h-5 w-5" /> },
    { name: 'Hotelería', icon: <Star className="h-5 w-5" /> },
  ]

  return (
    <div className="bg-black">
      <main className="relative bg-[#0A0A0A] text-white">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden bg-black pt-16 sm:pt-20">
        <div className="absolute inset-0 opacity-10">
          <Parallax translateY={[-60, 60]} speed={0} className="absolute top-24 left-1/2 -translate-x-1/2">
            <div className="w-44 h-44 sm:w-60 sm:h-60 bg-[#7423FF]/40 rounded-full blur-3xl animate-pulse" />
          </Parallax>
          <Parallax translateY={[80, -80]} speed={0} className="absolute bottom-16 left-1/2 -translate-x-1/2">
            <div className="w-36 h-36 sm:w-48 sm:h-48 bg-[#6AB7FF]/40 rounded-full blur-2xl animate-pulse" />
          </Parallax>
        </div>
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] sm:w-[150%] h-[120%] sm:h-[150%] opacity-45"
          style={{
            background: 'radial-gradient(circle at center, #7c3aed 5%, transparent 40%)',
            animation: 'breathe 6s ease-in-out infinite'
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

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center relative z-10 px-4 sm:px-6 py-8 sm:py-16 md:py-20 space-y-4 sm:space-y-6 md:space-y-8">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white tracking-tight leading-tight max-w-4xl mx-auto px-2">
              Tu Negocio No Necesita Más Personal...
              <br className="block sm:hidden" />
              <br className="hidden sm:block" />
              <span className="block mt-1 sm:mt-2 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Necesita Inteligencia Vendiendo 24/7
              </span>
            </h1>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-2 sm:px-4">
              Incrementa productividad y transforma tu negocio
            </p>

            <div className="mt-10 relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-black/40 mx-auto">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/eFiQ1ypksBM"
                title="Como instalar un sistema de IA que vende"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="pt-8 sm:pt-8 md:pt-12 lg:pt-16 flex items-center justify-center">
              <Link
                id="cta-consulting-agendar-reunion"
                data-section="consulting"
                href="/meeeting/form/1"
                aria-label="Agendar Reunión"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary hover:bg-primary/90 h-10 group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-4 sm:px-8 md:px-10 py-7 sm:py-4 md:py-5 text-base sm:text-lg transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform-gpu w-full max-w-[240px] sm:max-w-none sm:w-auto min-h-[88px] sm:min-h-[48px] md:min-h-[56px] [&_svg]:!w-6 [&_svg]:!h-6 sm:[&_svg]:!w-7 sm:[&_svg]:!h-7"
              >
                <div className="relative z-10 flex flex-col items-center justify-center space-y-2 sm:space-y-0 sm:flex-row sm:space-x-3 sm:mr-0">
                  <CalendarClock className="h-6 w-6 sm:h-7 sm:w-7 text-white/90" />
                  <span className="relative z-10 font-light text-center text-sm sm:text-base leading-tight">Agendar Reunión</span>
                </div>
              </Link>
            </div>

            
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="relative bg-gradient-to-br from-[#6AB7FF]/10 via-[#6AB7FF]/8 to-[#6AB7FF]/12 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Parallax translateY={[-100, 100]} speed={0} className="absolute top-24 left-24">
            <div className="w-40 h-40 bg-[#9CA3AF]/60 rounded-full blur-3xl animate-pulse" />
          </Parallax>
          <Parallax translateY={[90, -90]} speed={0} className="absolute bottom-24 right-24">
            <div className="w-32 h-32 bg-[#7E22CE]/60 rounded-full blur-2xl animate-pulse" />
          </Parallax>
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:border-white/20">
              <h3 className="text-2xl font-semibold mb-2">Experiencia actual del cliente</h3>
              <ul className="mt-4 space-y-3 text-gray-300">
                {['Limitaciones humanas', 'Costos elevados', 'Clientes insatisfechos', 'Procesos manuales'].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-gray-500" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:border-white/20">
              <h3 className="text-2xl font-semibold mb-1">Experiencia con Agentes IA conversacionales</h3>
              <div className="text-sm text-gray-400 mb-4">Texto y Voz</div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {comparisonRight.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-200">
                    <div className="inline-flex items-center justify-center bg-white/10 p-2 rounded-lg text-[#6AB7FF]">
                      {f.icon}
                    </div>
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* USE CASES - eliminado a pedido */}

      {/* PROCESS - eliminado a pedido */}

      {/* CLIENTS - eliminado a pedido */}

      {/* FINAL WARNING - eliminado a pedido */}
      </main>
    </div>
  )
}

export default ConsultingPage



