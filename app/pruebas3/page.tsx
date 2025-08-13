'use client'

import React from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'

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

const Title = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">{children}</h2>
)

const SectionCard = ({ children }: { children: React.ReactNode }) => (
  <div className="group relative rounded-2xl border border-white/10 bg-[#0A0A0A]/80 backdrop-blur-md p-6 sm:p-8 overflow-hidden transition-all duration-500 hover:border-white/20 hover:bg-[#0A0A0A]">
    <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gradient-to-br from-[#5E17EB]/20 to-[#7423FF]/10 blur-3xl transition-all duration-700 group-hover:scale-125" />
    <div className="relative z-10">
      {children}
    </div>
  </div>
)

// Modelo 1 – Formulario conversacional (uno a la vez)
const ConversationalForm: React.FC = () => {
  const [index, setIndex] = React.useState(0)
  const [textValue, setTextValue] = React.useState<string>('')
  const [radioValue, setRadioValue] = React.useState<string>('')
  const [checks, setChecks] = React.useState<Record<string, boolean>>({})
  const current = QUESTIONS[index]
  return (
    <SectionCard>
      <Title>Modelo 1 · Conversacional</Title>
      <div className="mt-4 space-y-4">
        <div className="space-y-2">
          <Label className="text-gray-300">{current.title} {current.required && <span className="text-red-400">*</span>}</Label>
          {current.type === 'input' && (
            <Input
              value={textValue}
              onChange={(e) => setTextValue(e.target.value)}
              placeholder={current.placeholder}
              className="h-11 bg-[#1A1A1C] border-[#374151] text-white placeholder:text-gray-400 focus:border-[#5E17EB] focus:ring-1 focus:ring-[#5E17EB]"
            />
          )}
          {current.type === 'radio' && (
            <RadioGroup value={radioValue} onValueChange={setRadioValue} className="grid gap-3 mt-2">
              {current.options?.map((opt) => (
                <label key={opt.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1C] p-3 hover:bg-white/5 cursor-pointer">
                  <RadioGroupItem value={opt.value} className="border-[#4B5563] text-[#5E17EB]" />
                  <span className="text-gray-200 text-sm">{opt.label}</span>
                </label>
              ))}
            </RadioGroup>
          )}
          {current.type === 'checkbox' && (
            <div className="grid gap-3 mt-2">
              {current.options?.map((opt) => (
                <label key={opt.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1C] p-3 hover:bg-white/5 cursor-pointer">
                  <Checkbox
                    checked={!!checks[opt.value]}
                    onCheckedChange={(c) => setChecks((s) => ({ ...s, [opt.value]: Boolean(c) }))}
                    className="border-[#4B5563] data-[state=checked]:bg-[#5E17EB] data-[state=checked]:border-[#5E17EB]"
                  />
                  <span className="text-gray-200 text-sm">{opt.label}</span>
                </label>
              ))}
              {current.allowOther && (
                <Input
                  value={textValue}
                  onChange={(e) => setTextValue(e.target.value)}
                  placeholder="Otro (especificar)"
                  className="h-11 bg-[#1A1A1C] border-[#374151] text-white placeholder:text-gray-400 focus:border-[#5E17EB] focus:ring-1 focus:ring-[#5E17EB]"
                />
              )}
            </div>
          )}
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>Pregunta {index + 1} de {QUESTIONS.length}</span>
            <div className="h-1 w-28 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#5E17EB] to-[#7423FF]" style={{ width: `${((index + 1) / QUESTIONS.length) * 100}%` }} />
            </div>
          </div>
        </div>
        <div className="flex gap-3 justify-end">
          <button
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="px-4 h-10 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5"
          >Atrás</button>
          <button
            onClick={() => setIndex((i) => (i + 1 < QUESTIONS.length ? i + 1 : i))}
            className="px-5 h-10 rounded-xl bg-gradient-to-r from-[#5E17EB] to-[#7423FF] text-white hover:from-[#5E17EB]/90 hover:to-[#7423FF]/90"
          >Continuar</button>
        </div>
      </div>
    </SectionCard>
  )
}

// Modelo 2 – Wizard con pasos y tarjetas
const WizardForm: React.FC = () => {
  const [step, setStep] = React.useState(1)
  return (
    <SectionCard>
      <Title>Modelo 2 · Wizard</Title>
      <div className="mt-5">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`flex-1 h-2 rounded-full ${s <= step ? 'bg-gradient-to-r from-[#5E17EB] to-[#7423FF]' : 'bg-white/10'}`} />
          ))}
        </div>
        <div className="mt-6 grid gap-6">
          {step === 1 && (
            <div className="grid gap-5">
              {/* Q1 */}
              <div className="space-y-2">
                <Label className="text-gray-300">{QUESTIONS[0].title} <span className="text-red-400">*</span></Label>
                <Input className="h-11 bg-[#1A1A1C] border-[#374151] text-white" placeholder={QUESTIONS[0].placeholder} />
              </div>
              {/* Q2 */}
              <div className="space-y-2">
                <Label className="text-gray-300">{QUESTIONS[1].title} <span className="text-red-400">*</span></Label>
                <RadioGroup className="grid sm:grid-cols-2 gap-3">
                  {QUESTIONS[1].options?.map((o) => (
                    <label key={o.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1C] p-3 hover:bg-white/5 cursor-pointer">
                      <RadioGroupItem value={o.value} className="border-[#4B5563] text-[#5E17EB]" />
                      <span className="text-gray-200 text-sm">{o.label}</span>
                    </label>
                  ))}
                </RadioGroup>
              </div>
              {/* Q3 */}
              <div className="space-y-2">
                <Label className="text-gray-300">{QUESTIONS[2].title} <span className="text-red-400">*</span></Label>
                <RadioGroup className="grid sm:grid-cols-2 gap-3">
                  {QUESTIONS[2].options?.map((o) => (
                    <label key={o.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1C] p-3 hover:bg-white/5 cursor-pointer">
                      <RadioGroupItem value={o.value} className="border-[#4B5563] text-[#5E17EB]" />
                      <span className="text-gray-200 text-sm">{o.label}</span>
                    </label>
                  ))}
                </RadioGroup>
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="grid gap-5">
              {/* Q4 */}
              <div className="space-y-2">
                <Label className="text-gray-300">{QUESTIONS[3].title} <span className="text-red-400">*</span></Label>
                <RadioGroup className="grid sm:grid-cols-2 gap-3">
                  {QUESTIONS[3].options?.map((o) => (
                    <label key={o.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1C] p-3 hover:bg-white/5 cursor-pointer">
                      <RadioGroupItem value={o.value} className="border-[#4B5563] text-[#5E17EB]" />
                      <span className="text-gray-200 text-sm">{o.label}</span>
                    </label>
                  ))}
                </RadioGroup>
              </div>
              {/* Q5 */}
              <div className="space-y-2">
                <Label className="text-gray-300">{QUESTIONS[4].title} <span className="text-red-400">*</span></Label>
                <div className="grid sm:grid-cols-2 gap-3">
                  {QUESTIONS[4].options?.map((o) => (
                    <label key={o.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1C] p-3 hover:bg-white/5 cursor-pointer">
                      <Checkbox className="border-[#4B5563] data-[state=checked]:bg-[#5E17EB] data-[state=checked]:border-[#5E17EB]" />
                      <span className="text-gray-200 text-sm">{o.label}</span>
                    </label>
                  ))}
                </div>
                <Input className="mt-2 h-11 bg-[#1A1A1C] border-[#374151] text-white" placeholder="Otro (especificar)" />
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="grid gap-5">
              {/* Q6 */}
              <div className="space-y-2">
                <Label className="text-gray-300">{QUESTIONS[5].title} <span className="text-red-400">*</span></Label>
                <RadioGroup className="grid sm:grid-cols-3 gap-3">
                  {QUESTIONS[5].options?.map((o) => (
                    <label key={o.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1C] p-3 hover:bg-white/5 cursor-pointer">
                      <RadioGroupItem value={o.value} className="border-[#4B5563] text-[#5E17EB]" />
                      <span className="text-gray-200 text-sm">{o.label}</span>
                    </label>
                  ))}
                </RadioGroup>
              </div>
              {/* Q7 */}
              <div className="space-y-2">
                <Label className="text-gray-300">{QUESTIONS[6].title} <span className="text-red-400">*</span></Label>
                <RadioGroup className="grid sm:grid-cols-2 gap-3">
                  {QUESTIONS[6].options?.map((o) => (
                    <label key={o.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1C] p-3 hover:bg-white/5 cursor-pointer">
                      <RadioGroupItem value={o.value} className="border-[#4B5563] text-[#5E17EB]" />
                      <span className="text-gray-200 text-sm">{o.label}</span>
                    </label>
                  ))}
                </RadioGroup>
              </div>
              {/* Q8 */}
              <div className="space-y-2">
                <Label className="text-gray-300">{QUESTIONS[7].title} <span className="text-red-400">*</span></Label>
                <Input className="h-11 bg-[#1A1A1C] border-[#374151] text-white" placeholder={QUESTIONS[7].placeholder} />
              </div>
            </div>
          )}
          <div className="flex justify-between gap-3 pt-2">
            <button onClick={() => setStep((s) => Math.max(1, s - 1))} className="px-4 h-10 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5">Atrás</button>
            <button onClick={() => setStep((s) => Math.min(3, s + 1))} className="px-5 h-10 rounded-xl bg-gradient-to-r from-[#5E17EB] to-[#7423FF] text-white">{step === 3 ? 'Finalizar' : 'Siguiente'}</button>
          </div>
        </div>
      </div>
    </SectionCard>
  )
}

