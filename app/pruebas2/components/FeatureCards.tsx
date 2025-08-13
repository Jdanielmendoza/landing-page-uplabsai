'use client'

import { Mic, MessageSquare, Zap, Plug, Database, BarChart3 } from 'lucide-react'

const cards = [
  {
    icon: Mic,
    title: "Voz",
    description: "Descripción breve y clara del módulo.",
    gradient: "from-purple-600/20 to-indigo-600/20",
    borderColor: "border-purple-500/20",
    hoverGradient: "hover:from-purple-600/30 hover:to-indigo-600/30",
    hoverBorder: "hover:border-purple-500/30",
    iconColor: "text-project-violet300"
  },
  {
    icon: MessageSquare,
    title: "Texto",
    description: "Descripción breve y clara del módulo.",
    gradient: "from-blue-600/20 to-cyan-600/20",
    borderColor: "border-blue-500/20",
    hoverGradient: "hover:from-blue-600/30 hover:to-cyan-600/30",
    hoverBorder: "hover:border-blue-500/30",
    iconColor: "text-projectTertiary-6"
  },
  {
    icon: Zap,
    title: "Híbrido",
    description: "Descripción breve y clara del módulo.",
    gradient: "from-emerald-600/20 to-teal-600/20",
    borderColor: "border-emerald-500/20",
    hoverGradient: "hover:from-emerald-600/30 hover:to-teal-600/30",
    hoverBorder: "hover:border-emerald-500/30",
    iconColor: "text-project-emerald400"
  },
  {
    icon: Plug,
    title: "Integraciones",
    description: "Descripción breve y clara del módulo.",
    gradient: "from-violet-600/20 to-purple-600/20",
    borderColor: "border-violet-500/20",
    hoverGradient: "hover:from-violet-600/30 hover:to-purple-600/30",
    hoverBorder: "hover:border-violet-500/30",
    iconColor: "text-project-violet300"
  },
  {
    icon: Database,
    title: "Datos en tiempo real",
    description: "Descripción breve y clara del módulo.",
    gradient: "from-orange-600/20 to-red-600/20",
    borderColor: "border-orange-500/20",
    hoverGradient: "hover:from-orange-600/30 hover:to-red-600/30",
    hoverBorder: "hover:border-orange-500/30",
    iconColor: "text-projectTertiary-6"
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Descripción breve y clara del módulo.",
    gradient: "from-teal-600/20 to-green-600/20",
    borderColor: "border-teal-500/20",
    hoverGradient: "hover:from-teal-600/30 hover:to-green-600/30",
    hoverBorder: "hover:border-teal-500/30",
    iconColor: "text-project-emerald400"
  }
]

export function FeatureCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <div 
            key={index} 
            className={`group relative bg-gradient-to-br ${card.gradient} border ${card.borderColor} rounded-xl p-6 backdrop-blur-sm transition-all duration-300 ${card.hoverGradient} ${card.hoverBorder} overflow-hidden`}
          >
            <div className="flex items-start gap-4">
              <div className={`inline-flex items-center justify-center bg-white/10 p-3 rounded-lg`}>
                <Icon className={`h-6 w-6 ${card.iconColor}`} />
              </div>
              <div className="flex-1">
                <h5 className="text-lg font-semibold text-white mb-1">{card.title}</h5>
                <p className="text-gray-400 text-sm">{card.description}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
