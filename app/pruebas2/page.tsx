'use client'

import React from "react"
import { useState } from 'react'
import { ParallaxProvider } from 'react-scroll-parallax'
import Link from 'next/link'
import { 
  ArrowRight,
  Sparkles,
  ScrollText,
  Plug,
  HeartPulse,
  FileAudio,
  Mic,
  MessageSquare,
  Zap,
  Database,
  BarChart3,
  PhoneCall,
  FileText,
  Workflow,
  Users,
  CheckCircle,
  Bot,
  Mail,
  Phone,
  MapPin,
  Target,
  Star,
  Globe,
  Lightbulb,
  Cog,
  Headphones,
  Smartphone,
  Monitor,
  Lock,
  Award,
  BookOpen,
  HelpCircle,
  ExternalLink,
  Linkedin,
  Twitter,
  Clock,
  ShieldCheck,
  Languages,
  ChevronDown,
  Check,
  Sun,
  Moon,
  Building2,
  Shield
} from "lucide-react"
import { FeatureCards } from "./components/FeatureCards"

// OPCIÓN 1: MAPA ORIENTADO A CONVERSIÓN Y FUNNEL DE VENTAS
const Opcion1 = () => {
  const pages = [
    {
      level: 1,
      title: "🏠 Home / Landing",
      description: "Página principal con hero, CTA y funnel de conversión",
      sections: ["Hero con CTA", "Metodología", "Soluciones", "Ventajas", "Agentes IA", "Resultados", "Industrias", "Formulario"],
      color: "bg-gradient-to-br from-purple-600 to-indigo-600"
    },
    {
      level: 2,
      title: "🎯 Soluciones por Industria",
      description: "Páginas específicas por sector con casos de uso",
      sections: ["Banca", "Salud", "Inmobiliaria", "E-commerce", "Educación", "Logística"],
      color: "bg-gradient-to-br from-blue-600 to-cyan-600"
    },
    {
      level: 2,
      title: "🤖 Agentes IA",
      description: "Páginas detalladas de cada tipo de agente",
      sections: ["Agentes de Voz", "Agentes de Texto", "Agentes Híbridos", "Comparativa"],
      color: "bg-gradient-to-br from-green-600 to-emerald-600"
    },
    {
      level: 2,
      title: "📊 Resultados & Casos de Éxito",
      description: "Métricas, testimonios y casos reales",
      sections: ["Dashboard de Resultados", "Testimonios", "Casos de Estudio", "ROI Calculator"],
      color: "bg-gradient-to-br from-orange-600 to-red-600"
    },
    {
      level: 3,
      title: "💼 Recursos Empresariales",
      description: "Contenido educativo y recursos",
      sections: ["Blog", "Guías", "Webinars", "Whitepapers", "Checklists"],
      color: "bg-gradient-to-br from-indigo-600 to-purple-600"
    },
    {
      level: 3,
      title: "🛠️ Herramientas",
      description: "Herramientas gratuitas y demos",
      sections: ["Demo Agente Voz", "Demo Agente Texto", "Calculadora ROI", "Auditoría Gratuita"],
      color: "bg-gradient-to-br from-teal-600 to-green-600"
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

// PROPUESTAS: Agentes IA (5 variantes)
const PropuestaAgentes1 = () => (
  <section className="py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-10">
        <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-project-violet300 to-project-indigo600 bg-clip-text text-transparent">Propuesta 1 · 3 Cards Premium</h3>
        <p className="text-project-slate300 mt-2">Voz, Texto e Híbridos con bullets y CTA</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {title:'Agentes de Voz', icon:<Mic className='h-8 w-8 text-project-violet300'/>, glowFrom:'from-project-royal600/10', glowTo:'to-project-royal600/5', cta:'Probar Voz'},
          {title:'Agentes de Texto', icon:<MessageSquare className='h-8 w-8 text-projectTertiary-6'/>, glowFrom:'from-projectTertiary-6/10', glowTo:'to-projectTertiary-6/5', cta:'Probar Texto'},
          {title:'Agentes Híbridos', icon:<Zap className='h-8 w-8 text-project-emerald400'/>, glowFrom:'from-project-emerald400/10', glowTo:'to-project-emerald400/5', cta:'Probar Híbrido'}
        ].map((c)=> (
          <div key={c.title} className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:scale-105 overflow-hidden">
            <div className={`absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br ${c.glowFrom} ${c.glowTo} blur-3xl transition-all duration-700 group-hover:scale-150`}></div>
            <div className="relative z-10">
              <div className="mb-6 inline-block bg-white/10 p-4 rounded-xl transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">{c.icon}</div>
              <h4 className="text-2xl font-semibold text-white mb-3">{c.title}</h4>
              <p className="text-gray-400 leading-relaxed mb-6">Automatización conversacional multicanal con handoff humano cuando es necesario.</p>
              <div className="space-y-3">
                {[
                  {label:'Guiones adaptativos', icon:<ScrollText className='h-5 w-5 text-project-violet300'/>},
                  {label:'Integraciones nativas', icon:<Plug className='h-5 w-5 text-projectTertiary-6'/>},
                  {label:'Analytics y grabaciones', icon:<FileText className='h-5 w-5 text-project-emerald400'/>},
                ].map((f)=> (
                  <div key={f.label} className="flex items-center gap-3">
                    {f.icon}
                    <span className="text-gray-300">{f.label}</span>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 bg-gradient-to-r from-project-royal600 to-project-indigo600 hover:opacity-90 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300">{c.cta}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const PropuestaAgentes2 = () => (
  <section className="py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-10">
        <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-project-indigo600 to-project-cyan300 bg-clip-text text-transparent">Propuesta 2 · 6 Cards Compactas</h3>
        <p className="text-project-slate300 mt-2">Seis módulos claros; dos filas en grid</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 6 cards con colores por categoría */}
        <div className="contents">
          <div className="group relative bg-gradient-to-br from-project-royal600/10 to-project-royal600/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/20 overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="inline-flex items-center justify-center bg-white/10 p-3 rounded-lg">
                <Mic className='h-6 w-6 text-project-violet300'/>
              </div>
              <div className="flex-1">
                <h5 className="text-lg font-semibold text-white mb-1">Voz</h5>
                <p className="text-gray-400 text-sm">Guiones adaptativos y handoff humano.</p>
              </div>
            </div>
          </div>
          <div className="group relative bg-gradient-to-br from-projectTertiary-6/10 to-projectTertiary-6/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/20 overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="inline-flex items-center justify-center bg-white/10 p-3 rounded-lg">
                <MessageSquare className='h-6 w-6 text-projectTertiary-6'/>
              </div>
              <div className="flex-1">
                <h5 className="text-lg font-semibold text-white mb-1">Texto</h5>
                <p className="text-gray-400 text-sm">Chat omnicanal con memoria.</p>
              </div>
            </div>
          </div>
          <div className="group relative bg-gradient-to-br from-project-emerald400/10 to-project-emerald400/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/20 overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="inline-flex items-center justify-center bg-white/10 p-3 rounded-lg">
                <Zap className='h-6 w-6 text-project-emerald400'/>
              </div>
              <div className="flex-1">
                <h5 className="text-lg font-semibold text-white mb-1">Híbrido</h5>
                <p className="text-gray-400 text-sm">Voz + Texto según el contexto.</p>
              </div>
            </div>
          </div>
          <div className="group relative bg-gradient-to-br from-project-royal600/10 to-project-royal600/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/20 overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="inline-flex items-center justify-center bg-white/10 p-3 rounded-lg">
                <Plug className='h-6 w-6 text-project-violet300'/>
              </div>
              <div className="flex-1">
                <h5 className="text-lg font-semibold text-white mb-1">Integraciones</h5>
                <p className="text-gray-400 text-sm">APIs y middlewares conectados.</p>
              </div>
            </div>
          </div>
          <div className="group relative bg-gradient-to-br from-projectTertiary-6/10 to-projectTertiary-6/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/20 overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="inline-flex items-center justify-center bg-white/10 p-3 rounded-lg">
                <Database className='h-6 w-6 text-projectTertiary-6'/>
              </div>
              <div className="flex-1">
                <h5 className="text-lg font-semibold text-white mb-1">Datos en tiempo real</h5>
                <p className="text-gray-400 text-sm">Consulta de fuentes vivas.</p>
              </div>
            </div>
          </div>
          <div className="group relative bg-gradient-to-br from-project-emerald400/10 to-project-emerald400/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/20 overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="inline-flex items-center justify-center bg-white/10 p-3 rounded-lg">
                <BarChart3 className='h-6 w-6 text-project-emerald400'/>
              </div>
              <div className="flex-1">
                <h5 className="text-lg font-semibold text-white mb-1">Analytics</h5>
                <p className="text-gray-400 text-sm">KPIs y paneles de rendimiento.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

const PropuestaAgentes3 = () => (
  <section className="py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-10">
        <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-project-emerald400 to-project-royal600 bg-clip-text text-transparent">Propuesta 3 · Grid Asimétrico (1 grande + 2 medias + 3 pequeñas)</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <div className="md:col-span-3 row-span-2 group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:bg-white/10 transition-all">
          <div className="mb-6 inline-block bg-white/10 p-4 rounded-xl"><Mic className="h-8 w-8 text-project-violet300"/></div>
          <h4 className="text-2xl font-semibold text-white mb-2">Agentes de Voz</h4>
          <p className="text-gray-400">Llamadas, handoff humano y grabaciones.</p>
        </div>
        <div className="md:col-span-3 group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
          <div className="mb-4 inline-block bg-white/10 p-3 rounded-xl"><MessageSquare className="h-7 w-7 text-projectTertiary-6"/></div>
          <h5 className="text-xl font-semibold text-white mb-1">Agentes de Texto</h5>
          <p className="text-gray-400 text-sm">Chat omnicanal con memoria.</p>
        </div>
        <div className="md:col-span-3 group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
          <div className="mb-4 inline-block bg-white/10 p-3 rounded-xl"><Zap className="h-7 w-7 text-project-emerald400"/></div>
          <h5 className="text-xl font-semibold text-white mb-1">Agentes Híbridos</h5>
          <p className="text-gray-400 text-sm">Voz + Texto según el contexto.</p>
        </div>
        {[
          {t:'Integraciones', i:<Plug className='h-6 w-6 text-project-violet300'/>},
          {t:'Datos en Vivo', i:<Database className='h-6 w-6 text-projectTertiary-6'/>},
          {t:'Analytics', i:<BarChart3 className='h-6 w-6 text-project-emerald400'/>},
        ].map((c)=> (
          <div key={c.t} className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl p-6 backdrop-blur-sm flex items-center gap-3">
            <div className="bg-white/10 p-3 rounded-lg">{c.i}</div>
            <div className="text-white font-medium">{c.t}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const PropuestaAgentes4 = () => (
  <section className="py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-10">
        <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-project-royal600 to-project-violet300 bg-clip-text text-transparent">Propuesta 4 · 3 Cards Horizontales</h3>
      </div>
      <div className="space-y-6">
        {[
          {t:'Agentes de Voz', i:<Mic className='h-7 w-7 text-project-violet300'/>},
          {t:'Agentes de Texto', i:<MessageSquare className='h-7 w-7 text-projectTertiary-6'/>},
          {t:'Agentes Híbridos', i:<Zap className='h-7 w-7 text-project-emerald400'/>},
        ].map((c)=> (
          <div key={c.t} className="group relative bg-gradient-to-r from-white/5 to-white/3 border border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all hover:bg-white/10">
            <div className="flex items-center gap-5">
              <div className="bg-white/10 p-4 rounded-xl">{c.i}</div>
              <div className="flex-1">
                <h5 className="text-xl font-semibold text-white mb-1">{c.t}</h5>
                <p className="text-gray-400 text-sm">Descripción corta con beneficios claves.</p>
              </div>
              <button className="bg-gradient-to-r from-project-royal600 to-project-indigo600 hover:opacity-90 text-white text-sm px-4 py-2 rounded-lg">Ver más</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const PropuestaAgentes5 = () => (
  <section className="py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-10">
        <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-projectTertiary-6 to-project-emerald400 bg-clip-text text-transparent">Propuesta 5 · Tabs (3 por pestaña)</h3>
        <p className="text-project-slate300 mt-2">Cambia entre Voz / Texto / Híbrido</p>
      </div>
      <AgentesTabs />
    </div>
  </section>
)

const AgentesTabs = () => {
  const tabs = ['Voz','Texto','Híbrido']
  const [active, setActive] = useState('Voz')
  const content: Record<string, {title:string, icon: JSX.Element, accentFrom: string, accentTo: string}[]> = {
    'Voz': [
      {title:'Clonación de voz', icon:<Mic className='h-7 w-7 text-project-violet300'/>, accentFrom:'from-project-royal600/10', accentTo:'to-project-royal600/5'},
      {title:'Central telefónica', icon:<PhoneCall className='h-7 w-7 text-project-violet300'/>, accentFrom:'from-project-royal600/10', accentTo:'to-project-royal600/5'},
      {title:'Guiones adaptativos', icon:<ScrollText className='h-7 w-7 text-project-violet300'/>, accentFrom:'from-project-royal600/10', accentTo:'to-project-royal600/5'}
    ],
    'Texto': [
      {title:'WhatsApp / Telegram', icon:<MessageSquare className='h-7 w-7 text-projectTertiary-6'/>, accentFrom:'from-projectTertiary-6/10', accentTo:'to-projectTertiary-6/5'},
      {title:'Integraciones API', icon:<Plug className='h-7 w-7 text-projectTertiary-6'/>, accentFrom:'from-projectTertiary-6/10', accentTo:'to-projectTertiary-6/5'},
      {title:'Analytics', icon:<BarChart3 className='h-7 w-7 text-projectTertiary-6'/>, accentFrom:'from-projectTertiary-6/10', accentTo:'to-projectTertiary-6/5'}
    ],
    'Híbrido': [
      {title:'Orquestación', icon:<Workflow className='h-7 w-7 text-project-emerald400'/>, accentFrom:'from-project-emerald400/10', accentTo:'to-project-emerald400/5'},
      {title:'Sentimiento', icon:<HeartPulse className='h-7 w-7 text-project-emerald400'/>, accentFrom:'from-project-emerald400/10', accentTo:'to-project-emerald400/5'},
      {title:'Grabaciones', icon:<FileAudio className='h-7 w-7 text-project-emerald400'/>, accentFrom:'from-project-emerald400/10', accentTo:'to-project-emerald400/5'}
    ]
  }
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
        {tabs.map(t => (
          <button key={t} onClick={()=>setActive(t)} className={`px-4 py-2 rounded-xl text-sm transition-all ${active===t ? 'bg-gradient-to-r from-project-royal600 to-project-indigo600 text-white' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}>{t}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {content[active].map((c)=> (
          <div key={c.title} className={`group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl p-6 backdrop-blur-sm transition-all hover:bg-white/10`}>
            <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${c.accentFrom} ${c.accentTo} blur-3xl`}></div>
            <div className="relative z-10">
              <div className="mb-4 inline-block bg-white/10 p-3 rounded-lg">{c.icon}</div>
              <h6 className="text-lg font-semibold text-white">{c.title}</h6>
            </div>
          </div>
        ))}
      </div>
    </div>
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
          <div className="relative flex items-center" onMouseLeave={() => setIsContactDropdownOpen(false)}>
            <button className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">
              Soluciones
            </button>
            <button
              aria-label="Abrir Soluciones"
              className="px-2 py-2 rounded-xl transition-colores text-gray-300 hover:text-white hover:bg-white/10"
              type="button"
              onMouseEnter={() => { setIsContactDropdownOpen(true) }}
            >
              <ChevronDown className="h-4 w-4 opacity-70" />
            </button>
          </div>
        </nav>
      </div>
    </div>
  )
}

export default function Pruebas2Page() {
  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header previews (simple) */}
      <div className="space-y-10 pt-4">
        <div>
          <h2 className="text-center text-xl font-semibold mb-2">Header Demo</h2>
          <NavigationComponent />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 mt-14">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">🌍 Componentes de Idioma Premium</h1>
          <p className="text-xl text-gray-400">5 ejemplos creativos para selección de idioma</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <LanguageSwitchElegante />
          <LanguageSelector3D />
          
          <div className="lg:col-span-2">
            <LanguageSwitchMinimalista />
          </div>
        </div>
        
        {/* Nuevo componente de navegación */}
        <div className="mt-16">
          <NavigationComponent />
        </div>

        {/* Opciones de Mega Menú estilo Hostinger (comentadas hasta reintroducir componentes) */}
        {/* (Sección deshabilitada temporalmente) */}

        {/* Propuestas de Agentes IA */}
        <div className="mt-20 space-y-16">
          <PropuestaAgentes1 />
          <PropuestaAgentes2 />
          <PropuestaAgentes3 />
          <PropuestaAgentes4 />
          <PropuestaAgentes5 />
        </div>
      </div>
    </div>
  )
}