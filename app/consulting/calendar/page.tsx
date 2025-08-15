'use client'

import React from 'react'
import { Parallax } from 'react-scroll-parallax'
import Cal, { getCalApi } from '@calcom/embed-react'
import { useRouter } from 'next/navigation'
import { gsap } from 'gsap'

// Human-friendly mapping of questions and option labels
const QUESTIONS_META: Array<{
  id: number
  title: string
  type: 'input' | 'radio' | 'checkbox'
  options?: Record<string, string>
}> = [
  { id: 1, title: 'Nombre y empresa', type: 'input' },
  { id: 2, title: 'Número de empleados', type: 'radio', options: { '1-5': '1–5', '6-20': '6–20', '21-50': '21–50', '50+': 'Más de 50' } },
  { id: 3, title: 'Facturación mensual aproximada', type: 'radio', options: { '<10k': 'Menos de $10,000', '10-50k': '$10,000 – $50,000', '50-150k': '$50,000 – $150,000', '>150k': 'Más de $150,000' } },
  { id: 4, title: 'Cargo en la empresa', type: 'radio', options: { ceo: 'Fundador / CEO', director: 'Gerente / Director', marketing: 'Encargado de Marketing / Comercial', otro: 'Otro' } },
  { id: 5, title: 'Procesos a automatizar con IA', type: 'checkbox', options: { atencion: 'Atención al cliente', leads: 'Generación de Leads', ventas360: 'Ventas 360', encuestas: 'Encuestas de satisfacción (NPS/CSAT)', cobranza: 'Cobranza o seguimiento de pagos' } },
  { id: 6, title: '¿Usa IA/Automatización actualmente?', type: 'radio', options: { si: 'Sí', no: 'No', proceso: 'Estamos en proceso' } },
  { id: 7, title: '¿Puede invertir desde $3,000 USD?', type: 'radio', options: { si: 'Sí, inmediatamente', no: 'No en este momento' } },
  { id: 8, title: 'CRM actual (si aplica)', type: 'input' },
]

function buildReadableAnswers(storageKey: string) {
  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) return null
    const saved: Record<number, { text?: string; radio?: string; checks?: Record<string, boolean> }> = JSON.parse(raw)
    const readable: Record<string, string> = {}
    for (const meta of QUESTIONS_META) {
      const entry = saved[meta.id] || {}
      let answer = ''
      if (meta.type === 'input') {
        answer = (entry.text || '').trim()
      } else if (meta.type === 'radio') {
        const val = entry.radio || ''
        answer = (meta.options && meta.options[val]) || val
      } else if (meta.type === 'checkbox') {
        const checks = entry.checks || {}
        const selected = Object.entries(checks)
          .filter(([, v]) => Boolean(v))
          .map(([k]) => (meta.options && meta.options[k]) || k)
        const other = (entry.text || '').trim()
        if (other) selected.push(`Otro: ${other}`)
        answer = selected.join(', ')
      }
      readable[`${meta.id}. ${meta.title}`] = answer || '(sin respuesta)'
    }
    return readable
  } catch {
    return null
  }
}

const WEBHOOK_URL = 'https://uplabsain8n.com/webhook/b097daa8-f42c-4bf0-88de-3537f3f05062'

const CalendarPage = () => {
  useRouter() // kept in case of future navigation needs

  React.useEffect(() => {
    ; (async function () {
      const cal = await getCalApi({ namespace: 'discovery-call-es' })
      cal('ui', { theme: 'dark', hideEventTypeDetails: true, layout: 'month_view' })
    })()
  }, [])

  React.useLayoutEffect(() => {
    const el = document.querySelector('.calendar-shell') as HTMLElement | null
    if (!el) return
    gsap.fromTo(el, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' })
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
              <div className="w-32 h-32 bg-\[#6AB7FF\]/40 rounded-full blur-2xl animate-pulse" />
            </Parallax>
          </div>

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
              <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Selecciona fecha y hora</span>
            </h1>
            <p className="text-gray-400 mt-3">Agenda tu Discovery Call (45m) por Google Meet. Zona horaria detectada automáticamente.</p>

            <div className="calendar-shell mt-10 sm:mt-12 md:mt-14 rounded-2xl border border-white/10 bg-[#0A0A0A]/80 backdrop-blur-md p-2 sm:p-4 w-full" style={{ height: '70vh', minHeight: 560 }}>
              <Cal namespace="discovery-call-es"
                calLink="uplabs-ai/discovery-call-es"
                style={{ width: "100%", height: "100%", overflow: "scroll" }}
                config={{ "layout": "month_view" }}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default CalendarPage


