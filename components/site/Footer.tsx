'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Instagram, Linkedin, Mail, MapPin } from 'lucide-react'

const Footer: React.FC = () => {
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null)

  return (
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
            <div className="mb-8">
              <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-8" />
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
              <Link 
                href="https://www.linkedin.com/company/uplabs-ai/" 
                target="_blank" 
                className="group relative w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-110 hover:bg-white/20"
                onMouseEnter={() => setHoveredSocial('linkedin')}
                onMouseLeave={() => setHoveredSocial(null)}
              >
                <Linkedin className="w-5 h-5" />
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                
                {/* Tooltip LinkedIn */}
                {hoveredSocial === 'linkedin' && (
                  <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/90 backdrop-blur-sm border border-white/20 rounded-lg px-3 py-2 text-xs text-white whitespace-nowrap z-10">
                    LinkedIn
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90"></div>
                  </div>
                )}
              </Link>
              
              <Link 
                href="https://www.instagram.com/andres_cardozo/" 
                target="_blank" 
                className="group relative w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-110 hover:bg-white/20"
                onMouseEnter={() => setHoveredSocial('instagram')}
                onMouseLeave={() => setHoveredSocial(null)}
              >
                <Instagram className="w-5 h-5" />
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                
                {/* Tooltip Instagram */}
                {hoveredSocial === 'instagram' && (
                  <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/90 backdrop-blur-sm border border-white/20 rounded-lg px-3 py-2 text-xs text-white whitespace-nowrap z-10">
                    Instagram
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90"></div>
                  </div>
                )}
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} UPLABS AI. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer


