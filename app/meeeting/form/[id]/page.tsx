'use client'

import React from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Parallax } from 'react-scroll-parallax'
import { ArrowLeft, ArrowRight } from 'lucide-react'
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
  { id: 1, title: 'What is your name and your company name?', required: true, type: 'input', placeholder: 'Company Name' },
  { id: 2, title: 'How many employees does your company currently have?', required: true, type: 'radio', options: [
    { value: '1-5', label: '1–5' },
    { value: '6-20', label: '6–20' },
    { value: '21-50', label: '21–50' },
    { value: '50+', label: 'More than 50' },
  ]},
  { id: 3, title: 'What is your approximate monthly revenue?', required: true, type: 'radio', options: [
    { value: '<10k', label: 'Less than $10,000' },
    { value: '10-50k', label: '$10,000 – $50,000' },
    { value: '50-150k', label: '$50,000 – $150,000' },
    { value: '>150k', label: 'More than $150,000' },
  ]},
  { id: 4, title: 'What is your position in the company?', required: true, type: 'radio', options: [
    { value: 'ceo', label: 'Founder / CEO' },
    { value: 'director', label: 'Manager / Director' },
    { value: 'marketing', label: 'Marketing / Sales Manager' },
    { value: 'otro', label: 'Other' },
  ]},
  { id: 5, title: 'What type of processes would you like to automate with AI?', required: true, type: 'checkbox', options: [
    { value: 'atencion', label: 'Customer Service' },
    { value: 'leads', label: 'Lead Generation' },
    { value: 'ventas360', label: 'Sales 360' },
    { value: 'encuestas', label: 'Satisfaction Surveys (NPS/CSAT)' },
    { value: 'cobranza', label: 'Collections or payment follow-up' },
  ], allowOther: true },
  { id: 6, title: 'Does your company already use any Artificial Intelligence or Automation system?', required: true, type: 'radio', options: [
    { value: 'si', label: 'Yes' },
    { value: 'no', label: 'No' },
    { value: 'proceso', label: 'We are in the process' },
  ]},
  { id: 7, title: 'Is it within your possibilities to invest from $3,000 USD in an AI automation solution?', required: true, type: 'radio', options: [
    { value: 'si', label: 'Yes, immediately' },
    { value: 'no', label: 'Not at this time' },
  ]},
  { id: 8, title: 'What CRM system does your company currently use (if applicable)?', required: true, type: 'input', placeholder: 'Ex: HubSpot, SAP, Salesforce, Middleware...' },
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
        if (other) selected.push(`Other: ${other}`)
        answer = selected.join(', ')
      }
      readable[`${q.id}. ${q.title}`] = answer || '(no answer)'
    }
    return readable
  } catch {
    return null
  }
}

