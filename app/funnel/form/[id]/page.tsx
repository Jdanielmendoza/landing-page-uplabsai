'use client'

import React from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Parallax } from 'react-scroll-parallax'
import { ArrowLeft } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { gsap } from 'gsap'

type QuestionOption = { value: string; label: string }
type Question = {
  id: number
  title: string
  required?: boolean
  type: 'input' | 'radio' | 'checkbox'
  placeholder?: string
  options?: QuestionOption[]
  allowOther?: boolean
}

const TOTAL_STEPS = 8

const QUESTIONS: Question[] = [
  { id: 1, title: '¿Cuál es tu nombre y el de tu empresa?', required: true, type: 'input', placeholder: 'Nombre de Empresa' },
  { id: 2, title: '¿Cuántos empleados tiene tu empresa actualmente?', required: true, type: 'radio', options: [
    { value: '1-5', label: '1–5' },
    { value: '6-20', label: '6–20' },
    { value: '21-50', label: '21–50' },
    { value: '50+', label: 'Más de 50' },
  ]},
  { id: 3, title: '¿Cuál es tu facturación mensual aproximada?', required: true, type: 'radio', options: [
    { value: '<10k', label: 'Menos de $10,000' },
    { value: '10-50k', label: '$10,000 – $50,000' },
    { value: '50-150k', label: '$50,000 – $150,000' },
    { value: '>150k', label: 'Más de $150,000' },
  ]},
  { id: 4, title: '¿Cuál es tu cargo en la empresa?', required: true, type: 'radio', options: [
    { value: 'ceo', label: 'Fundador / CEO' },
    { value: 'director', label: 'Gerente / Director' },
    { value: 'marketing', label: 'Encargado de Marketing / Comercial' },
    { value: 'otro', label: 'Otro' },
  ]},
  { id: 5, title: '¿Qué tipo de procesos te gustaría automatizar con IA?', required: true, type: 'checkbox', options: [
    { value: 'atencion', label: 'Atención al cliente' },
    { value: 'leads', label: 'Generación de Leads' },
    { value: 'ventas360', label: 'Ventas 360' },
    { value: 'encuestas', label: 'Encuestas de satisfacción (NPS/CSAT)' },
    { value: 'cobranza', label: 'Cobranza o seguimiento de pagos' },
  ], allowOther: true },
  { id: 6, title: '¿Tu empresa ya usa algún sistema de Inteligencia Artificial o Automatización?', required: true, type: 'radio', options: [
    { value: 'si', label: 'Sí' },
    { value: 'no', label: 'No' },
    { value: 'proceso', label: 'Estamos en proceso' },
  ]},
  { id: 7, title: '¿Está dentro de tus posibilidades invertir desde $3,000 USD en una solución de automatización con IA?', required: true, type: 'radio', options: [
    { value: 'si', label: 'Sí, inmediatamente' },
    { value: 'no', label: 'No en este momento' },
  ]},
  { id: 8, title: '¿Qué sistema de CRM utiliza actualmente tu empresa (si aplica)?', required: true, type: 'input', placeholder: 'Ej: HubSpot, SAP, Salesforce, Middleware...' },
]

const WEBHOOK_URL = 'https://uplabsain8n.com/webhook/b097daa8-f42c-4bf0-88de-3537f3f05062'

function buildReadableAnswers(storageKey: string) {
  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) return null
    const saved: Record<number, { text?: string; radio?: string; checks?: Record<string, boolean> }> = JSON.parse(raw)
    const readable: Record<string, string> = {}
    for (const q of QUESTIONS) {
      const entry = saved[q.id] || {}
      let answer = ''
      if (q.type === 'input') {
        answer = (entry.text || '').trim()
      } else if (q.type === 'radio') {
        const val = entry.radio || ''
        const label = q.options?.find(o => o.value === val)?.label
        answer = label || val
      } else if (q.type === 'checkbox') {
        const checks = entry.checks || {}
        const selected = (q.options || [])
          .filter(o => checks[o.value])
          .map(o => o.label)
        const other = (entry.text || '').trim()
        if (other) selected.push(`Otro: ${other}`)
        answer = selected.join(', ')
      }
      readable[`${q.id}. ${q.title}`] = answer || '(sin respuesta)'
    }
    return readable
  } catch {
    return null
  }
}