// Modelo 3 – Tarjetas con selección visual
const VisualChoiceForm: React.FC = () => {
  const [selected, setSelected] = React.useState<string>('voz')
  const options = (QUESTIONS[4].options ?? []).map(o => ({ key: o.value, title: o.label, desc: '' }))
  return (
    <SectionCard>
      <Title>Modelo 3 · Selección visual</Title>
      <div className="mt-5 grid sm:grid-cols-3 gap-4">
        {options.map((o) => (
          <button
            key={o.key}
            onClick={() => setSelected(o.key)}
            className={`text-left rounded-xl border p-4 transition-all ${selected === o.key ? 'border-[#5E17EB] bg-[#5E17EB]/10 shadow-[0_0_0_2px_rgba(94,23,235,0.3)]' : 'border-white/10 hover:bg-white/5'}`}
          >
            <div className="text-white font-medium">{o.title}</div>
            <div className="text-gray-400 text-sm">{o.desc}</div>
          </button>
        ))}
      </div>
      <div className="mt-5 flex justify-end">
        <button className="px-5 h-10 rounded-xl bg-gradient-to-r from-[#5E17EB] to-[#7423FF] text-white">Continuar</button>
      </div>
    </SectionCard>
  )
}

// Modelo 4 – Encuesta rápida con slider y emojis
const QuickSurveyForm: React.FC = () => {
  const [ai, setAi] = React.useState<string>('no')
  const [budget, setBudget] = React.useState<string>('no')
  return (
    <SectionCard>
      <Title>Modelo 4 · Encuesta rápida</Title>
      <div className="mt-4 grid gap-6">
        <div className="space-y-2">
          <Label className="text-gray-300">{QUESTIONS[5].title}</Label>
          <RadioGroup value={ai} onValueChange={setAi} className="grid sm:grid-cols-3 gap-3">
            {QUESTIONS[5].options?.map((o) => (
              <label key={o.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1C] p-3 hover:bg-white/5 cursor-pointer">
                <RadioGroupItem value={o.value} className="border-[#4B5563] text-[#5E17EB]" />
                <span className="text-gray-200 text-sm">{o.label}</span>
              </label>
            ))}
          </RadioGroup>
        </div>
        <div className="space-y-2">
          <Label className="text-gray-300">{QUESTIONS[6].title}</Label>
          <RadioGroup value={budget} onValueChange={setBudget} className="grid sm:grid-cols-2 gap-3">
            {QUESTIONS[6].options?.map((o) => (
              <label key={o.value} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1C] p-3 hover:bg-white/5 cursor-pointer">
                <RadioGroupItem value={o.value} className="border-[#4B5563] text-[#5E17EB]" />
                <span className="text-gray-200 text-sm">{o.label}</span>
              </label>
            ))}
          </RadioGroup>
        </div>
        <div className="flex justify-end">
          <button className="px-5 h-10 rounded-xl bg-gradient-to-r from-[#5E17EB] to-[#7423FF] text-white">Enviar</button>
        </div>
      </div>
    </SectionCard>
  )
}