const MeetingFormPage = () => {
  const params = useParams() as { id?: string | string[] }
  const router = useRouter()
  const step = Number(Array.isArray(params?.id) ? params.id?.[0] : (params?.id ?? '1')) || 1
  const question = QUESTIONS.find(q => q.id === step) ?? QUESTIONS[0]

  const [textValue, setTextValue] = React.useState<string>('')
  const [radioValue, setRadioValue] = React.useState<string>('')
  const [checks, setChecks] = React.useState<Record<string, boolean>>({})
  const [error, setError] = React.useState<string>('')
  const STORAGE_KEY = 'meeting_form_v1'

  const contentRef = React.useRef<HTMLDivElement>(null)
  const progressFillRef = React.useRef<HTMLDivElement>(null)

  React.useLayoutEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(contentRef.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' })
    }
    if (progressFillRef.current) {
      const pct = (question.id / TOTAL_STEPS) * 100
      gsap.to(progressFillRef.current, { width: `${pct}%`, duration: 0.35, ease: 'power2.out' })
    }
  }, [question.id])

  React.useLayoutEffect(() => {
    const el = document.getElementById('cta-meeting-continue')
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
      if (question.type === 'input' && !textValue.trim()) return setError('This field is required')
      if (question.type === 'radio' && !radioValue) return setError('Select an option')
      if (question.type === 'checkbox') {
        const anyChecked = Object.values(checks).some(Boolean)
        if (!anyChecked && !textValue.trim()) return setError('Select at least one option')
      }
    }
    setError('')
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
          stage: 'meeting',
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
        <section className="relative min-h-screen sm:min-h-[60vh] flex flex-col justify-center sm:justify-start py-12 pb-20 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <Parallax translateY={[-80, 80]} speed={0} className="absolute top-24 left-24">
              <div className="w-40 h-40 bg-[#7423FF]/40 rounded-full blur-3xl animate-pulse" />
            </Parallax>
            <Parallax translateY={[80, -80]} speed={0} className="absolute bottom-24 right-24">
              <div className="w-32 h-32 bg-[#6AB7FF]/40 rounded-full blur-2xl animate-pulse" />
            </Parallax>
          </div>

          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center w-full">
            <div className="mb-6">
                             <div className="fixed top-20 left-0 right-0 z-50 lg:fixed lg:top-20 lg:left-0 lg:right-0 lg:z-50 sm:relative sm:mt-10 h-2 bg-white/10 overflow-hidden">
                <div ref={progressFillRef} id="progress-fill" className="h-full bg-gradient-to-r from-[#5E17EB] to-[#7423FF]" style={{ width: 0 }} />
              </div>
            </div>
                         <h2 className="mt-24 sm:mt-16 md:mt-20 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
              <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Schedule Meeting</span>
            </h2>
            <div ref={contentRef} className="mt-5 sm:mt-7 md:mt-9 rounded-2xl border bg-[#1C1C1C] border-[#374151] p-6 sm:p-8 backdrop-blur-md">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <button onClick={goBack} aria-label="Back" className="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-[#5500FF] bg-[#5500FF]/20 hover:bg-[#5500FF]/30 text-[#5500FF] hover:text-[#5500FF] transition-all duration-200">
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
                    className="h-11 bg-[#2a2a2c] border-[#47505C] text-white placeholder:text-gray-400 focus:border-[#5E17EB] focus:ring-1 focus:ring-[#5E17EB]"
                  />
                )}

                {question.type === 'radio' && (
                  <RadioGroup value={radioValue} onValueChange={(v) => { setRadioValue(v); persist({ radio: v }) }} className={`grid gap-3 mt-2 ${radioGridCols}`}>
                    {question.options?.map((opt) => (
                      <label key={opt.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#2a2a2c] p-3 hover:bg-[#374151] cursor-pointer">
                        <RadioGroupItem value={opt.value} className="border-[#4B5563] text-[#5E17EB]" />
                        <span className="text-gray-200 text-sm">{opt.label}</span>
                      </label>
                    ))}
                  </RadioGroup>
                )}

                {question.type === 'checkbox' && (
                  <div className={`grid gap-3 mt-2 ${radioGridCols}`}>
                    {question.options?.map((opt) => (
                      <label key={opt.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#2a2a2c] p-3 hover:bg-[#374151] cursor-pointer">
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
                        placeholder="Other (specify)"
                        className="h-11 bg-[#2a2a2c] border-[#47505C] text-white placeholder:text-gray-400 focus:border-[#5E17EB] focus:ring-1 focus:ring-[#5E17EB] mt-1"
                      />
                    )}
                  </div>
                )}

                {error && <p className="text-sm text-red-400 pt-1">{error}</p>}
              </div>

                                          </div>
             
             <div className="mt-8 flex items-center justify-center">
               <button
                 id="cta-meeting-continue"
                 data-section="meeting-form"
                 onClick={validateAndContinue}
                 className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-2xl bg-gradient-to-r from-[#5E17EB] to-[#7423FF] hover:from-[#5E17EB]/90 hover:to-[#7423FF]/90 transition-all hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-[1.02] w-full sm:w-auto"
               >
                 <span className="text-sm font-medium">Continue</span>
                 <ArrowRight className="w-4 h-4" />
               </button>
             </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default MeetingFormPage


