'use client'

import React from "react"
import { useState } from 'react'
import { ParallaxProvider } from 'react-scroll-parallax'
import Link from 'next/link'
import { 
  Home, 
  Users, 
  Settings, 
  BarChart3, 
  MessageSquare, 
  Mic, 
  Building2, 
  FileText, 
  Phone, 
  Mail, 
  Calendar, 
  Shield, 
  Zap, 
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Star,
  Globe,
  Target,
  Lightbulb,
  Cog,
  Headphones,
  Smartphone,
  Monitor,
  Database,
  Lock,
  Award,
  BookOpen,
  HelpCircle,
  ExternalLink,
  MapPin,
  Linkedin,
  Twitter,
  Clock,
  ShieldCheck,
  Bot,
  Languages,
  ChevronDown,
  Check,
  Sun,
  Moon,
  Sparkles
} from "lucide-react"

// OPCIÓN 1: MAPA ORIENTADO A CONVERSIÓN Y FUNNEL DE VENTAS
const Opcion1 = () => {
  const pages = [
    {
      level: 1,
      title: "🏠 Home / Landing",
      description: "Página principal con hero, CTA y funnel de conversión",
      sections: ["Hero con CTA", "Metodología", "Soluciones", "Ventajas", "Agentes IA", "Resultados", "Industrias", "Formulario"],
      color: "from-purple-600 to-indigo-600"
    },
    {
      level: 2,
      title: "🎯 Soluciones por Industria",
      description: "Páginas específicas por sector con casos de uso",
      sections: ["Banca", "Salud", "Inmobiliaria", "E-commerce", "Educación", "Logística"],
      color: "from-blue-600 to-cyan-600"
    },
    {
      level: 2,
      title: "🤖 Agentes IA",
      description: "Páginas detalladas de cada tipo de agente",
      sections: ["Agentes de Voz", "Agentes de Texto", "Agentes Híbridos", "Comparativa"],
      color: "from-green-600 to-emerald-600"
    },
    {
      level: 2,
      title: "📊 Resultados & Casos de Éxito",
      description: "Métricas, testimonios y casos reales",
      sections: ["Dashboard de Resultados", "Testimonios", "Casos de Estudio", "ROI Calculator"],
      color: "from-orange-600 to-red-600"
    },
    {
      level: 3,
      title: "💼 Recursos Empresariales",
      description: "Contenido educativo y recursos",
      sections: ["Blog", "Guías", "Webinars", "Whitepapers", "Checklists"],
      color: "from-indigo-600 to-purple-600"
    },
    {
      level: 3,
      title: "🛠️ Herramientas",
      description: "Herramientas gratuitas y demos",
      sections: ["Demo Agente Voz", "Demo Agente Texto", "Calculadora ROI", "Auditoría Gratuita"],
      color: "from-teal-600 to-green-600"
    },
    {
      level: 3,
      title: "📞 Contacto & Soporte",
      description: "Canales de contacto y soporte",
      sections: ["Contacto", "Soporte Técnico", "Consultoría", "Implementación"],
      color: "from-gray-600 to-slate-600"
    }
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            🎯 OPCIÓN 1: Mapa Orientado a Conversión
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Estructura optimizada para funnel de ventas con enfoque en conversión y ROI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pages.map((page, index) => (
            <div key={index} className={`relative bg-gradient-to-br ${page.color} rounded-xl p-6 border border-white/10`}>
              <div className="absolute top-4 right-4">
                <div className="w-3 h-3 bg-white/20 rounded-full"></div>
              </div>
              <div className="mb-4">
                <h3 className="text-xl font-bold text-white mb-2">{page.title}</h3>
                <p className="text-white/80 text-sm mb-4">{page.description}</p>
              </div>
              <div className="space-y-2">
                {page.sections.map((section, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-white/90 text-sm">
                    <ArrowRight className="w-3 h-3" />
                    <span>{section}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/20">
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-xs">Nivel {page.level}</span>
                  <span className="text-white/60 text-xs">{page.sections.length} secciones</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-gradient-to-r from-purple-600/10 to-indigo-600/10 rounded-xl border border-purple-500/20">
          <h3 className="text-xl font-bold text-white mb-4">🎯 Estrategia de Conversión</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-300">
            <div>
              <h4 className="font-semibold text-white mb-2">Funnel Principal</h4>
              <ul className="space-y-1">
                <li>• Landing → Soluciones → Agentes → Resultados → Contacto</li>
                <li>• Conversión optimizada por industria</li>
                <li>• CTAs estratégicos en cada nivel</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Métricas Clave</h4>
              <ul className="space-y-1">
                <li>• Tasa de conversión por página</li>
                <li>• Tiempo en sitio por industria</li>
                <li>• ROI por canal de adquisición</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Optimización</h4>
              <ul className="space-y-1">
                <li>• A/B testing en CTAs</li>
                <li>• Personalización por industria</li>
                <li>• Retargeting inteligente</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// OPCIÓN 2: MAPA ORIENTADO A EXPERIENCIA DE USUARIO Y EDUCACIÓN
const Opcion2 = () => {
  const pages = [
    {
      level: 1,
      title: "🏠 Home / Landing",
      description: "Página principal con enfoque educativo y de valor",
      sections: ["Hero Educativo", "Problemas Comunes", "Soluciones IA", "Beneficios", "Demo Interactivo"],
      color: "from-blue-600 to-purple-600"
    },
    {
      level: 2,
      title: "📚 Centro de Aprendizaje",
      description: "Recursos educativos y contenido de valor",
      sections: ["Academy", "Guías Prácticas", "Webinars", "Casos de Estudio", "FAQ", "Glosario IA"],
      color: "from-emerald-600 to-teal-600"
    },
    {
      level: 2,
      title: "🛠️ Laboratorio de Demos",
      description: "Experiencias interactivas con agentes IA",
      sections: ["Demo Voz", "Demo Texto", "Demo Híbrido", "Sandbox", "API Playground"],
      color: "from-orange-600 to-red-600"
    },
    {
      level: 2,
      title: "🏢 Soluciones por Rol",
      description: "Páginas específicas por función empresarial",
      sections: ["CEO/CTO", "Marketing", "Ventas", "Soporte", "Operaciones", "Finanzas"],
      color: "from-indigo-600 to-blue-600"
    },
    {
      level: 3,
      title: "📊 Herramientas de Análisis",
      description: "Calculadoras y herramientas de evaluación",
      sections: ["ROI Calculator", "Auditoría IA", "Benchmark Tool", "ROI Predictor"],
      color: "from-purple-600 to-pink-600"
    },
    {
      level: 3,
      title: "🤝 Comunidad & Soporte",
      description: "Comunidad de usuarios y soporte",
      sections: ["Foro", "Soporte 24/7", "Consultoría", "Implementación", "Training"],
      color: "from-green-600 to-emerald-600"
    },
    {
      level: 3,
      title: "📈 Recursos Avanzados",
      description: "Contenido técnico y avanzado",
      sections: ["Documentación API", "Integraciones", "Best Practices", "Security", "Compliance"],
      color: "from-gray-600 to-slate-600"
    }
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            📚 OPCIÓN 2: Mapa Orientado a UX y Educación
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Estructura centrada en educación, experiencia de usuario y valor agregado
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pages.map((page, index) => (
            <div key={index} className={`relative bg-gradient-to-br ${page.color} rounded-xl p-6 border border-white/10`}>
              <div className="absolute top-4 right-4">
                <div className="w-3 h-3 bg-white/20 rounded-full"></div>
              </div>
              <div className="mb-4">
                <h3 className="text-xl font-bold text-white mb-2">{page.title}</h3>
                <p className="text-white/80 text-sm mb-4">{page.description}</p>
              </div>
              <div className="space-y-2">
                {page.sections.map((section, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-white/90 text-sm">
                    <ArrowRight className="w-3 h-3" />
                    <span>{section}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/20">
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-xs">Nivel {page.level}</span>
                  <span className="text-white/60 text-xs">{page.sections.length} secciones</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-xl border border-blue-500/20">
          <h3 className="text-xl font-bold text-white mb-4">📚 Estrategia de Educación</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-300">
            <div>
              <h4 className="font-semibold text-white mb-2">Journey Educativo</h4>
              <ul className="space-y-1">
                <li>• Awareness → Education → Evaluation → Decision</li>
                <li>• Contenido de valor en cada etapa</li>
                <li>• Experiencias interactivas</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Métricas de Engagement</h4>
              <ul className="space-y-1">
                <li>• Tiempo en contenido educativo</li>
                <li>• Tasa de completación de demos</li>
                <li>• Engagement con recursos</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Optimización UX</h4>
              <ul className="space-y-1">
                <li>• Navegación intuitiva</li>
                <li>• Contenido personalizado</li>
                <li>• Feedback continuo</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// OPCIÓN 3: MAPA ORIENTADO A PLATAFORMA SAAS COMPLETA
const Opcion3 = () => {
  const pages = [
    {
      level: 1,
      title: "🏠 Home / Landing",
      description: "Página principal con enfoque en plataforma completa",
      sections: ["Hero Plataforma", "Features", "Pricing", "Demo", "Sign Up"],
      color: "from-purple-600 to-indigo-600"
    },
    {
      level: 2,
      title: "🛠️ Dashboard / App",
      description: "Aplicación principal de la plataforma",
      sections: ["Dashboard", "Agentes", "Analytics", "Integraciones", "Configuración", "Soporte"],
      color: "from-green-600 to-emerald-600"
    },
    {
      level: 2,
      title: "📊 Features & Productos",
      description: "Páginas detalladas de cada funcionalidad",
      sections: ["Agentes de Voz", "Agentes de Texto", "Analytics", "CRM", "API", "Webhooks"],
      color: "from-blue-600 to-cyan-600"
    },
    {
      level: 2,
      title: "💰 Pricing & Planes",
      description: "Estructura de precios y planes",
      sections: ["Starter", "Professional", "Enterprise", "Custom", "Comparativa", "ROI"],
      color: "from-orange-600 to-red-600"
    },
    {
      level: 3,
      title: "📚 Recursos & Soporte",
      description: "Documentación y recursos de soporte",
      sections: ["Documentación", "API Docs", "Guías", "Videos", "Soporte", "Comunidad"],
      color: "from-indigo-600 to-purple-600"
    },
    {
      level: 3,
      title: "🏢 Enterprise",
      description: "Soluciones empresariales avanzadas",
      sections: ["Enterprise Features", "Security", "Compliance", "SLA", "Dedicated Support", "On-Premise"],
      color: "from-gray-600 to-slate-600"
    },
    {
      level: 3,
      title: "🔗 Integraciones",
      description: "Ecosistema de integraciones",
      sections: ["CRM", "Marketing", "Support", "Analytics", "Payment", "Custom"],
      color: "from-teal-600 to-green-600"
    }
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            🚀 OPCIÓN 3: Mapa de Plataforma SaaS Completa
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Estructura completa de plataforma SaaS con dashboard, features y monetización
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pages.map((page, index) => (
            <div key={index} className={`relative bg-gradient-to-br ${page.color} rounded-xl p-6 border border-white/10`}>
              <div className="absolute top-4 right-4">
                <div className="w-3 h-3 bg-white/20 rounded-full"></div>
              </div>
              <div className="mb-4">
                <h3 className="text-xl font-bold text-white mb-2">{page.title}</h3>
                <p className="text-white/80 text-sm mb-4">{page.description}</p>
              </div>
              <div className="space-y-2">
                {page.sections.map((section, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-white/90 text-sm">
                    <ArrowRight className="w-3 h-3" />
                    <span>{section}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/20">
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-xs">Nivel {page.level}</span>
                  <span className="text-white/60 text-xs">{page.sections.length} secciones</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-gradient-to-r from-purple-600/10 to-indigo-600/10 rounded-xl border border-purple-500/20">
          <h3 className="text-xl font-bold text-white mb-4">🚀 Estrategia SaaS</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-300">
            <div>
              <h4 className="font-semibold text-white mb-2">Funnel SaaS</h4>
              <ul className="space-y-1">
                <li>• Landing → Features → Pricing → Sign Up → Onboarding</li>
                <li>• Freemium model con upsells</li>
                <li>• Product-led growth</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Métricas SaaS</h4>
              <ul className="space-y-1">
                <li>• MRR/ARR growth</li>
                <li>• Churn rate</li>
                <li>• LTV/CAC ratio</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Optimización</h4>
              <ul className="space-y-1">
                <li>• A/B testing en pricing</li>
                <li>• Onboarding optimization</li>
                <li>• Feature adoption</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Análisis Comparativo
const AnalisisComparativo = () => {
  const comparacion = [
    {
      aspecto: "🎯 Enfoque Principal",
      opcion1: "Conversión y ventas directas",
      opcion2: "Educación y experiencia de usuario",
      opcion3: "Plataforma SaaS completa"
    },
    {
      aspecto: "💰 Modelo de Negocio",
      opcion1: "Consultoría + Implementación",
      opcion2: "Educación + Servicios Premium",
      opcion3: "SaaS + Enterprise"
    },
    {
      aspecto: "👥 Audiencia Objetivo",
      opcion1: "Decision makers empresariales",
      opcion2: "Profesionales que aprenden",
      opcion3: "Empresas que escalan"
    },
    {
      aspecto: "📈 Métricas Clave",
      opcion1: "Conversión, ROI, LTV",
      opcion2: "Engagement, tiempo en sitio",
      opcion3: "MRR, Churn, Feature adoption"
    },
    {
      aspecto: "🛠️ Complejidad Técnica",
      opcion1: "Media (landing + páginas)",
      opcion2: "Alta (demos interactivos)",
      opcion3: "Muy alta (plataforma completa)"
    },
    {
      aspecto: "⏱️ Tiempo de Desarrollo",
      opcion1: "2-3 meses",
      opcion2: "4-6 meses",
      opcion3: "8-12 meses"
    }
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            📊 Análisis Comparativo
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Comparación detallada de las tres opciones estratégicas
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full bg-gradient-to-r from-gray-900/50 to-gray-800/50 rounded-xl border border-gray-700">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left p-4 text-white font-semibold">Aspecto</th>
                <th className="text-left p-4 text-white font-semibold">Opción 1: Conversión</th>
                <th className="text-left p-4 text-white font-semibold">Opción 2: Educación</th>
                <th className="text-left p-4 text-white font-semibold">Opción 3: SaaS</th>
              </tr>
            </thead>
            <tbody>
              {comparacion.map((item, index) => (
                <tr key={index} className="border-b border-gray-700/50">
                  <td className="p-4 text-white font-medium">{item.aspecto}</td>
                  <td className="p-4 text-gray-300">{item.opcion1}</td>
                  <td className="p-4 text-gray-300">{item.opcion2}</td>
                  <td className="p-4 text-gray-300">{item.opcion3}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-purple-600/10 to-indigo-600/10 rounded-xl p-6 border border-purple-500/20">
            <h3 className="text-xl font-bold text-white mb-4">🎯 Recomendación: Opción 1</h3>
            <p className="text-gray-300 mb-4">Ideal si quieres resultados rápidos y enfoque en ventas directas.</p>
            <ul className="text-sm text-gray-400 space-y-2">
              <li>✅ Conversión optimizada</li>
              <li>✅ Desarrollo rápido</li>
              <li>✅ ROI inmediato</li>
              <li>⚠️ Menos diferenciación</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-xl p-6 border border-blue-500/20">
            <h3 className="text-xl font-bold text-white mb-4">📚 Recomendación: Opción 2</h3>
            <p className="text-gray-300 mb-4">Perfecta para construir autoridad y comunidad a largo plazo.</p>
            <ul className="text-sm text-gray-400 space-y-2">
              <li>✅ Autoridad en el mercado</li>
              <li>✅ Engagement alto</li>
              <li>✅ Diferenciación clara</li>
              <li>⚠️ Desarrollo más lento</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-green-600/10 to-emerald-600/10 rounded-xl p-6 border border-green-500/20">
            <h3 className="text-xl font-bold text-white mb-4">🚀 Recomendación: Opción 3</h3>
            <p className="text-gray-300 mb-4">La opción más ambiciosa para escalar como plataforma.</p>
            <ul className="text-sm text-gray-400 space-y-2">
              <li>✅ Escalabilidad máxima</li>
              <li>✅ Recurring revenue</li>
              <li>✅ Valor a largo plazo</li>
              <li>⚠️ Inversión inicial alta</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}



// Header Component (reutilizado)
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isContactDropdownOpen, setIsContactDropdownOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 header bg-black/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/home" className="flex items-center space-x-2">
            <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-6 sm:h-8" />
          </Link>
          <nav className="hidden md:flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl shadow-black/20">
            <button className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">
              Soluciones
            </button>
            <button className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">
              Industrias
            </button>
            <button className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">
              Metodología
            </button>
            <button className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">
              Resultados
            </button>
            <div className="relative">
              <button
                onMouseEnter={() => setIsContactDropdownOpen(true)}
                onMouseLeave={() => setIsContactDropdownOpen(false)}
                className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10"
              >
                Contacto
              </button>
              {isContactDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 bg-black/95 backdrop-blur-lg border border-white/10 rounded-xl shadow-2xl transition-all duration-300 ease-out transform origin-top scale-95 opacity-0 animate-in slide-in-from-top-2">
                  <Link href="/contact" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
                    Más Información
                  </Link>
                </div>
              )}
            </div>
          </nav>
          <button className="md:hidden p-2 text-gray-300 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}

// OPCIÓN 1: Layout Centrado con Cards Organizados (Inspirado en Hostinger)
const Opcion1ContactLayout = () => (
  <div className="min-h-screen bg-black pt-20">
    {/* Hero Section */}
    <section className="relative py-20 text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
          ¿Cómo podemos ayudarte?
        </h1>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Conecta con nuestro equipo de expertos en agentes de IA y descubre cómo podemos transformar tu negocio
        </p>
      </div>
    </section>

    {/* Cards de Contacto */}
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

    {/* Información de Contacto */}
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white mb-6">Información de Contacto</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Email</h4>
                  <p className="text-gray-400">contacto@uplabs.ai</p>
                  <p className="text-sm text-gray-500">Respuesta en menos de 24 horas</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Teléfono</h4>
                  <p className="text-gray-400">+591 70000000</p>
                  <p className="text-sm text-gray-500">Lun-Vie 8:00 AM - 6:00 PM</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Oficina</h4>
                  <p className="text-gray-400">Edif. Manzana 40<br />Santa Cruz, Bolivia</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-white mb-6">Envíanos un mensaje</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Nombre" className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors" />
                <input type="email" placeholder="Email" className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors" />
              </div>
              <input type="text" placeholder="Empresa" className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors" />
              <textarea rows={4} placeholder="Cuéntanos sobre tu proyecto..." className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors resize-none"></textarea>
              <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300">
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
)

// OPCIÓN 2: Layout con Secciones Especializadas
const Opcion2ContactLayout = () => (
  <div className="min-h-screen bg-black pt-20">
    {/* Hero Section */}
    <section className="relative py-20 text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
          Conecta con Expertos en IA
        </h1>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Nuestro equipo está listo para ayudarte a implementar la automatización inteligente en tu empresa
        </p>
      </div>
    </section>

    {/* Secciones Especializadas */}
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Columna Izquierda: Servicios */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white mb-8">Nuestros Servicios</h2>
            
            {/* Servicio 1 */}
            <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <Mic className="w-6 h-6 text-purple-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">Agentes de Voz</h3>
                  <p className="text-gray-400 mb-4">Automatización de llamadas y atención telefónica con IA conversacional</p>
                  <button className="text-purple-400 hover:text-purple-300 transition-colors font-medium">
                    Solicitar Demo →
                  </button>
                </div>
              </div>
            </div>

            {/* Servicio 2 */}
            <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">Agentes de Texto</h3>
                  <p className="text-gray-400 mb-4">Chatbots inteligentes para WhatsApp, Telegram y mensajería</p>
                  <button className="text-blue-400 hover:text-blue-300 transition-colors font-medium">
                    Solicitar Demo →
                  </button>
                </div>
              </div>
            </div>

            {/* Servicio 3 */}
            <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-green-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">Agentes Híbridos</h3>
                  <p className="text-gray-400 mb-4">Soluciones combinadas de voz y texto para máxima cobertura</p>
                  <button className="text-green-400 hover:text-green-300 transition-colors font-medium">
                    Solicitar Demo →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Formulario */}
          <div className="bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
            <h2 className="text-3xl font-bold text-white mb-6">Contacta con Nosotros</h2>
            <p className="text-gray-400 mb-8">Cuéntanos sobre tu proyecto y te responderemos en menos de 24 horas</p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Nombre *</label>
                  <input type="text" className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors" placeholder="Tu nombre" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                  <input type="email" className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors" placeholder="tu@email.com" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Empresa</label>
                <input type="text" className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors" placeholder="Nombre de tu empresa" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Tipo de Servicio</label>
                <select className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors">
                  <option value="">Selecciona un servicio</option>
                  <option value="voz">Agentes de Voz</option>
                  <option value="texto">Agentes de Texto</option>
                  <option value="hibrido">Agentes Híbridos</option>
                  <option value="consultoria">Consultoría</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Mensaje *</label>
                <textarea rows={4} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors resize-none" placeholder="Cuéntanos sobre tu proyecto..."></textarea>
              </div>
              
              <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium py-4 px-6 rounded-xl transition-all duration-300">
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>

    {/* Información de Contacto */}
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Email</h3>
            <p className="text-gray-400">contacto@uplabs.ai</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Teléfono</h3>
            <p className="text-gray-400">+591 70000000</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Oficina</h3>
            <p className="text-gray-400">Edif. Manzana 40<br />Santa Cruz, Bolivia</p>
          </div>
        </div>
      </div>
    </section>
  </div>
)

// OPCIÓN 3: Layout Minimalista con Enfoque en Conversión
const Opcion3ContactLayout = () => (
  <div className="min-h-screen bg-black pt-20">
    {/* Hero Section */}
    <section className="relative py-20 text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
          Transforma tu Negocio con IA
        </h1>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Únete a cientos de empresas que ya automatizaron sus procesos con nuestros agentes de IA
        </p>
      </div>
    </section>

    {/* CTA Principal */}
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-3xl p-12 backdrop-blur-sm text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">¿Listo para empezar?</h2>
            <p className="text-gray-400 text-lg mb-8">
              Agenda una consulta gratuita de 30 minutos y descubre cómo nuestros agentes de IA pueden revolucionar tu empresa
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="text-center p-6 bg-white/5 rounded-xl">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Consulta Gratuita</h3>
              <p className="text-gray-400 text-sm">30 minutos de asesoría personalizada</p>
            </div>
            <div className="text-center p-6 bg-white/5 rounded-xl">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bot className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Demo en Vivo</h3>
              <p className="text-gray-400 text-sm">Ve nuestros agentes en acción</p>
            </div>
          </div>
          
          <button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 text-lg">
            Agendar Consulta Gratuita
          </button>
        </div>
      </div>
    </section>

    {/* Formulario Simple */}
    <section className="py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">O envíanos un mensaje</h2>
          
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" placeholder="Nombre" className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors" />
              <input type="email" placeholder="Email" className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors" />
            </div>
            <input type="text" placeholder="Empresa" className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors" />
            <textarea rows={4} placeholder="Cuéntanos sobre tu proyecto..." className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors resize-none"></textarea>
            <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium py-4 px-6 rounded-xl transition-all duration-300">
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </section>

    {/* Información de Contacto */}
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Información de Contacto</h2>
          <p className="text-gray-400">Nuestro equipo está disponible para ayudarte</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl">
            <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Email</h3>
            <p className="text-gray-400">contacto@uplabs.ai</p>
            <p className="text-sm text-gray-500 mt-2">Respuesta en 24h</p>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl">
            <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Teléfono</h3>
            <p className="text-gray-400">+591 70000000</p>
            <p className="text-sm text-gray-500 mt-2">Lun-Vie 8AM-6PM</p>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl">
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
  </div>
)

// EJEMPLO 1: Switch Elegante con Animación de Partículas
const LanguageSwitchElegante = () => {
  const [isEnglish, setIsEnglish] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleToggle = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setIsEnglish(!isEnglish)
      setIsAnimating(false)
    }, 300)
  }

  return (
    <div className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-8 rounded-2xl border border-purple-500/20">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">🌍 Switch Elegante con Partículas</h3>
      
      <div className="relative flex justify-center">
        <div className="relative">
          {/* Partículas animadas */}
          <div className={`absolute inset-0 ${isAnimating ? 'animate-ping' : ''}`}>
            <div className="w-2 h-2 bg-yellow-400 rounded-full absolute top-2 left-4"></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full absolute top-6 right-2"></div>
            <div className="w-2 h-2 bg-green-400 rounded-full absolute bottom-2 left-6"></div>
            <div className="w-2 h-2 bg-pink-400 rounded-full absolute bottom-4 right-4"></div>
          </div>
          
          {/* Switch principal */}
          <button
            onClick={handleToggle}
            className={`relative w-24 h-12 rounded-full transition-all duration-500 ease-in-out transform bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/20 ${
              isEnglish 
                ? 'hover:bg-white/20' 
                : 'hover:bg-white/20'
            } ${isAnimating ? 'scale-110' : 'scale-100'}`}
          >
            {/* Indicador */}
            <div className={`absolute top-1 w-10 h-10 bg-white rounded-full transition-all duration-500 ease-in-out transform ${
              isEnglish ? 'translate-x-12' : 'translate-x-1'
            } shadow-lg`}>
              <div className="flex items-center justify-center h-full">
                {isEnglish ? (
                  <span className="text-blue-600 font-bold text-sm">EN</span>
                ) : (
                  <span className="text-green-600 font-bold text-sm">ES</span>
                )}
              </div>
            </div>
            
            {/* Iconos de fondo */}
            <div className="absolute inset-0 flex items-center justify-between px-2">
              <Globe className={`w-5 h-5 transition-all duration-500 ${isEnglish ? 'text-white opacity-100' : 'text-white opacity-50'}`} />
              <Languages className={`w-5 h-5 transition-all duration-500 ${isEnglish ? 'text-white opacity-50' : 'text-white opacity-100'}`} />
            </div>
          </button>
        </div>
      </div>
      
      <div className="text-center mt-6">
        <p className="text-white font-medium">
          {isEnglish ? 'English - Active' : 'Español - Activo'}
        </p>
        <p className="text-gray-300 text-sm mt-2">
          {isEnglish ? 'Detected: United States' : 'Detectado: Bolivia'}
        </p>
      </div>
    </div>
  )
}

// EJEMPLO 2: Selector 3D con Efectos de Cristal
const LanguageSelector3D = () => {
  const [selectedLang, setSelectedLang] = useState('es')
  const [isOpen, setIsOpen] = useState(false)

  const languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸', region: 'Bolivia' },
    { code: 'en', name: 'English', flag: '🇺🇸', region: 'United States' }
  ]

  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8 rounded-2xl border border-purple-500/30 backdrop-blur-xl">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">💎 Selector 3D con Cristal</h3>
      
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 flex items-center justify-between text-white hover:bg-white/20 transition-all duration-300 group"
        >
          <div className="flex items-center space-x-3">
            <div className="text-2xl">
              {languages.find(lang => lang.code === selectedLang)?.flag}
            </div>
            <div className="text-left">
              <div className="font-semibold">
                {languages.find(lang => lang.code === selectedLang)?.name}
              </div>
              <div className="text-sm text-gray-300">
                {languages.find(lang => lang.code === selectedLang)?.region}
              </div>
            </div>
          </div>
          <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden z-50">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setSelectedLang(lang.code)
                  setIsOpen(false)
                }}
                className={`w-full p-4 flex items-center space-x-3 text-left hover:bg-white/20 transition-all duration-200 ${
                  selectedLang === lang.code ? 'bg-purple-500/30' : ''
                }`}
              >
                <div className="text-2xl">{lang.flag}</div>
                <div className="flex-1">
                  <div className="font-semibold text-white">{lang.name}</div>
                  <div className="text-sm text-gray-300">{lang.region}</div>
                </div>
                {selectedLang === lang.code && (
                  <Check className="w-5 h-5 text-green-400" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
      
      <div className="mt-6 text-center">
        <div className="inline-flex items-center space-x-2 bg-purple-500/20 px-4 py-2 rounded-full">
          <Sparkles className="w-4 h-4 text-purple-300" />
          <span className="text-purple-300 text-sm font-medium">
            Auto-detected: {selectedLang === 'es' ? 'Bolivia' : 'United States'}
          </span>
        </div>
      </div>
    </div>
  )
}

// EJEMPLO 3: Toggle Circular con Efectos de Luz
const LanguageToggleCircular = () => {
  const [isEnglish, setIsEnglish] = useState(false)

  return (
    <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 p-8 rounded-2xl border border-blue-500/20">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">⚡ Toggle Circular con Luz</h3>
      
      <div className="flex justify-center">
        <div className="relative">
          {/* Anillo de luz */}
          <div className={`absolute inset-0 rounded-full transition-all duration-500 ${
            isEnglish 
              ? 'bg-gradient-to-r from-blue-400 to-purple-500 blur-xl opacity-50' 
              : 'bg-gradient-to-r from-green-400 to-emerald-500 blur-xl opacity-50'
          }`}></div>
          
          {/* Toggle principal */}
          <button
            onClick={() => setIsEnglish(!isEnglish)}
            className={`relative w-20 h-20 rounded-full transition-all duration-500 ease-in-out transform hover:scale-110 ${
              isEnglish 
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/50' 
                : 'bg-gradient-to-r from-green-500 to-emerald-600 shadow-lg shadow-green-500/50'
            }`}
          >
            <div className="absolute inset-2 rounded-full bg-white/20 backdrop-blur-sm"></div>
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
          </button>
        </div>
      </div>
      
      <div className="text-center mt-6">
        <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full">
          <Zap className="w-4 h-4 text-yellow-400" />
          <span className="text-white font-medium">
            {isEnglish ? 'English Mode' : 'Modo Español'}
          </span>
        </div>
      </div>
    </div>
  )
}

// EJEMPLO 4: Selector de Tarjetas Premium
const LanguageCardSelector = () => {
  const [selectedLang, setSelectedLang] = useState('es')

  const languages = [
    {
      code: 'es',
      name: 'Español',
      flag: '🇪🇸',
      region: 'Bolivia',
      description: 'Idioma principal de Latinoamérica',
      color: 'from-green-500 to-emerald-600'
    },
    {
      code: 'en',
      name: 'English',
      flag: '🇺🇸',
      region: 'United States',
      description: 'Global business language',
      color: 'from-blue-500 to-purple-600'
    }
  ]

  return (
    <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 p-8 rounded-2xl border border-indigo-500/20">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">🃏 Selector de Tarjetas Premium</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setSelectedLang(lang.code)}
            className={`relative group transition-all duration-500 transform hover:scale-105 ${
              selectedLang === lang.code ? 'scale-105' : 'scale-100'
            }`}
          >
            {/* Efecto de brillo */}
            <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${lang.color} opacity-20 blur-xl transition-all duration-500 ${
              selectedLang === lang.code ? 'opacity-40' : 'opacity-0'
            }`}></div>
            
            {/* Tarjeta principal */}
            <div className={`relative bg-white/10 backdrop-blur-md border rounded-xl p-6 transition-all duration-500 ${
              selectedLang === lang.code 
                ? 'border-white/50 shadow-lg shadow-white/20' 
                : 'border-white/20 hover:border-white/40'
            }`}>
              <div className="flex items-center space-x-4">
                <div className="text-4xl">{lang.flag}</div>
                <div className="flex-1 text-left">
                  <h4 className="text-xl font-bold text-white">{lang.name}</h4>
                  <p className="text-gray-300 text-sm">{lang.region}</p>
                  <p className="text-gray-400 text-xs mt-1">{lang.description}</p>
                </div>
                {selectedLang === lang.code && (
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
              
              {/* Indicador de detección automática */}
              <div className="mt-4 flex items-center space-x-2">
                <Star className="w-4 h-4 text-yellow-400" />
                <span className="text-xs text-gray-300">
                  {lang.code === 'es' ? 'Auto-detected: Bolivia' : 'Auto-detected: United States'}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
      
      <div className="text-center mt-6">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-full">
          <Globe className="w-5 h-5 text-white" />
          <span className="text-white font-semibold">
            {selectedLang === 'es' ? 'Español Seleccionado' : 'English Selected'}
          </span>
        </div>
      </div>
    </div>
  )
}

// EJEMPLO 5: Switch Minimalista con Animaciones Avanzadas
const LanguageSwitchMinimalista = () => {
  const [isEnglish, setIsEnglish] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="bg-gradient-to-br from-zinc-900 via-gray-900 to-zinc-900 p-8 rounded-2xl border border-gray-500/20">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">✨ Switch Minimalista Premium</h3>
      
      <div className="flex justify-center">
        <div className="relative">
          {/* Switch principal */}
          <button
            onClick={() => setIsEnglish(!isEnglish)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`relative w-16 h-8 rounded-full transition-all duration-700 ease-in-out ${
              isEnglish 
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600' 
                : 'bg-gradient-to-r from-emerald-600 to-green-600'
            } ${isHovered ? 'shadow-lg shadow-white/20' : ''}`}
          >
            {/* Indicador */}
            <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all duration-700 ease-in-out transform ${
              isEnglish ? 'translate-x-8' : 'translate-x-0'
            } ${isHovered ? 'scale-110' : 'scale-100'}`}>
              <div className="flex items-center justify-center h-full">
                <div className={`w-3 h-3 rounded-full transition-all duration-500 ${
                  isEnglish ? 'bg-blue-600' : 'bg-green-600'
                }`}></div>
              </div>
            </div>
            
            {/* Texto del idioma */}
            <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
              isEnglish ? 'opacity-100' : 'opacity-0'
            }`}>
              <span className="text-white text-xs font-bold">EN</span>
            </div>
            <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
              isEnglish ? 'opacity-0' : 'opacity-100'
            }`}>
              <span className="text-white text-xs font-bold">ES</span>
            </div>
          </button>
        </div>
      </div>
      
      <div className="text-center mt-6 space-y-2">
        <p className="text-white font-medium">
          {isEnglish ? 'English' : 'Español'}
        </p>
        <div className="flex items-center justify-center space-x-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-gray-400 text-sm">
            {isEnglish ? 'Detected: US Region' : 'Detectado: Región Bolivia'}
          </span>
        </div>
      </div>
    </div>
  )
}

// COMPONENTE DE NAVEGACIÓN CON ESTILO VISUAL
const NavigationComponent = () => {
  const [isContactDropdownOpen, setIsContactDropdownOpen] = useState(false)
  
  const scrollToSection = (sectionId: string) => {
    console.log(`Scrolling to section: ${sectionId}`)
    // Simulación de scroll para demostración
  }

  return (
    <div className="bg-black/50 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">🧭 Componente de Navegación</h3>
      <p className="text-gray-400 text-center mb-8">Estilo visual del header para implementación</p>
      
      <div className="flex justify-center">
        <nav className="hidden lg:flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl shadow-black/20">
          <button 
            onClick={() => scrollToSection('metodologia')} 
            className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10"
          >
            Metodología
          </button>
          <button 
            onClick={() => scrollToSection('soluciones')} 
            className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10"
          >
            Soluciones
          </button>
          <button 
            onClick={() => scrollToSection('agentes')} 
            className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10"
          >
            Agentes
          </button>
          <button 
            onClick={() => scrollToSection('ventajas')} 
            className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10"
          >
            Ventajas
          </button>
          <button 
            onClick={() => scrollToSection('resultados')} 
            className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10"
          >
            Resultados
          </button>
          <div className="relative">
            <button 
              onMouseEnter={() => setIsContactDropdownOpen(true)}
              onMouseLeave={() => setIsContactDropdownOpen(false)}
              className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10"
            >
              Contacto
            </button>
            
            {/* Dropdown Menu */}
            <div 
              onMouseEnter={() => setIsContactDropdownOpen(true)}
              onMouseLeave={() => setIsContactDropdownOpen(false)}
              className={`absolute top-full left-0 mt-2 bg-black/95 backdrop-blur-lg border border-white/10 rounded-xl shadow-2xl transition-all duration-300 ease-out transform ${
                isContactDropdownOpen 
                  ? 'opacity-100 visible translate-y-0 scale-100' 
                  : 'opacity-0 invisible -translate-y-2 scale-95'
              }`}
            >
              <div className="py-2 px-1">
                <button 
                  onClick={() => scrollToSection('contacto')}
                  className="block w-full text-left px-3 py-2 text-sm font-light text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                >
                  Más Información
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-400">
          Este componente incluye:
        </p>
        <ul className="text-sm text-gray-300 mt-2 space-y-1">
          <li>• Navegación con backdrop blur y bordes sutiles</li>
          <li>• Efectos hover con scale y transiciones suaves</li>
          <li>• Dropdown con animación accordion</li>
          <li>• Diseño responsive y premium</li>
          <li>• Integración con scroll suave a secciones</li>
        </ul>
      </div>
    </div>
  )
}

export default function Pruebas2Page() {
  return (
    <div className="min-h-screen bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">🌍 Componentes de Idioma Premium</h1>
          <p className="text-xl text-gray-400">5 ejemplos creativos para selección de idioma</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <LanguageSwitchElegante />
          <LanguageSelector3D />
          <LanguageToggleCircular />
          <LanguageCardSelector />
          <div className="lg:col-span-2">
            <LanguageSwitchMinimalista />
          </div>
        </div>
        
        {/* Nuevo componente de navegación */}
        <div className="mt-16">
          <NavigationComponent />
        </div>
      </div>
    </div>
  )
} 