const FunnelFormPage = () => {
  const params = useParams() as { id?: string | string[] }
  const router = useRouter()
  const step = Number(Array.isArray(params?.id) ? params.id?.[0] : (params?.id ?? '1')) || 1
  const question = QUESTIONS.find(q => q.id === step) ?? QUESTIONS[0]

  const [textValue, setTextValue] = React.useState<string>('')
  const [radioValue, setRadioValue] = React.useState<string>('')
  const [checks, setChecks] = React.useState<Record<string, boolean>>({})
  const [error, setError] = React.useState<string>('')
  const STORAGE_KEY = 'funnel_form_v1'

  const contentRef = React.useRef<HTMLDivElement>(null)
  const progressFillRef = React.useRef<HTMLDivElement>(null)

  React.useLayoutEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }
      )
    }
    if (progressFillRef.current) {
      const pct = (question.id / TOTAL_STEPS) * 100
      gsap.to(progressFillRef.current, { width: `${pct}%`, duration: 0.35, ease: 'power2.out' })
    }
  }, [question.id])

  React.useLayoutEffect(() => {
    const el = document.getElementById('cta-funnel-continue')
    if (!el) return
    const onEnter = () => gsap.to(el, { y: -2, scale: 1.02, boxShadow: '0 0 24px rgba(116,35,255,.25)', duration: 0.18 })
    const onLeave = () => gsap.to(el, { y: 0, scale: 1, boxShadow: '0 0 0 rgba(0,0,0,0)', duration: 0.18 })
    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mouseenter', onEnter)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  // Load saved state for current question
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const saved: Record<number, { text?: string; radio?: string; checks?: Record<string, boolean> }> = JSON.parse(raw)
      const q = saved[question.id]
      if (!q) return
      if (q.text) setTextValue(q.text)
      if (q.radio) setRadioValue(q.radio)
      if (q.checks) setChecks(q.checks)
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id])

  const persist = (partial: { text?: string; radio?: string; checks?: Record<string, boolean> }) => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      const saved: Record<number, { text?: string; radio?: string; checks?: Record<string, boolean> }> = raw ? JSON.parse(raw) : {}
      saved[question.id] = { ...(saved[question.id] || {}), ...partial }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
    } catch {}
  }

  const validateAndContinue = async () => {
    if (question.required) {
      if (question.type === 'input' && !textValue.trim()) return setError('Este campo es requerido')
      if (question.type === 'radio' && !radioValue) return setError('Selecciona una opción')
      if (question.type === 'checkbox') {
        const anyChecked = Object.values(checks).some(Boolean)
        if (!anyChecked && !textValue.trim()) return setError('Selecciona al menos una opción')
      }
    }
    setError('')
    // persist before moving
    persist({ text: textValue, radio: radioValue, checks })
    const next = step + 1
    if (next <= TOTAL_STEPS) router.push(`/meeeting/form/${next}`)
    else {
      try {
        const funnelReadable = buildReadableAnswers('funnel_form_v1')
        const meetingReadable = buildReadableAnswers('meeting_form_v1')
        const funnelRaw = localStorage.getItem('funnel_form_v1')
        const meetingRaw = localStorage.getItem('meeting_form_v1')
        const payload = {
          source: 'uplabsai-landing',
          event: 'form_complete',
          stage: 'funnel',
          timestamp: new Date().toISOString(),
          url: typeof window !== 'undefined' ? window.location.href : '',
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
          funnelAnswersReadable: funnelReadable,
          meetingAnswersReadable: meetingReadable,
          funnelAnswersRaw: funnelRaw ? JSON.parse(funnelRaw) : null,
          meetingAnswersRaw: meetingRaw ? JSON.parse(meetingRaw) : null,
        }
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 3000)
        await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true,
          signal: controller.signal,
          mode: 'cors',
        })
        clearTimeout(timeoutId)
      } catch {}
      router.push('/consulting/calendar')
    }
  }

  const goBack = () => {
    persist({ text: textValue, radio: radioValue, checks })
    const prev = step - 1
    if (prev >= 1) router.push(`/meeeting/form/${prev}`)
    else router.push('/consulting')
  }

  const radioGridCols = question.options?.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'

  return (
    <div className="bg-black text-white">
      <main className="relative bg-[#0A0A0A]">
        <section className="relative min-h-[60vh] py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
          {/* Background subtle circles */}
          <div className="absolute inset-0 opacity-10">
            <Parallax translateY={[-80, 80]} speed={0} className="absolute top-24 left-24">
              <div className="w-40 h-40 bg-[#7423FF]/40 rounded-full blur-3xl animate-pulse" />
            </Parallax>
            <Parallax translateY={[80, -80]} speed={0} className="absolute bottom-24 right-24">
              <div className="w-32 h-32 bg-[#6AB7FF]/40 rounded-full blur-2xl animate-pulse" />
            </Parallax>
          </div>

          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
            {/* Progress */}
            <div className="mb-6">
              <div className="text-xs text-gray-400">Pregunta {question.id} de {TOTAL_STEPS}</div>
              <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">
                <div ref={progressFillRef} id="progress-fill" className="h-full bg-gradient-to-r from-[#5E17EB] to-[#7423FF]" style={{ width: 0 }} />
              </div>
            </div>
            <h2 className="mt-12 sm:mt-16 md:mt-20 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
              <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Agendar Reunión</span>
            </h2>

            <div ref={contentRef} className="mt-10 sm:mt-12 md:mt-14 rounded-2xl border bg-[#05000E]/90 border-[#1A1A1C] p-6 sm:p-8 backdrop-blur-md shadow-2xl/20">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <button
                  onClick={goBack}
                  aria-label="Volver"
                  className="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-gray-200"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="flex-1" />
              </div>
              <h1 className="mt-4 text-xl sm:text-2xl font-semibold tracking-tight">{question.title} <span className="text-red-400">{question.required ? '*' : ''}</span></h1>

              <div className="mt-6 space-y-4">
                {question.type === 'input' && (
                  <Input
                    value={textValue}
                    onChange={(e) => { setTextValue(e.target.value); persist({ text: e.target.value }) }}
                    placeholder={question.placeholder}
                    className="h-11 bg-[#1A1A1C] border-[#374151] text-white placeholder:text-gray-400 focus:border-[#5E17EB] focus:ring-1 focus:ring-[#5E17EB]"
                  />
                )}

                {question.type === 'radio' && (
                  <RadioGroup value={radioValue} onValueChange={(v) => { setRadioValue(v); persist({ radio: v }) }} className={`grid gap-3 mt-2 ${radioGridCols}`}>
                    {question.options?.map((opt) => (
                      <label key={opt.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1C] p-3 hover:bg-white/5 cursor-pointer">
                        <RadioGroupItem value={opt.value} className="border-[#4B5563] text-[#5E17EB]" />
                        <span className="text-gray-200 text-sm">{opt.label}</span>
                      </label>
                    ))}
                  </RadioGroup>
                )}

                {question.type === 'checkbox' && (
                  <div className={`grid gap-3 mt-2 ${radioGridCols}`}>
                    {question.options?.map((opt) => (
                      <label key={opt.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1C] p-3 hover:bg-white/5 cursor-pointer">
                        <Checkbox
                          checked={!!checks[opt.value]}
                          onCheckedChange={(c) => {
                            const next = { ...checks, [opt.value]: Boolean(c) }
                            setChecks(next)
                            persist({ checks: next })
                          }}
                          className="border-[#4B5563] data-[state=checked]:bg-[#5E17EB] data-[state=checked]:border-[#5E17EB]"
                        />
                        <span className="text-gray-200 text-sm">{opt.label}</span>
                      </label>
                    ))}
                    {question.allowOther && (
                      <Input
                        value={textValue}
                        onChange={(e) => { setTextValue(e.target.value); persist({ text: e.target.value }) }}
                        placeholder="Otro (especificar)"
                        className="h-11 bg-[#1A1A1C] border-[#374151] text-white placeholder:text-gray-400 focus:border-[#5E17EB] focus:ring-1 focus:ring-[#5E17EB] mt-1"
                      />
                    )}
                  </div>
                )}

                {error && <p className="text-sm text-red-400 pt-1">{error}</p>}
              </div>

              <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
                <button
                  id="cta-funnel-continue"
                  onClick={validateAndContinue}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-2xl bg-gradient-to-r from-[#5E17EB] to-[#7423FF] hover:from-[#5E17EB]/90 hover:to-[#7423FF]/90 transition-all w-full sm:w-auto"
                >
                  <span className="text-sm font-medium">Continuar</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default FunnelFormPage


