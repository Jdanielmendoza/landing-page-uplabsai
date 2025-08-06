"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { 
  Zap, 
  Play, 
  Square, 
  RotateCcw,
  Sparkles,
  Eye,
  Settings
} from "lucide-react"

export default function AnimacionesPage() {
  const [isAnimating, setIsAnimating] = useState(false)
  const [animationSpeed, setAnimationSpeed] = useState([500])
  const [activeAnimations, setActiveAnimations] = useState<string[]>([])

  const animations = [
    { id: 'scale', name: 'Escala', class: 'scale-110' },
    { id: 'rotate', name: 'Rotación', class: 'rotate-12' },
    { id: 'bounce', name: 'Bounce', class: 'animate-bounce' },
    { id: 'pulse', name: 'Pulse', class: 'animate-pulse' },
    { id: 'spin', name: 'Spin', class: 'animate-spin' },
    { id: 'glow', name: 'Brillo', class: 'shadow-[0_0_30px_rgba(94,23,235,0.8)]' },
    { id: 'slide', name: 'Slide', class: 'translate-x-4' },
    { id: 'fade', name: 'Fade', class: 'opacity-50' }
  ]

  const startAnimation = (animationId: string) => {
    setActiveAnimations(prev => [...prev, animationId])
    setTimeout(() => {
      setActiveAnimations(prev => prev.filter(id => id !== animationId))
    }, animationSpeed[0])
  }

  const startAllAnimations = () => {
    setIsAnimating(true)
    animations.forEach((animation, index) => {
      setTimeout(() => {
        setActiveAnimations(prev => [...prev, animation.id])
      }, index * 200)
    })
    setTimeout(() => {
      setIsAnimating(false)
      setActiveAnimations([])
    }, animations.length * 200 + 1000)
  }

  const stopAllAnimations = () => {
    setIsAnimating(false)
    setActiveAnimations([])
  }

  return (
    <div className="min-h-screen bg-[#000000] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Zap className="h-8 w-8 text-[#5E17EB]" />
              Animaciones de Prueba
            </h1>
            <p className="text-gray-400 mt-2">
              Biblioteca de animaciones y efectos visuales para testing
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="border-[#5E17EB] text-[#5E17EB]">
              <Sparkles className="h-3 w-3 mr-1" />
              {activeAnimations.length} Activas
            </Badge>
            <Button 
              onClick={startAllAnimations}
              disabled={isAnimating}
              className="bg-[#5E17EB] hover:bg-[#5E17EB]/90"
            >
              <Play className="h-4 w-4 mr-2" />
              Todas
            </Button>
            <Button 
              onClick={stopAllAnimations}
              variant="outline"
              className="border-[#374151] text-white hover:bg-[#2a2a2c]"
            >
              <Square className="h-4 w-4 mr-2" />
              Detener
            </Button>
          </div>
        </div>

        {/* Controles */}
        <Card className="bg-[#1C1C1C] border-[#374151]">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Settings className="h-5 w-5 text-[#5E17EB]" />
              Controles
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-gray-300 text-sm">Velocidad de Animación: {animationSpeed[0]}ms</label>
              <Slider
                value={animationSpeed}
                onValueChange={setAnimationSpeed}
                max={2000}
                min={100}
                step={100}
                className="mt-2"
              />
            </div>
          </CardContent>
        </Card>

        {/* Grid de Animaciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {animations.map((animation) => {
            const isActive = activeAnimations.includes(animation.id)
            return (
              <Card 
                key={animation.id}
                className="bg-[#1C1C1C] border-[#374151] hover:border-[#5E17EB]/50 transition-all duration-300"
              >
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-lg">{animation.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Elemento Animado */}
                  <div className="flex justify-center">
                    <div 
                      className={`w-16 h-16 bg-gradient-to-r from-[#5E17EB] to-[#9333EA] rounded-lg transition-all duration-${animationSpeed[0]} ${
                        isActive ? animation.class : ''
                      }`}
                    ></div>
                  </div>
                  
                  {/* Botón de Prueba */}
                  <Button 
                    onClick={() => startAnimation(animation.id)}
                    disabled={isActive}
                    variant="outline"
                    className="w-full border-[#374151] text-white hover:bg-[#2a2a2c]"
                  >
                    {isActive ? (
                      <>
                        <RotateCcw className="h-4 w-4 mr-2 animate-spin" />
                        Animando...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Probar
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Animaciones Combinadas */}
        <Card className="bg-[#1C1C1C] border-[#374151]">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Eye className="h-5 w-5 text-[#5E17EB]" />
              Animaciones Combinadas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Combinación 1: Escala + Rotación + Brillo */}
              <div className="text-center space-y-4">
                <div className={`w-20 h-20 bg-gradient-to-r from-[#5E17EB] to-[#9333EA] rounded-lg mx-auto transition-all duration-${animationSpeed[0]} ${
                  isAnimating ? 'scale-110 rotate-12 shadow-[0_0_30px_rgba(94,23,235,0.8)]' : ''
                }`}></div>
                <p className="text-gray-300">Escala + Rotación + Brillo</p>
              </div>

              {/* Combinación 2: Bounce + Glow */}
              <div className="text-center space-y-4">
                <div className={`w-20 h-20 bg-gradient-to-r from-[#5E17EB] to-[#9333EA] rounded-lg mx-auto transition-all duration-${animationSpeed[0]} ${
                  isAnimating ? 'animate-bounce shadow-[0_0_30px_rgba(94,23,235,0.8)]' : ''
                }`}></div>
                <p className="text-gray-300">Bounce + Glow</p>
              </div>

              {/* Combinación 3: Slide + Fade + Pulse */}
              <div className="text-center space-y-4">
                <div className={`w-20 h-20 bg-gradient-to-r from-[#5E17EB] to-[#9333EA] rounded-lg mx-auto transition-all duration-${animationSpeed[0]} ${
                  isAnimating ? 'translate-x-4 opacity-50 animate-pulse' : ''
                }`}></div>
                <p className="text-gray-300">Slide + Fade + Pulse</p>
              </div>
            </div>

            <div className="text-center">
              <Button 
                onClick={startAllAnimations}
                disabled={isAnimating}
                className="bg-[#5E17EB] hover:bg-[#5E17EB]/90"
              >
                {isAnimating ? (
                  <>
                    <RotateCcw className="h-4 w-4 mr-2 animate-spin" />
                    Animando Combinaciones...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Iniciar Combinaciones
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Animaciones CSS Personalizadas */}
        <Card className="bg-[#1C1C1C] border-[#374151]">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#5E17EB]" />
              Animaciones CSS Personalizadas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Animación de Onda */}
              <div className="text-center space-y-4">
                <div className="relative">
                  <div className={`w-20 h-20 bg-gradient-to-r from-[#5E17EB] to-[#9333EA] rounded-lg mx-auto transition-all duration-${animationSpeed[0]} ${
                    isAnimating ? 'animate-pulse' : ''
                  }`}></div>
                  {isAnimating && (
                    <div className="absolute inset-0 w-20 h-20 border-2 border-[#5E17EB] rounded-lg mx-auto animate-ping opacity-75"></div>
                  )}
                </div>
                <p className="text-gray-300">Onda (Ping)</p>
              </div>

              {/* Animación de Rotación Continua */}
              <div className="text-center space-y-4">
                <div className={`w-20 h-20 bg-gradient-to-r from-[#5E17EB] to-[#9333EA] rounded-lg mx-auto transition-all duration-${animationSpeed[0]} ${
                  isAnimating ? 'animate-spin' : ''
                }`}></div>
                <p className="text-gray-300">Rotación Continua</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 