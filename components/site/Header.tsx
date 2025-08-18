'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Lightbulb, Star, Calendar } from 'lucide-react'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-black/80 backdrop-blur-md border-b border-white/10 shadow-2xl shadow-black/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <img 
              src="/logo-uplabs-svg.svg" 
              alt="UPLABS Logo" 
              className="h-6 w-auto object-contain group-hover:scale-110 transition-all duration-300 sm:h-8"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            <nav className="flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl shadow-black/20">
              <button
                onClick={() => scrollToSection('soluciones')}
                className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10 flex items-center gap-2"
              >
                <Lightbulb size={16} />
                Solutions
              </button>
              <div className="h-4 w-0.5 bg-gradient-to-b from-[#5E17EB] via-white/50 to-[#7423FF]"></div>
              <button
                onClick={() => scrollToSection('exito')}
                className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10 flex items-center gap-2"
              >
                <Star size={16} />
                More Information
              </button>
              <div className="h-4 w-0.5 bg-gradient-to-b from-[#5E17EB] via-white/50 to-[#7423FF]"></div>
              <Link
                href="/consulting"
                className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out hover:scale-110 text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 flex items-center gap-2"
              >
                <Calendar size={16} />
                Schedule Meeting
              </Link>
            </nav>
          </div>

          {/* Mobile Navigation - Creative Floating Menu */}
          <div className="lg:hidden flex items-center space-x-3">
            {/* Solutions Button */}
            <button
              onClick={() => scrollToSection('soluciones')}
              className="group relative p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:scale-110 transition-all duration-300 ease-out"
              title="Solutions"
            >
                             <Lightbulb size={16} className="text-white group-hover:text-yellow-300 transition-colors" />
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-black/90 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                Solutions
              </div>
            </button>

            {/* More Info Button */}
            <button
              onClick={() => scrollToSection('exito')}
              className="group relative p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:scale-110 transition-all duration-300 ease-out"
              title="More Information"
            >
                             <Star size={16} className="text-white group-hover:text-yellow-300 transition-colors" />
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-black/90 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                More Info
              </div>
            </button>

            {/* Schedule Meeting Button */}
            <Link
              href="/consulting"
              className="group relative p-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 hover:scale-110 transition-all duration-300 ease-out shadow-lg hover:shadow-purple-500/30"
              title="Schedule Meeting"
            >
                             <Calendar size={16} className="text-white" />
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-black/90 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                Schedule
              </div>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header


