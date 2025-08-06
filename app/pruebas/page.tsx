"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Beaker, 
  Code, 
  Palette, 
  Zap, 
  Eye, 
  Settings, 
  Play, 
  Square,
  RotateCcw,
  Sparkles,
  TestTube,
  Moon,
  Sun,
  BarChart3,
  Users,
  Phone,
  MessageSquare,
  PieChart,
  TrendingUp,
  Shield,
  Globe,
  Mic,
  Volume2
} from "lucide-react"
// Removed theme context import
import { Area, AreaChart, ResponsiveContainer, XAxis, PieChart as RechartsPieChart, Pie, Cell, Tooltip, BarChart, Bar } from "recharts"

const chartData = {
  callMinutes: [
    { value: 30, date: "2025-07-05" },
    { value: 45, date: "2025-07-08" },
    { value: 80, date: "2025-07-11" },
    { value: 60, date: "2025-07-14" },
    { value: 90, date: "2025-07-17" },
    { value: 75, date: "2025-07-20" },
    { value: 65, date: "2025-07-23" },
    { value: 100, date: "2025-07-26" },
    { value: 150, date: "2025-07-29" },
    { value: 200, date: "2025-07-31" },
  ],
  callNumber: [
    { value: 40, date: "2025-07-05" },
    { value: 35, date: "2025-07-08" },
    { value: 45, date: "2025-07-11" },
    { value: 55, date: "2025-07-14" },
    { value: 65, date: "2025-07-17" },
    { value: 90, date: "2025-07-20" },
    { value: 80, date: "2025-07-23" },
    { value: 110, date: "2025-07-26" },
    { value: 130, date: "2025-07-29" },
    { value: 180, date: "2025-07-31" },
  ],
}

// NPS Data
const npsData = [
  { name: "Promotores", value: 65, color: "#7423FF" },
  { name: "Pasivos", value: 25, color: "#AD82FF" },
  { name: "Detractores", value: 10, color: "#FD82FF" },
]

// Performance Data
const performanceData = [
  { name: "Agentes de Voz", value: 85 },
  { name: "Agentes de Texto", value: 92 },
]

