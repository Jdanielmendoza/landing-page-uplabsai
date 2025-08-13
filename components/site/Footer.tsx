'use client'

import React from 'react'
import Link from 'next/link'
import { ShieldCheck, Instagram, Linkedin, Mail, Users, Briefcase } from 'lucide-react'

const Footer: React.FC = () => (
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
          <Link id="cta-footer-consultoria" data-section="footer" href="/consulting" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white transition-colors hover:bg-white/10">
            <Briefcase className="h-4 w-4" />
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
          <Link href="https://www.instagram.com/andres_cardozo/" target="_blank" className="hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-110">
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

export default Footer


