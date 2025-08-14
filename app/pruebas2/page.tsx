'use client'

import React from "react"
import Link from 'next/link'
import { 
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Youtube,
  Github,
  Globe,
  Shield,
  Award,
  Users,
  Zap,
  Bot,
  MessageSquare,
  Mic,
  Database,
  BarChart3,
  Settings,
  HelpCircle,
  FileText,
  Calendar,
  Star,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Heart,
  Sparkles
} from "lucide-react"

// Footer 1: Minimalista Premium con Gradientes
const Footer1 = () => (
  <footer className="bg-gradient-to-br from-gray-900 via-black to-gray-900 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Logo y Descripción */}
        <div>
          <div className="flex items-center space-x-3 mb-6">
            <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-8" />
            <div>
              <div className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                UPLABS AI
              </div>
            </div>
          </div>
          <p className="text-gray-400 mb-6 max-w-md">
            Automatizamos procesos de generación de leads, atención al cliente y optimización operativa mediante agentes de voz y texto impulsados por IA.
          </p>
        </div>

        {/* Contacto */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contacto</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-gray-400">
              <Mail className="w-4 h-4 text-purple-400" />
              <span className="hover:text-white transition-colors">contacto@uplabs.ai</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400">
              <MapPin className="w-4 h-4 text-green-400" />
              <span className="hover:text-white transition-colors">Nueva York, EE. UU.</span>
            </li>
          </ul>
          
          <div className="flex space-x-4 mt-6">
            <a href="#" className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/30">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 mt-12 pt-8 text-center">
        <p className="text-gray-400 text-sm">
          © 2024 UPLABS AI. Todos los derechos reservados.
        </p>
      </div>
    </div>
  </footer>
)

// Footer 2: Moderno con Cards y Estadísticas
const Footer2 = () => (
  <footer className="bg-black border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Logo y Descripción */}
        <div>
          <div className="flex items-center space-x-3 mb-6">
            <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-8" />
            <div>
              <div className="text-xl font-bold text-white">UPLABS AI</div>
            </div>
          </div>
          <p className="text-gray-400 mb-6">
            Automatizamos procesos de generación de leads, atención al cliente y optimización operativa mediante agentes de voz y texto impulsados por IA.
          </p>
        </div>

        {/* Contacto */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contacto</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-gray-400">
              <Mail className="w-4 h-4 text-purple-400" />
              <span className="hover:text-white transition-colors">contacto@uplabs.ai</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400">
              <MapPin className="w-4 h-4 text-green-400" />
              <span className="hover:text-white transition-colors">Nueva York, EE. UU.</span>
            </li>
          </ul>
          
          <div className="flex space-x-3 mt-6">
            <a href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/20 transition-all duration-300">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/20 transition-all duration-300">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-8 text-center">
        <p className="text-gray-400 text-sm">
          © 2024 UPLABS AI. Todos los derechos reservados.
        </p>
      </div>
    </div>
  </footer>
)

// Footer 3: Glassmorphism con Efectos de Luz
const Footer3 = () => (
  <footer className="relative bg-black/50 backdrop-blur-xl border-t border-white/10 overflow-hidden">
    {/* Efectos de luz de fondo */}
    <div className="absolute inset-0">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
    </div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Columna Principal */}
        <div>
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30">
              <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                UPLABS AI
              </div>
            </div>
          </div>
          
          <p className="text-gray-300 mb-8 max-w-lg leading-relaxed">
            Automatizamos procesos de generación de leads, atención al cliente y optimización operativa mediante agentes de voz y texto impulsados por IA.
          </p>
        </div>

        {/* Columna de Contacto */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-6">Contacto</h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <Mail className="w-5 h-5 text-purple-400" />
              <div>
                <div className="text-white text-sm font-medium">Email</div>
                <div className="text-gray-400 text-sm">contacto@uplabs.ai</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <MapPin className="w-5 h-5 text-green-400" />
              <div>
                <div className="text-white text-sm font-medium">Oficina</div>
                <div className="text-gray-400 text-sm">Nueva York, EE. UU.</div>
              </div>
            </div>
          </div>

          <div className="flex space-x-4 mt-6">
            <a href="#" className="group relative w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-110 hover:bg-white/20">
              <Linkedin className="w-5 h-5" />
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </a>
            <a href="#" className="group relative w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-110 hover:bg-white/20">
              <Instagram className="w-5 h-5" />
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 mt-12 pt-8 text-center">
        <p className="text-gray-400 text-sm">
          © 2024 UPLABS AI. Todos los derechos reservados.
        </p>
      </div>
    </div>
  </footer>
)

// Footer 4: Futurista con Animaciones
const Footer4 = () => (
  <footer className="bg-black border-t border-white/10 relative overflow-hidden">
    {/* Líneas animadas de fondo */}
    <div className="absolute inset-0 opacity-20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-pulse"></div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Logo y Descripción */}
        <div>
          <div className="flex items-center space-x-3 mb-6">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30 animate-pulse">
                <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-6" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-ping"></div>
            </div>
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                UPLABS AI
              </div>
              <div className="text-sm text-gray-400 flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-yellow-400" />
                AI Agents Platform
              </div>
            </div>
          </div>
          
          <p className="text-gray-400 mb-6 max-w-md">
            Automatizamos procesos de generación de leads, atención al cliente y optimización operativa mediante agentes de voz y texto impulsados por IA.
          </p>
        </div>

        {/* Contacto */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contacto</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-gray-400">
              <Mail className="w-4 h-4 text-purple-400" />
              <span className="hover:text-white transition-colors">contacto@uplabs.ai</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400">
              <MapPin className="w-4 h-4 text-green-400" />
              <span className="hover:text-white transition-colors">Nueva York, EE. UU.</span>
            </li>
          </ul>

          <div className="flex space-x-3 mt-6">
            <a href="#" className="group relative w-11 h-11 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30">
              <Linkedin className="w-4 h-4" />
              <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
            <a href="#" className="group relative w-11 h-11 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/30">
              <Instagram className="w-4 h-4" />
              <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 mt-12 pt-8 text-center">
        <p className="text-gray-400 text-sm">
          © 2024 UPLABS AI. Todos los derechos reservados.
        </p>
      </div>
    </div>
  </footer>
)

// Footer 5: Elegante con Newsletter
const Footer5 = () => (
  <footer className="bg-gradient-to-br from-gray-900 via-black to-gray-900 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Columna Principal */}
        <div>
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30">
              <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                UPLABS AI
              </div>
            </div>
          </div>
          
          <p className="text-gray-400 mb-6 max-w-lg">
            Automatizamos procesos de generación de leads, atención al cliente y optimización operativa mediante agentes de voz y texto impulsados por IA.
          </p>

          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/20 transition-all duration-300">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/20 transition-all duration-300">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Contacto */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-6">Contacto</h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <Mail className="w-5 h-5 text-purple-400" />
              <div>
                <div className="text-white text-sm font-medium">Email</div>
                <div className="text-gray-400 text-sm">contacto@uplabs.ai</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <MapPin className="w-5 h-5 text-green-400" />
              <div>
                <div className="text-white text-sm font-medium">Oficina</div>
                <div className="text-gray-400 text-sm">Nueva York, EE. UU.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 mt-12 pt-8 text-center">
        <p className="text-gray-400 text-sm">
          © 2024 UPLABS AI. Todos los derechos reservados.
        </p>
      </div>
    </div>
  </footer>
)

export default function Pruebas2Page() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">🦶 Ejemplos de Footer</h1>
          <p className="text-xl text-gray-400">5 diseños diferentes con enfoque en UX/UI</p>
        </div>

        <div className="space-y-20">
          {/* Footer 1 */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 text-center">1. Minimalista Premium con Gradientes</h2>
            <p className="text-gray-400 text-center mb-8">Diseño limpio con gradientes sutiles y efectos hover elegantes</p>
            <Footer1 />
          </div>

          {/* Footer 2 */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 text-center">2. Moderno con Cards y Estadísticas</h2>
            <p className="text-gray-400 text-center mb-8">Incluye métricas destacadas y organización clara por categorías</p>
            <Footer2 />
          </div>

          {/* Footer 3 */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 text-center">3. Glassmorphism con Efectos de Luz</h2>
            <p className="text-gray-400 text-center mb-8">Efectos de cristal con partículas de luz y backdrop blur</p>
            <Footer3 />
          </div>

          {/* Footer 4 */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 text-center">4. Futurista con Animaciones</h2>
            <p className="text-gray-400 text-center mb-8">Diseño futurista con animaciones sutiles y efectos de luz</p>
            <Footer4 />
          </div>

          {/* Footer 5 */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 text-center">5. Elegante con Newsletter</h2>
            <p className="text-gray-400 text-center mb-8">Incluye sección de newsletter y diseño elegante</p>
            <Footer5 />
          </div>
        </div>
      </div>
    </div>
  )
}