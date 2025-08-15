'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Lightbulb, Star, Calendar } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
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
    setIsMenuOpen(false)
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
              className="h-10 w-auto object-contain group-hover:scale-110 transition-all duration-300"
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

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md border-b border-white/10 shadow-2xl">
            <div className="px-4 py-6 space-y-4">
              <nav className="flex flex-col space-y-2">
                <button
                  onClick={() => scrollToSection('soluciones')}
                  className="px-4 py-3 text-left text-white hover:bg-white/10 rounded-xl transition-colors flex items-center gap-3"
                >
                  <Lightbulb size={18} />
                  Solutions
                </button>
                <button
                  onClick={() => scrollToSection('exito')}
                  className="px-4 py-3 text-left text-white hover:bg-white/10 rounded-xl transition-colors flex items-center gap-3"
                >
                  <Star size={18} />
                  More Information
                </button>
                <Link
                  href="/consulting"
                  className="px-4 py-3 text-left text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 rounded-xl transition-all duration-300 hover:scale-105 transform-gpu flex items-center gap-3"
                >
                  <Calendar size={18} />
                  Schedule Meeting
                </Link>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header