// Modelo 5 – Formulario compacto por bloques
const CompactBlocksForm: React.FC = () => {
  return (
    <SectionCard>
      <Title>Modelo 5 · Compacto por bloques</Title>
      <div className="mt-5 grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-gray-300">{QUESTIONS[0].title}</Label>
          <Input className="h-10 bg-[#1A1A1C] border-[#374151] text-white" placeholder={QUESTIONS[0].placeholder} />
        </div>
        <div className="space-y-2">
          <Label className="text-gray-300">{QUESTIONS[7].title}</Label>
          <Input className="h-10 bg-[#1A1A1C] border-[#374151] text-white" placeholder={QUESTIONS[7].placeholder} />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label className="text-gray-300">Necesidad</Label>
          <Textarea className="min-h-[100px] bg-[#1A1A1C] border-[#374151] text-white" placeholder="Cuéntanos el caso" />
        </div>
        <div className="sm:col-span-2 grid sm:grid-cols-3 gap-3">
          {(QUESTIONS[4].options ?? []).map((o) => (
            <label key={o.value} className="flex items-center gap-3 rounded-xl border border-white/10 p-3 bg-[#121212] hover:bg-white/5 cursor-pointer">
              <Checkbox className="border-[#4B5563] data-[state=checked]:bg-[#5E17EB] data-[state=checked]:border-[#5E17EB]" />
              <span className="text-gray-200 text-sm">{o.label}</span>
            </label>
          ))}
        </div>
        <div className="sm:col-span-2 flex justify-end">
          <button className="px-5 h-10 rounded-xl bg-gradient-to-r from-[#5E17EB] to-[#7423FF] text-white">Continuar</button>
        </div>
      </div>
    </SectionCard>
  )
}

const Page = () => {
  return (
    <div className="bg-black text-white">
      <main className="relative bg-[#0A0A0A]">
        <section className="relative py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8 sm:mb-12">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">Pruebas UI · Formularios Interactivos</h1>
              <p className="text-gray-400 mt-2">5 modelos UX para elegir. Estilo oscuro, micro-animaciones y enfoque mobile-first.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:gap-8">
              <ConversationalForm />
              <WizardForm />
              <VisualChoiceForm />
              <QuickSurveyForm />
              <CompactBlocksForm />
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Page