// ANÁLISIS COMPLETO DE TIPOGRAFÍA - PÁGINA /HOME
const AnalisisTipografia = () => {
  return (
    <div className="space-y-8 p-8 bg-gray-900 rounded-lg">
      <h2 className="text-3xl font-bold text-white mb-6">📝 ANÁLISIS COMPLETO DE TIPOGRAFÍA - PÁGINA /HOME</h2>

      {/* Resumen Ejecutivo */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white mb-4">🎯 RESUMEN EJECUTIVO</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="font-semibold text-blue-300 mb-2">FAMILIA TIPOGRÁFICA</h4>
            <p className="text-gray-300">Roboto (Google Fonts)</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="font-semibold text-green-300 mb-2">PESOS UTILIZADOS</h4>
            <p className="text-gray-300">font-light (300), font-normal (400), font-medium (500), font-semibold (700), font-bold (900)</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="font-semibold text-purple-300 mb-2">JERARQUÍA</h4>
            <p className="text-gray-300">5 niveles principales con Roboto</p>
          </div>
        </div>
      </div>

      {/* Configuración de Roboto */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white mb-4">🔤 CONFIGURACIÓN DE ROBOTO</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-semibold text-green-300 mb-2">Configuración en layout.tsx</h4>
            <ul className="text-gray-300 space-y-1">
              <li>• <code className="bg-gray-700 px-1 rounded">import &#123; Roboto &#125; from "next/font/google"</code></li>
              <li>• <code className="bg-gray-700 px-1 rounded">weight: ["100", "300", "400", "500", "700", "900"]</code></li>
              <li>• <code className="bg-gray-700 px-1 rounded">variable: "--font-roboto"</code></li>
              <li>• <code className="bg-gray-700 px-1 rounded">className=&#123;roboto.className&#125;</code></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-blue-300 mb-2">Pesos Disponibles</h4>
            <ul className="text-gray-300 space-y-1">
              <li>• <code className="bg-gray-700 px-1 rounded">font-thin</code> (100) - Muy ligero</li>
              <li>• <code className="bg-gray-700 px-1 rounded">font-light</code> (300) - Ligero</li>
              <li>• <code className="bg-gray-700 px-1 rounded">font-normal</code> (400) - Normal</li>
              <li>• <code className="bg-gray-700 px-1 rounded">font-medium</code> (500) - Medio</li>
              <li>• <code className="bg-gray-700 px-1 rounded">font-semibold</code> (700) - Semi-bold</li>
              <li>• <code className="bg-gray-700 px-1 rounded">font-bold</code> (900) - Bold</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Análisis por Secciones */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white mb-4">📊 ANÁLISIS POR SECCIONES</h3>
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-green-300 mb-2">Hero Section</h4>
            <ul className="text-gray-300 space-y-1 text-sm">
              <li>• Título principal: <code className="bg-gray-700 px-1 rounded">text-4xl sm:text-5xl lg:text-6xl font-bold</code></li>
              <li>• Descripción: <code className="bg-gray-700 px-1 rounded">text-base sm:text-lg lg:text-xl</code></li>
              <li>• Botón CTA: <code className="bg-gray-700 px-1 rounded">text-base font-medium</code></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-blue-300 mb-2">Tipos de Agentes IA</h4>
            <ul className="text-gray-300 space-y-1 text-sm">
              <li>• Títulos de pestañas: <code className="bg-gray-700 px-1 rounded">text-lg sm:text-xl lg:text-2xl font-semibold</code></li>
              <li>• Descripciones: <code className="bg-gray-700 px-1 rounded">text-sm sm:text-base lg:text-lg</code></li>
              <li>• Métricas: <code className="bg-gray-700 px-1 rounded">text-sm</code></li>
              <li>• Características: <code className="bg-gray-700 px-1 rounded">text-sm</code></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-purple-300 mb-2">Formulario de Contacto</h4>
            <ul className="text-gray-300 space-y-1 text-sm">
              <li>• Título: <code className="bg-gray-700 px-1 rounded">text-2xl sm:text-3xl lg:text-4xl font-bold</code></li>
              <li>• Descripción: <code className="bg-gray-700 px-1 rounded">text-base sm:text-lg lg:text-xl</code></li>
              <li>• Labels: <code className="bg-gray-700 px-1 rounded">text-sm font-medium</code></li>
              <li>• Placeholders: <code className="bg-gray-700 px-1 rounded">text-base md:text-sm</code></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Responsive Design */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white mb-4">📱 RESPONSIVE DESIGN</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-semibold text-green-300 mb-2">Breakpoints Utilizados</h4>
            <ul className="text-gray-300 space-y-1">
              <li>• <code className="bg-gray-700 px-1 rounded">sm:</code> 640px+</li>
              <li>• <code className="bg-gray-700 px-1 rounded">md:</code> 768px+</li>
              <li>• <code className="bg-gray-700 px-1 rounded">lg:</code> 1024px+</li>
              <li>• <code className="bg-gray-700 px-1 rounded">xl:</code> 1280px+</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-blue-300 mb-2">Patrones de Escalado</h4>
            <ul className="text-gray-300 space-y-1">
              <li>• Títulos: <code className="bg-gray-700 px-1 rounded">text-2xl sm:text-3xl lg:text-4xl</code></li>
              <li>• Subtítulos: <code className="bg-gray-700 px-1 rounded">text-lg sm:text-xl lg:text-2xl</code></li>
              <li>• Cuerpo: <code className="bg-gray-700 px-1 rounded">text-base sm:text-lg lg:text-xl</code></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Recomendaciones */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white mb-4">💡 RECOMENDACIONES</h3>
        <div className="space-y-4 text-sm">
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="font-semibold text-green-300 mb-2">Consistencia</h4>
            <p className="text-gray-300">Mantener la jerarquía tipográfica consistente en todas las secciones. Usar los mismos tamaños para elementos similares.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="font-semibold text-blue-300 mb-2">Legibilidad</h4>
            <p className="text-gray-300">Roboto ofrece excelente legibilidad en pantallas. El peso font-light (300) funciona bien para elementos secundarios.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="font-semibold text-purple-300 mb-2">Performance</h4>
            <p className="text-gray-300">Google Fonts optimiza la carga de Roboto. Considerar preload para mejorar el rendimiento.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// DESIGN SYSTEM TIPOGRÁFICO CON EJEMPLOS VISUALES
const DesignSystemTipografico = () => {
  return (
    <div className="space-y-8 p-8 bg-gray-900 rounded-lg">
      <h2 className="text-3xl font-bold text-white mb-6">🎨 DESIGN SYSTEM TIPOGRÁFICO - ROBOTO</h2>

      {/* Configuración de Roboto */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white mb-4">🔤 CONFIGURACIÓN ROBOTO</h3>
        <div className="bg-gray-700 p-4 rounded text-sm">
          <p className="text-gray-300 mb-2"><strong>Familia:</strong> Roboto (Google Fonts)</p>
          <p className="text-gray-300 mb-2"><strong>Pesos disponibles:</strong> 100, 300, 400, 500, 700, 900</p>
          <p className="text-gray-300"><strong>Variable CSS:</strong> --font-roboto</p>
        </div>
      </div>

      {/* Pesos de Fuente */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white mb-4">⚖️ PESOS DE FUENTE</h3>
        <div className="space-y-4">
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-thin text-white mb-2">font-thin (100) - Muy Ligero</h4>
            <p className="text-gray-300 font-thin text-lg">Este es un ejemplo de texto con peso muy ligero. Perfecto para elementos decorativos.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-light text-white mb-2">font-light (300) - Ligero</h4>
            <p className="text-gray-300 font-light text-lg">Este es un ejemplo de texto con peso ligero. Ideal para elementos secundarios y navegación.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-normal text-white mb-2">font-normal (400) - Normal</h4>
            <p className="text-gray-300 font-normal text-lg">Este es un ejemplo de texto con peso normal. Estándar para contenido principal.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-medium text-white mb-2">font-medium (500) - Medio</h4>
            <p className="text-gray-300 font-medium text-lg">Este es un ejemplo de texto con peso medio. Para elementos destacados.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">font-semibold (700) - Semi-bold</h4>
            <p className="text-gray-300 font-semibold text-lg">Este es un ejemplo de texto con peso semi-bold. Para títulos y elementos importantes.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-bold text-white mb-2">font-bold (900) - Bold</h4>
            <p className="text-gray-300 font-bold text-lg">Este es un ejemplo de texto con peso bold. Para títulos principales y CTAs.</p>
          </div>
        </div>
      </div>

      {/* Tamaños de Texto */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white mb-4">📏 TAMAÑOS DE TEXTO</h3>
        <div className="space-y-6">
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">text-xs (12px)</h4>
            <p className="text-gray-300 text-xs">Este es un ejemplo de texto extra pequeño. Ideal para etiquetas y elementos muy pequeños.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">text-sm (14px)</h4>
            <p className="text-gray-300 text-sm">Este es un ejemplo de texto pequeño. Perfecto para métricas, características y elementos secundarios.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">text-base (16px)</h4>
            <p className="text-gray-300 text-base">Este es un ejemplo de texto base. Tamaño estándar para contenido principal y descripciones.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">text-lg (18px)</h4>
            <p className="text-gray-300 text-lg">Este es un ejemplo de texto grande. Para subtítulos y elementos destacados.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">text-xl (20px)</h4>
            <p className="text-gray-300 text-xl">Este es un ejemplo de texto extra grande. Para títulos de sección.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">text-2xl (24px)</h4>
            <p className="text-gray-300 text-2xl">Este es un ejemplo de texto 2xl. Para títulos importantes.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">text-3xl (30px)</h4>
            <p className="text-gray-300 text-3xl">Este es un ejemplo de texto 3xl. Para títulos principales.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">text-4xl (36px)</h4>
            <p className="text-gray-300 text-4xl">Este es un ejemplo de texto 4xl. Para títulos hero.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">text-5xl (48px)</h4>
            <p className="text-gray-300 text-5xl">Este es un ejemplo de texto 5xl. Para títulos hero grandes.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">text-6xl (60px)</h4>
            <p className="text-gray-300 text-6xl">Este es un ejemplo de texto 6xl. Para títulos hero extra grandes.</p>
          </div>
        </div>
      </div>

      {/* Combinaciones Responsive */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white mb-4">📱 COMBINACIONES RESPONSIVE</h3>
        <div className="space-y-6">
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">text-2xl sm:text-3xl lg:text-4xl</h4>
            <p className="text-gray-300 text-2xl sm:text-3xl lg:text-4xl">Este texto se adapta según el tamaño de pantalla. En móvil es 2xl, en tablet 3xl, en desktop 4xl.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">text-base sm:text-lg lg:text-xl</h4>
            <p className="text-gray-300 text-base sm:text-lg lg:text-xl">Este texto también se adapta. En móvil es base, en tablet lg, en desktop xl.</p>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">text-sm sm:text-base lg:text-lg</h4>
            <p className="text-gray-300 text-sm sm:text-base lg:text-lg">Este texto crece progresivamente. En móvil es sm, en tablet base, en desktop lg.</p>
          </div>
        </div>
      </div>

      {/* Jerarquía Tipográfica */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white mb-4">🏗️ JERARQUÍA TIPOGRÁFICA</h3>
        <div className="space-y-6">
          <div className="bg-gray-700 p-4 rounded">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">Título H1 Principal</h1>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">Título H2 de Sección</h2>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-2">Título H3 de Subsección</h3>
            <h4 className="text-base sm:text-lg lg:text-xl font-medium text-white mb-2">Título H4 de Componente</h4>
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-4">Este es el texto de cuerpo principal. Se usa para descripciones y contenido informativo.</p>
            <p className="text-sm text-gray-400">Este es texto secundario. Se usa para elementos menos importantes como métricas y características.</p>
          </div>
        </div>
      </div>

      {/* Casos de Uso Específicos */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white mb-4">🎯 CASOS DE USO ESPECÍFICOS</h3>
        <div className="space-y-6">
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">Hero Section</h4>
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">Título Hero Principal</h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-300">Descripción del hero con texto responsive que se adapta al tamaño de pantalla.</p>
            </div>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">Navegación</h4>
            <div className="space-y-2">
              <nav className="flex space-x-6">
                <a href="#" className="text-sm font-light text-gray-300 hover:text-white transition-colors">Inicio</a>
                <a href="#" className="text-sm font-light text-gray-300 hover:text-white transition-colors">Servicios</a>
                <a href="#" className="text-sm font-light text-gray-300 hover:text-white transition-colors">Contacto</a>
              </nav>
            </div>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">Formularios</h4>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Email Corporativo</label>
              <input type="email" placeholder="tu@empresa.com" className="text-base bg-gray-600 text-white px-3 py-2 rounded" />
              <p className="text-xs text-gray-400">Solo aceptamos correos corporativos</p>
            </div>
          </div>
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">Métricas y Características</h4>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-300">99.9% precisión</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-300">Respuesta &lt;2s</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-300">24/7 disponible</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Guía de Colores */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white mb-4">🎨 GUÍA DE COLORES TIPOGRÁFICOS</h3>
        <div className="space-y-4">
          <div className="bg-gray-700 p-4 rounded">
            <h4 className="text-lg font-semibold text-white mb-2">Colores de Texto</h4>
            <div className="space-y-2">
              <p className="text-white text-lg">text-white - Texto principal</p>
              <p className="text-gray-300 text-lg">text-gray-300 - Texto secundario</p>
              <p className="text-gray-400 text-lg">text-gray-400 - Texto terciario</p>
              <p className="text-blue-300 text-lg">text-blue-300 - Texto de acento azul</p>
              <p className="text-green-300 text-lg">text-green-300 - Texto de acento verde</p>
              <p className="text-purple-300 text-lg">text-purple-300 - Texto de acento morado</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function PruebasPage() {
  const [isAnimating, setIsAnimating] = useState(false)
  const [testValue, setTestValue] = useState("")
  const [activeTab, setActiveTab] = useState("general")
  // Removed theme context usage

  const badgeColors = [
    { hex: "897FD2", name: "Púrpura Suave" },
    { hex: "AA89FA", name: "Lavanda Intenso" },
    { hex: "FF89ED", name: "Rosa Vibrante" },
    { hex: "89FAB7", name: "Menta Brillante" },
    { hex: "A370FF", name: "Púrpura Real" },
    { hex: "6AB7FF", name: "Cielo Profundo" },
    { hex: "FDD835", name: "Amarillo Sol" },
    { hex: "7CB342", name: "Verde Hoja" },
    { hex: "D81B60", name: "Rojo Carmesí" },
    { hex: "00ACC1", name: "Cian Tropical" },
    { hex: "BA68C8", name: "Orquídea" }
  ]

  const startAnimation = () => {
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 2000)
  }

  return (
    <div className="min-h-screen bg-[#000000] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Beaker className="h-8 w-8 text-[#5E17EB]" />
              Campo de Pruebas - NPS VOX
            </h1>
            <p className="text-gray-400 mt-2">
              Área de desarrollo y testing para nuevos componentes y funcionalidades
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="border-[#5E17EB] text-[#5E17EB]">
              <TestTube className="h-3 w-3 mr-1" />
              Modo Desarrollo
            </Badge>
            <Button 
              onClick={startAnimation}
              disabled={isAnimating}
              className="bg-[#5E17EB] hover:bg-[#5E17EB]/90"
            >
              {isAnimating ? (
                <>
                  <Square className="h-4 w-4 mr-2" />
                  Detener
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Probar Animación
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-[#1C1C1C] border border-[#374151]">
            <TabsTrigger value="general" className="data-[state=active]:bg-[#5E17EB] data-[state=active]:text-white">
              <Eye className="h-4 w-4 mr-2" />
              General
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-[#5E17EB] data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="agents" className="data-[state=active]:bg-[#5E17EB] data-[state=active]:text-white">
              <Users className="h-4 w-4 mr-2" />
              Agentes
            </TabsTrigger>
            <TabsTrigger value="components" className="data-[state=active]:bg-[#5E17EB] data-[state=active]:text-white">
              <Code className="h-4 w-4 mr-2" />
              Componentes
            </TabsTrigger>
            <TabsTrigger value="animations" className="data-[state=active]:bg-[#5E17EB] data-[state=active]:text-white">
              <Zap className="h-4 w-4 mr-2" />
              Animaciones
            </TabsTrigger>
            <TabsTrigger value="theme" className="data-[state=active]:bg-[#5E17EB] data-[state=active]:text-white">
              <Palette className="h-4 w-4 mr-2" />
              Tema
            </TabsTrigger>
          </TabsList>

          {/* Tab General */}
          <TabsContent value="general" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Card de Estado */}
              <Card className="rounded-xl bg-[#1C1C1C] border border-[#374151]">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center gap-2">
                    <Settings className="h-5 w-5 text-[#5E17EB]" />
                    Estado del Sistema
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Modo Oscuro</span>
                    <Switch 
                      checked={true} 
                      onCheckedChange={() => {}}
                      className="data-[state=checked]:bg-[#5E17EB]"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Animaciones</span>
                    <Badge className={isAnimating ? "bg-green-500" : "bg-gray-500"}>
                      {isAnimating ? "Activo" : "Inactivo"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Versión</span>
                    <Badge variant="outline" className="border-[#5E17EB] text-[#5E17EB]">
                      v2.0.0
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Card de Pruebas Rápidas */}
              <Card className="rounded-xl bg-[#1C1C1C] border border-[#374151]">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center gap-2">
                    <TestTube className="h-5 w-5 text-[#5E17EB]" />
                    Pruebas Rápidas
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="test-input" className="text-gray-300">Input de Prueba</Label>
                    <Input
                      id="test-input"
                      value={testValue}
                      onChange={(e) => setTestValue(e.target.value)}
                      placeholder="Escribe algo para probar..."
                      className="bg-[#2a2a2c] border-[#4B5563] text-white focus:border-[#5E17EB]"
                    />
                  </div>
                  <Button 
                    onClick={() => setTestValue("")}
                    variant="outline"
                    className="w-full border-[#374151] text-gray-300 hover:text-white hover:bg-[#2a2a2c]"
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Limpiar
                  </Button>
                </CardContent>
              </Card>

              {/* Card de Estadísticas */}
              <Card className="rounded-xl bg-[#1C1C1C] border border-[#374151]">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-[#5E17EB]" />
                    Estadísticas
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#5E17EB]">42</div>
                      <div className="text-sm text-gray-400">Pruebas</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">98%</div>
                      <div className="text-sm text-gray-400">Éxito</div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-[#5E17EB] h-2 rounded-full" style={{ width: '98%' }}></div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab Dashboard - NPS Analytics */}
          <TabsContent value="dashboard" className="space-y-6">
            <Card className="rounded-xl bg-[#1C1C1C] border border-[#374151]">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-[#5E17EB]" />
                  NPS Analytics Dashboard
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Métricas Principales */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Opportunity Status */}
                  <div className="rounded-xl bg-[#1C1C1C] border border-[#374151] p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-medium text-gray-300">Opportunity Status</h3>
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                        <TrendingUp className="h-4 w-4 text-white" />
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-white mb-2">99</div>
                    <div className="text-sm text-green-400">+100% vs Last 31 Days</div>
                    <div className="mt-4 w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                      <PieChart className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  {/* Opportunity Value */}
                  <div className="rounded-xl bg-[#1C1C1C] border border-[#374151] p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-medium text-gray-300">Opportunity Value</h3>
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <BarChart3 className="h-4 w-4 text-white" />
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-white mb-2">Bs.0</div>
                    <div className="text-sm text-gray-400">+0% vs Last 31 Days</div>
                    <div className="mt-4 h-16">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData.callMinutes}>
                          <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                              <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <XAxis dataKey="date" hide />
                          <Area type="monotone" dataKey="value" stroke="#10B981" fill="url(#colorValue)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Conversion Rate */}
                  <div className="rounded-xl bg-[#1C1C1C] border border-[#374151] p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-medium text-gray-300">Conversion Rate</h3>
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                        <PieChart className="h-4 w-4 text-white" />
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-white mb-2">Bs.0</div>
                    <div className="text-sm text-gray-400">+0% vs Last 31 Days</div>
                    <div className="mt-4 w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">0%</span>
                    </div>
                  </div>
                </div>

                {/* Gráficos */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* NPS Distribution */}
                  <div className="rounded-xl bg-[#1C1C1C] border border-[#374151] p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">NPS Distribution</h3>
                    <div className="flex items-center justify-center h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <RechartsPieChart>
                          <Pie
                            data={npsData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {npsData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#1C1C1C', 
                              border: '1px solid #374151',
                              color: '#AD82FF'
                            }}
                          />
                        </RechartsPieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-4 mt-4">
                      {npsData.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                          <span className="text-sm text-gray-300">{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Performance por Canal */}
                  <div className="rounded-xl bg-[#1C1C1C] border border-[#374151] p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Performance por Canal</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                          <XAxis dataKey="name" tick={{ fill: '#6b7280' }} />
                          <Bar dataKey="value" fill="#5E17EB" style={{ cursor: 'default' }} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab Agentes */}
          <TabsContent value="agents" className="space-y-6">
            <Card className="rounded-xl bg-[#1C1C1C] border border-[#374151]">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Users className="h-5 w-5 text-[#5E17EB]" />
                  Sistema de Gestión de Agentes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Estructura Jerárquica */}
                <div className="rounded-xl bg-[#2a2a2c] border border-[#374151] p-6">
                  <h4 className="text-lg font-semibold text-white mb-4">Estructura Jerárquica</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#5E17EB] rounded-lg flex items-center justify-center">
                          <Users className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h5 className="text-white font-medium">Agentes</h5>
                          <p className="text-sm text-gray-400">Categoría principal</p>
                        </div>
                      </div>
                      <div className="ml-8 space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                            <Phone className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <h6 className="text-white font-medium">Agentes de Voz</h6>
                            <p className="text-sm text-gray-400">Gestión de agentes de voz</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                            <MessageSquare className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <h6 className="text-white font-medium">Agentes de Texto</h6>
                            <p className="text-sm text-gray-400">Gestión de agentes de texto</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h5 className="text-white font-medium">Características Implementadas</h5>
                      <ul className="text-sm text-gray-300 space-y-2">
                        <li>• Navegación jerárquica en sidebar</li>
                        <li>• Páginas específicas por tipo de agente</li>
                        <li>• Formularios de creación especializados</li>
                        <li>• Gestión de estado con Context API</li>
                        <li>• Persistencia en localStorage</li>
                        <li>• Validación automática de datos</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Ejemplo de Agente */}
                <div className="rounded-xl bg-[#1C1C1C] border border-[#374151] p-6">
                  <h4 className="text-lg font-semibold text-white mb-4">Ejemplo de Agente de Voz</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#5E17EB] to-[#7C3AED] relative">
                          <span className="text-white font-bold text-lg">C</span>
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#1C1C1C]"></div>
                        </div>
                        <div>
                          <h5 className="text-white font-semibold">Carlos</h5>
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Activo</Badge>
                        </div>
                      </div>
                      <p className="text-gray-200">Llama a clientes para recopilar datos del NPS</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-3 h-3 bg-blue-400 rounded-full border border-[#1C1C1C]"></div>
                          <span className="text-white">Español - Masculino</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-3 h-3 bg-yellow-400 rounded-full border border-[#1C1C1C]"></div>
                          <span className="text-white">Personalidad: Profesional</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-3 h-3 bg-gray-400 rounded-full border border-[#1C1C1C]"></div>
                          <span className="text-white">Campaña: Satisfacción Cliente Q1</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-[#1C1C1C] rounded-lg p-3 border border-[#374151]">
                          <div className="text-xs text-gray-400 font-medium">Tasa de resolución</div>
                          <div className="font-semibold text-white">80%</div>
                        </div>
                        <div className="bg-[#1C1C1C] rounded-lg p-3 border border-[#374151]">
                          <div className="text-xs text-gray-400 font-medium">Tiempo promedio</div>
                          <div className="font-semibold text-white">3:24 min</div>
                        </div>
                        <div className="bg-[#1C1C1C] rounded-lg p-3 border border-[#374151]">
                          <div className="text-xs text-gray-400 font-medium">Llamadas hoy</div>
                          <div className="font-semibold text-white">45</div>
                        </div>
                        <div className="bg-[#1C1C1C] rounded-lg p-3 border border-[#374151]">
                          <div className="text-xs text-gray-400 font-medium">Estado</div>
                          <div className="font-semibold text-white">Activo</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button className="bg-[#5E17EB] hover:bg-[#5E17EB]/90 text-white font-bold">
                          Test
                        </Button>
                        <Button variant="outline" className="border-[#374151] text-gray-300 hover:text-white">
                          <Shield className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" className="border-[#374151] text-gray-300 hover:text-white">
                          <Globe className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Configuración de Agente */}
                <div className="rounded-xl bg-[#1C1C1C] border border-[#374151] p-6">
                  <h4 className="text-lg font-semibold text-white mb-4">Configuración de Agente</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-4">
                      <h5 className="text-white font-medium">Configuración de Voz</h5>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Idioma</span>
                          <Badge variant="outline" className="border-[#5E17EB] text-[#5E17EB]">Español</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Acento</span>
                          <Badge variant="outline" className="border-[#5E17EB] text-[#5E17EB]">Neutro</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Tono</span>
                          <Badge variant="outline" className="border-[#5E17EB] text-[#5E17EB]">Profesional</Badge>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h5 className="text-white font-medium">Configuración Extra</h5>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">HIPAA Compliance</span>
                          <Switch defaultChecked className="data-[state=checked]:bg-[#5E17EB]" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">PCI Compliance</span>
                          <Switch defaultChecked className="data-[state=checked]:bg-[#5E17EB]" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Soporte multilingüe</span>
                          <Switch className="data-[state=checked]:bg-[#5E17EB]" />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h5 className="text-white font-medium">Acciones</h5>
                      <div className="space-y-3">
                        <Button className="w-full bg-[#5E17EB] hover:bg-[#5E17EB]/90 text-white">
                          <Volume2 className="h-4 w-4 mr-2" />
                          Escuchar muestra
                        </Button>
                        <Button variant="outline" className="w-full border-[#374151] text-gray-300 hover:text-white">
                          <Mic className="h-4 w-4 mr-2" />
                          Probar agente
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab Componentes */}
          <TabsContent value="components" className="space-y-6">
            <Card className="rounded-xl bg-[#1C1C1C] border border-[#374151]">
              <CardHeader>
                <CardTitle className="text-white">Componentes Simplificados</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Botones */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Botones</h3>
                    <div className="flex flex-wrap gap-3">
                      <Button className="bg-[#5E17EB] hover:bg-[#5E17EB]/90">Primario</Button>
                      <Button variant="outline" className="border-[#374151] text-white hover:bg-[#2a2a2c]">Secundario</Button>
                      <Button variant="ghost" className="text-white hover:bg-[#2a2a2c]">Ghost</Button>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Badges</h3>
                    <div className="flex flex-wrap gap-3">
                      <Badge className="bg-[#5E17EB]">Default</Badge>
                      <Badge variant="outline" className="border-[#5E17EB] text-[#5E17EB]">Outline</Badge>
                      <Badge className="bg-green-500">Success</Badge>
                      <Badge className="bg-red-500">Error</Badge>
                    </div>
                  </div>

                  {/* Inputs */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Inputs</h3>
                    <div className="space-y-3">
                      <Input 
                        placeholder="Input normal..." 
                        className="bg-[#2a2a2c] border-[#4B5563] text-white focus:border-[#5E17EB]"
                      />
                      <Input 
                        placeholder="Input con error..." 
                        className="bg-[#2a2a2c] border-red-500 text-white focus:border-red-400"
                      />
                    </div>
                  </div>

                  {/* Switches */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Switches</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Switch Normal</span>
                        <Switch className="data-[state=checked]:bg-[#5E17EB]" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Switch Activo</span>
                        <Switch defaultChecked className="data-[state=checked]:bg-[#5E17EB]" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Project Color Palette */}
            <Card className="rounded-xl bg-[#1C1C1C] border border-[#374151]">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Palette className="h-5 w-5 text-[#5E17EB]" />
                  Paleta de Colores del Proyecto
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Primarios y Secundarios</h3>
                  <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
                    {[
                      "05000E", "1A1A1C", "626262", "1E293B", "475569", 
                      "94A3B8", "8280FF", "AD82FF", "FD82FF", "F87171", 
                      "34D399", "82ECFF", "D782FF", "7423FF", "5E17EB", 
                      "5500FF", "4D278E"
                    ].map(color => (
                      <div key={color} className="text-center space-y-2">
                        <div 
                          className="w-full h-20 rounded-lg border border-white/10"
                          style={{ backgroundColor: `#${color}` }}
                        ></div>
                        <p className="text-xs text-gray-400 font-mono">#{color}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Terciarios</h3>
                  <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
                    {[
                      "897FD2", "AA89FA", "FF89ED", "89FAB7", "A370FF", 
                      "6AB7FF", "9CA3AF", "7E22CE"
                    ].map(color => (
                      <div key={color} className="text-center space-y-2">
                        <div 
                          className="w-full h-20 rounded-lg border border-white/10"
                          style={{ backgroundColor: `#${color.trim()}` }}
                        ></div>
                        <p className="text-xs text-gray-400 font-mono">#{color.trim()}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab Animaciones */}
          <TabsContent value="animations" className="space-y-6">
            <Card className="rounded-xl bg-[#1C1C1C] border border-[#374151]">
              <CardHeader>
                <CardTitle className="text-white">Animaciones de Prueba</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Animación de Escala */}
                  <div className="text-center space-y-4">
                    <div className={`w-20 h-20 bg-gradient-to-r from-[#5E17EB] to-[#9333EA] rounded-lg mx-auto transition-all duration-500 ${
                      isAnimating ? 'scale-110 rotate-12' : 'scale-100 rotate-0'
                    }`}></div>
                    <p className="text-gray-300">Escala + Rotación</p>
                  </div>

                  {/* Animación de Brillo */}
                  <div className="text-center space-y-4">
                    <div className={`w-20 h-20 bg-gradient-to-r from-[#5E17EB] to-[#9333EA] rounded-lg mx-auto transition-all duration-500 ${
                      isAnimating ? 'shadow-[0_0_30px_rgba(94,23,235,0.8)]' : 'shadow-none'
                    }`}></div>
                    <p className="text-gray-300">Brillo</p>
                  </div>

                  {/* Animación de Bounce */}
                  <div className="text-center space-y-4">
                    <div className={`w-20 h-20 bg-gradient-to-r from-[#5E17EB] to-[#9333EA] rounded-lg mx-auto transition-all duration-500 ${
                      isAnimating ? 'animate-bounce' : ''
                    }`}></div>
                    <p className="text-gray-300">Bounce</p>
                  </div>
                </div>

                <div className="text-center">
                  <Button 
                    onClick={startAnimation}
                    disabled={isAnimating}
                    className="bg-[#5E17EB] hover:bg-[#5E17EB]/90"
                  >
                    {isAnimating ? "Animando..." : "Iniciar Animaciones"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab Tema */}
          <TabsContent value="theme" className="space-y-6">
            <Card className="rounded-xl bg-[#1C1C1C] border border-[#374151]">
              <CardHeader>
                <CardTitle className="text-white">Configuración de Tema</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Switch de Tema */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Modo Oscuro/Claro</h3>
                    <div className="flex items-center justify-between p-4 bg-[#2a2a2c] rounded-lg">
                      <div className="flex items-center gap-3">
                        <Moon className="h-5 w-5 text-blue-400" />
                        <span className="text-gray-300">
                          Modo Oscuro
                        </span>
                      </div>
                      <Switch 
                        checked={true} 
                        onCheckedChange={() => {}}
                        className="data-[state=checked]:bg-[#5E17EB]"
                      />
                    </div>
                  </div>

                  {/* Colores del Tema */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Colores del Tema</h3>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="w-full h-12 bg-[#5E17EB] rounded-lg flex items-center justify-center text-white text-sm font-medium">
                        Primario
                      </div>
                      <div className="w-full h-12 bg-[#9333EA] rounded-lg flex items-center justify-center text-white text-sm font-medium">
                        Secundario
                      </div>
                      <div className="w-full h-12 bg-[#1C1C1C] border border-[#374151] rounded-lg flex items-center justify-center text-white text-sm font-medium">
                        Fondo
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Información del Proyecto */}
        <Card className="rounded-xl bg-[#1C1C1C] border border-[#374151]">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#5E17EB]" />
              Características Implementadas en NPS VOX
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Dashboard */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-[#5E17EB]" />
                  Dashboard NPS
                </h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Métricas de oportunidad</li>
                  <li>• Gráficos de distribución NPS</li>
                  <li>• Performance por canal</li>
                  <li>• Tabla de llamadas</li>
                  <li>• Filtros avanzados</li>
                  </ul>
                </div>

              {/* Agentes */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Users className="h-5 w-5 text-[#5E17EB]" />
                  Gestión de Agentes
                </h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Estructura jerárquica</li>
                  <li>• Agentes de voz y texto</li>
                  <li>• Formularios de creación</li>
                  <li>• Configuración avanzada</li>
                  <li>• Persistencia de datos</li>
                </ul>
                </div>

              {/* UI/UX */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-white flex items-center gap-2">
              <Palette className="h-5 w-5 text-[#5E17EB]" />
                  UI/UX Simplificada
                </h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Eliminación de glassmorphism</li>
                  <li>• Cards simplificados</li>
                  <li>• Mejor contraste</li>
                  <li>• Accesibilidad mejorada</li>
                  <li>• Diseño premium simple</li>
                </ul>
            </div>

              {/* Tecnologías */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Code className="h-5 w-5 text-[#5E17EB]" />
                  Tecnologías
                </h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Next.js 14</li>
                  <li>• React 18</li>
                  <li>• TypeScript</li>
                  <li>• Tailwind CSS</li>
                  <li>• Shadcn/ui</li>
                </ul>
            </div>

              {/* Características */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Zap className="h-5 w-5 text-[#5E17EB]" />
                  Características
                </h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Dark mode</li>
                  <li>• Responsive design</li>
                  <li>• Context API</li>
                  <li>• LocalStorage</li>
                  <li>• Recharts</li>
                </ul>
            </div>

              {/* Estado */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Settings className="h-5 w-5 text-[#5E17EB]" />
                  Estado del Proyecto
                </h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• ✅ Dashboard implementado</li>
                  <li>• ✅ Agentes funcionales</li>
                  <li>• ✅ UI simplificada</li>
                  <li>• ✅ Navegación jerárquica</li>
                  <li>• ✅ Formularios completos</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* New Typography Analysis */}
        <AnalisisTipografia />
      </div>
    </div>
  )
} 