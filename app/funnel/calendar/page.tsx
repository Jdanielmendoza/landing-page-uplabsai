
'use client'

import React from 'react'
import { Parallax } from 'react-scroll-parallax'

const CalendarPage = () => {
  React.useEffect(() => {
    // Estilos base de Cal.com
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = 'https://app.cal.com/embed/embed.css'
    document.head.appendChild(link)

    // Carga dinámica del SDK ESM de Cal.com e inicialización del embed inline
    ;(async () => {
      try {
        // Carga via UMD
        const script = document.createElement('script')
        script.src = 'https://app.cal.com/embed/embed.js'
        script.async = true
        script.onload = () => {
          // @ts-ignore
          if (window.Cal) {
            // @ts-ignore
            window.Cal('ui', { theme: 'dark' })
            // @ts-ignore
            window.Cal('inline', {
              elementOrSelector: '#cal-inline',
              calLink: 'your-org/discovery-call',
              config: { layout: 'month_view', theme: 'dark', hideEventTypeDetails: true },
            })
          }
        }
        document.body.appendChild(script)
      } catch {}
    })()

    return () => {
      document.head.removeChild(link)
    }
  }, [])

  return (
    <div className="bg-black text-white">
      <main className="relative bg-[#0A0A0A]">
        <section className="relative min-h-[70vh] py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <Parallax translateY={[-80, 80]} speed={0} className="absolute top-24 left-24">
              <div className="w-40 h-40 bg-[#7423FF]/40 rounded-full blur-3xl animate-pulse" />
            </Parallax>
            <Parallax translateY={[80, -80]} speed={0} className="absolute bottom-24 right-24">
              <div className="w-32 h-32 bg-[#6AB7FF]/40 rounded-full blur-2xl animate-pulse" />
            </Parallax>
          </div>

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
              <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Selecciona fecha y hora</span>
            </h1>
            <p className="text-gray-400 mt-3">Agenda tu Discovery Call (35m) por Google Meet. Zona horaria detectada automáticamente.</p>

            <div className="mt-10 sm:mt-12 md:mt-14 rounded-2xl border border-white/10 bg-[#0A0A0A]/80 backdrop-blur-md p-2 sm:p-4">
              <div id="cal-inline" style={{ minWidth: '320px', height: '720px' }} />
            </div>

            <div className="mt-8 flex justify-center">
              <a
                href="/home"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-2xl bg-gradient-to-r from-[#5E17EB] to-[#7423FF] hover:from-[#5E17EB]/90 hover:to-[#7423FF]/90 transition-all hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-[1.02]"
              >
                <span className="text-sm font-medium">Finalizar</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default CalendarPage


