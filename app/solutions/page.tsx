"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Parallax, ParallaxProvider } from "react-scroll-parallax"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { 
  DollarSign, 
  HeartHandshake, 
  BadgePercent, 
  MessageCircleQuestion, 
  BotMessageSquare, 
  ChevronRight,
  ChevronDown,
  Mic,
  MessageSquare,
  Cog,
  ScrollText,
  Target,
  Zap,
  ShieldCheck,
  BotMessageSquare as BotIcon,
  BarChart3,
  Award,
  Users,
  PhoneCall,
  Linkedin,
  Instagram,
  Mail,
  ShieldCheck as ShieldIcon,
  Workflow
} from "lucide-react"
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// Helper: HEX (#RRGGBB/#RGB) -> rgba(r,g,b,alpha)
function hexToRgba(hex: string, alpha: number): string {
  let h = hex.trim()
  if (!h) return `rgba(0,0,0,${alpha})`
  if (h[0] === '#') h = h.slice(1)
  if (h.length === 3) {
    h = h.split('').map(ch => ch + ch).join('')
  }
  const intVal = parseInt(h, 16)
  const r = (intVal >> 16) & 255
  const g = (intVal >> 8) & 255
  const b = intVal & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function ThreePreview({ accent, variant }: { accent: string; variant: ThreeVariant }) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef<number | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    // No scene.background, use renderer.setClearColor instead for transparency

    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000)
    camera.position.z = 25 // Set camera position matching home

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setClearColor(0x000000, 0) // Fully transparent background matching home
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.enablePan = false
    controls.enableZoom = false
    controls.autoRotate = true
    controls.autoRotateSpeed = 0.6 // Consistent auto-rotation speed with home default
    controls.minDistance = 20 // Added from home config
    controls.maxDistance = 40 // Added from home config
    controls.minPolarAngle = Math.PI / 3 // Added from home config
    controls.maxPolarAngle = 2 * Math.PI / 3 // Added from home config

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)
    const dirKey = new THREE.DirectionalLight(0xffffff, 0.6)
    dirKey.position.set(10, 10, 10)
    scene.add(dirKey)
    const dirFill = new THREE.DirectionalLight(0xffffff, 0.3)
    dirFill.position.set(-10, -5, 8)
    scene.add(dirFill)

    // Helpers to track disposables
    const disposables: Array<THREE.BufferGeometry | THREE.Material | THREE.Texture> = []
    let pmrem: THREE.PMREMGenerator | null = null
    let envRT: THREE.WebGLRenderTarget<THREE.Texture> | null = null

    // Builders per variant
    const buildLeads = () => {
      const particlesGeometry = new THREE.BufferGeometry()
      const particlesCount = 5000
      const posArray = new Float32Array(particlesCount * 3)
      for (let i = 0; i < particlesCount; i++) {
        const i3 = i * 3
        let theta = Math.acos(THREE.MathUtils.randFloatSpread(2))
        let phi = THREE.MathUtils.randFloatSpread(360)
        posArray[i3] = 10 * Math.sin(theta) * Math.cos(phi)
        posArray[i3 + 1] = 10 * Math.sin(theta) * Math.sin(phi)
        posArray[i3 + 2] = 10 * Math.cos(phi)
      }
      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3))
      const particlesMaterial = new THREE.PointsMaterial({
        size: 0.1,
        color: new THREE.Color(accent),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })
      const points = new THREE.Points(particlesGeometry, particlesMaterial)
      scene.add(points)
      disposables.push(particlesGeometry, particlesMaterial)
      // Pulse animation via scale
      return {
        update: (t: number) => {
          const s = 1 + 0.04 * Math.sin(t * 1.5)
          points.scale.set(s, s, s)
        },
      }
    }

    const buildSupport = () => {
      // Particle sphere (similar a Leads, con variación de tamaño y rotación)
      const particlesGeometry = new THREE.BufferGeometry()
      const particlesCount = 5000
      const posArray = new Float32Array(particlesCount * 3)
      for (let i = 0; i < particlesCount; i++) {
        const i3 = i * 3
        let theta = Math.acos(THREE.MathUtils.randFloatSpread(2))
        let phi = THREE.MathUtils.randFloatSpread(360)
        posArray[i3] = 10 * Math.sin(theta) * Math.cos(phi)
        posArray[i3 + 1] = 10 * Math.sin(theta) * Math.sin(phi)
        posArray[i3 + 2] = 10 * Math.cos(phi)
      }
      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3))
      const particlesMaterial = new THREE.PointsMaterial({
        size: 0.09,
        color: new THREE.Color(accent),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })
      const points = new THREE.Points(particlesGeometry, particlesMaterial)
      scene.add(points)
      disposables.push(particlesGeometry, particlesMaterial)
      return {
        update: (t: number) => {
          points.rotation.x += 0.003
          points.rotation.y += 0.004
        },
      }
    }

    const buildCollections = () => {
      // TorusKnot metallic + wireframe overlay
      const geo = new THREE.TorusKnotGeometry(8, 2.2, 220, 28)
      const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(accent), metalness: 0.9, roughness: 0.25 })
      const mesh = new THREE.Mesh(geo, mat)
      scene.add(mesh)
      const wireMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(accent).offsetHSL(0, 0, 0.2), wireframe: true, transparent: true, opacity: 0.3 })
      const wire = new THREE.Mesh(geo, wireMat)
      scene.add(wire)
      disposables.push(geo, mat, wireMat)
      return {
        update: (t: number) => {
          mesh.rotation.y += 0.01
          wire.rotation.y += 0.01
          mat.roughness = 0.2 + 0.05 * (Math.sin(t * 1.2) * 0.5 + 0.5)
        },
      }
    }

    const buildSurveys = () => {
      // Breathing particle cloud (not on shell, more dispersed)
      const geometry = new THREE.BufferGeometry()
      const count = 4000
      const positions = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        const i3 = i * 3
        const r = 12 * Math.cbrt(Math.random())
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(THREE.MathUtils.randFloatSpread(2))
        positions[i3] = r * Math.sin(phi) * Math.cos(theta)
        positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta)
        positions[i3 + 2] = r * Math.cos(phi)
      }
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      const material = new THREE.PointsMaterial({ size: 0.12, color: new THREE.Color(accent), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
      const cloud = new THREE.Points(geometry, material)
      scene.add(cloud)
      disposables.push(geometry, material)
      return {
        update: (t: number) => {
          const s = 1 + 0.06 * Math.sin(t * 1.1)
          cloud.scale.set(s, s, s)
          cloud.rotation.y += 0.002
        },
      }
    }

    const buildAutomation = () => {
      // Simple node network (ring) + connecting lines
      const nodes = 24
      const radius = 12
      const nodeGeo = new THREE.SphereGeometry(0.6, 16, 16)
      const nodeMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(accent), emissive: new THREE.Color(accent), emissiveIntensity: 0.35, metalness: 0.2, roughness: 0.4 })
      const instanced = new THREE.InstancedMesh(nodeGeo, nodeMat, nodes)
      const nodePositions: THREE.Vector3[] = []
      for (let i = 0; i < nodes; i++) {
        const angle = (i / nodes) * Math.PI * 2
        const x = Math.cos(angle) * radius
        const y = Math.sin(angle) * radius
        const z = 0
        const m = new THREE.Matrix4()
        m.setPosition(x, y, z)
        instanced.setMatrixAt(i, m)
        nodePositions.push(new THREE.Vector3(x, y, z))
      }
      scene.add(instanced)
      disposables.push(nodeGeo, nodeMat)
      // Lines between neighbors
      const linePositions: number[] = []
      for (let i = 0; i < nodes; i++) {
        const a = nodePositions[i]
        const b = nodePositions[(i + 1) % nodes]
        linePositions.push(a.x, a.y, a.z, b.x, b.y, b.z)
      }
      const lineGeo = new THREE.BufferGeometry()
      lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(linePositions), 3))
      const lineMat = new THREE.LineBasicMaterial({ color: new THREE.Color(accent).offsetHSL(0, 0, 0.2), transparent: true, opacity: 0.6 })
      const lines = new THREE.LineSegments(lineGeo, lineMat)
      scene.add(lines)
      disposables.push(lineGeo, lineMat)
      return {
        update: (t: number) => {
          // subtle ring oscillation
          const r = radius + 0.8 * Math.sin(t * 1.3)
          for (let i = 0; i < nodes; i++) {
            const angle = (i / nodes) * Math.PI * 2
            const x = Math.cos(angle) * r
            const y = Math.sin(angle) * r
            const m = new THREE.Matrix4()
            m.setPosition(x, y, 0)
            instanced.setMatrixAt(i, m)
          }
          instanced.instanceMatrix.needsUpdate = true
        },
      }
    }

    let updater: ((t: number) => void) | null = null
    switch (variant) {
      case 'leads': {
        const { update } = buildLeads(); updater = update; break
      }
      case 'support': {
        const { update } = buildSupport(); updater = update; break
      }
      case 'collections': {
        const { update } = buildCollections(); updater = update; break
      }
      case 'surveys': {
        const { update } = buildSurveys(); updater = update; break
      }
      case 'automation': {
        const { update } = buildAutomation(); updater = update; break
      }
      default: {
        const { update } = buildLeads(); updater = update; break
      }
    }

    const clock = new THREE.Clock()

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }

    window.addEventListener('resize', onResize)
    onResize()

    const animate = () => {
      const t = clock.getElapsedTime()
      if (updater) updater(t)
      controls.update()
      renderer.render(scene, camera)
      frameRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
      window.removeEventListener('resize', onResize)
      controls.dispose()
      disposables.forEach(d => d.dispose())
      if (envRT) envRT.dispose()
      if (pmrem) pmrem.dispose()
      renderer.dispose()
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [accent, variant])

  return (
    <div ref={containerRef} className="w-full h-full" />
  )
}

// Tipado y datos de cards
type CardMedia = { type: "3d-model"; src: string; alt: string }
type ThreeVariant = "leads" | "support" | "collections" | "surveys" | "automation"
type SolutionCard = {
  id: string
  title: string
  que_es: string
  para_que_sirve: string
  como_funciona: string
  media: CardMedia
}

const accents = [
  "#897FD2",
  "#AA89FA",
  "#FF89ED",
  "#89FAB7",
  "#A370FF",
  "#6AB7FF",
  "#9CA3AF",
  "#9CA3AF",
  "#7E22CE",
  "#A370FF",
  "#9CA3AF",
]

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
}

const cards: SolutionCard[] = [
  {
    id: slugify("Generación de Leads"),
    title: "Generación de Leads",
    que_es: "Agentes IA diseñados con psicología de ventas para calificar, clasificar y gestionar leads entrantes de forma automática.",
    para_que_sirve: "Optimiza la captación de clientes potenciales, asegurando que solo los prospectos más calificados lleguen a tu equipo de ventas, lo que aumenta la eficiencia y las tasas de conversión.",
    como_funciona: "El agente interactúa con los leads a través de conversaciones, les hace preguntas clave para evaluarlos según tus criterios y registra su información directamente en tu CRM, asignando un estado al prospecto en cada fase del proceso.",
    media: { type: "3d-model", src: "/path/to/your/3d-model.glb", alt: "Un objeto 3D animado y girando lentamente representando la generación de leads." }
  },
  {
    id: slugify("Atención al Cliente"),
    title: "Atención al Cliente",
    que_es: "Agentes IA entrenados con la información de tu negocio para resolver consultas frecuentes y ofrecer soporte al cliente de manera ininterrumpida.",
    para_que_sirve: "Mejora la satisfacción del cliente al proporcionar respuestas rápidas y precisas, reduce la carga de trabajo de tu equipo de soporte y libera tiempo para tareas más complejas.",
    como_funciona: "El agente utiliza la base de datos de tu empresa para responder preguntas, resolver problemas comunes y guiar al cliente a través de procesos, todo esto mediante conversaciones fluidas y naturales.",
    media: { type: "3d-model", src: "/path/to/your/3d-model.glb", alt: "Un objeto 3D animado y girando lentamente representando la atención al cliente." }
  },
  {
    id: slugify("Cobranzas"),
    title: "Cobranzas",
    que_es: "Un sistema de automatización para la gestión de cobros y procesos de pago a través de canales conversacionales.",
    para_que_sirve: "Acelera los ciclos de cobro, reduce la morosidad y mejora la experiencia del cliente al ofrecer un proceso de pago simple y directo.",
    como_funciona: "El agente se comunica con los clientes deudores a través de texto, recordándoles los pagos pendientes y facilitándoles enlaces a plataformas de pago, todo mientras mantiene un tono cordial y profesional.",
    media: { type: "3d-model", src: "/path/to/your/3d-model.glb", alt: "Un objeto 3D animado y girando lentamente representando cobranzas." }
  },
  {
    id: slugify("Encuestas"),
    title: "Encuestas",
    que_es: "Agentes IA de voz y texto para la realización de encuestas masivas y la recopilación de datos en tiempo real.",
    para_que_sirve: "Permite obtener feedback de tus clientes a gran escala de forma rápida y eficiente, facilitando la toma de decisiones basada en datos.",
    como_funciona: "El agente contacta a los clientes, les hace preguntas para recopilar sus respuestas y sus emociones, y genera alertas procesables para que tu equipo pueda intervenir si es necesario.",
    media: { type: "3d-model", src: "/path/to/your/3d-model.glb", alt: "Un objeto 3D animado y girando lentamente representando encuestas." }
  },
  {
    id: slugify("Automatización de Procesos"),
    title: "Automatización de Procesos",
    que_es: "Relevamos tus procesos clave, identificamos oportunidades de optimización y construimos innovación sobre tu operatividad actual.",
    para_que_sirve: "Aumenta la eficiencia, reduce costos operativos y minimiza los errores humanos al automatizar tareas repetitivas y manuales.",
    como_funciona: "Se realiza un análisis profundo de tus flujos de trabajo, se identifican las tareas susceptibles de automatización y se diseñan e implementan agentes de IA o automatizaciones para llevarlas a cabo.",
    media: { type: "3d-model", src: "/path/to/your/3d-model.glb", alt: "Un objeto 3D animado y girando lentamente representando automatización de procesos." }
  }
]

export default function SolutionsPage() {
  const [openSol, setOpenSol] = useState(false)
  const [openRec, setOpenRec] = useState(false)
  const [openEmp, setOpenEmp] = useState(false)

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const header = document.querySelector('header') as HTMLElement | null
    const extraGap = 12 // px de respiro
    const offset = (header?.offsetHeight ?? 80) + extraGap
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <ParallaxProvider>
      <div className="bg-black">
        <HeaderSolutions 
          openSol={openSol} 
          setOpenSol={setOpenSol}
          openRec={openRec}
          setOpenRec={setOpenRec}
          openEmp={openEmp}
          setOpenEmp={setOpenEmp}
        />
        <main>
          <section className="relative min-h-screen text-white pt-24 pb-16">
            <div className="absolute inset-0 opacity-10">
              <Parallax translateY={[-80, 80]} speed={0} className="absolute top-16 left-8">
                <div className="w-64 h-64 bg-[#AA89FA]/50 rounded-full blur-3xl" />
              </Parallax>
              <Parallax translateY={[60, -60]} speed={0} className="absolute bottom-16 right-8">
                <div className="w-56 h-56 bg-[#6AB7FF]/50 rounded-full blur-2xl" />
              </Parallax>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Soluciones</h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-400 mb-10 max-w-3xl mx-auto">
                Agentes y automatizaciones construidos con IA para escalar la eficiencia operativa
              </p>

              {/* Índice de secciones */}
              <div className="flex flex-wrap justify-center gap-3 mb-16">
                {cards.map((s, i) => (
                  <button 
                    key={s.id} 
                    onClick={() => scrollTo(s.id)} 
                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 hover:scale-105"
                  >
                    {s.title}
                  </button>
                ))}
              </div>

              {/* Secciones detalladas */}
              <div className="space-y-0">
                {cards.map((s, i) => {
                  const accent = accents[i % accents.length]
                  return (
                  <div key={s.id} className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen">
                    <div className="relative py-16">
                      {/* Banda de fondo full-bleed */}
                      <div className="pointer-events-none absolute inset-0">
                        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, rgba(0,0,0,0), ${hexToRgba(accent, 0.12)}, rgba(0,0,0,0))` }} />
                        <Parallax translateY={[-40, 40]} speed={0} className="absolute -top-10 left-8">
                          <div className="w-40 h-40 rounded-full blur-3xl" style={{ backgroundColor: hexToRgba(accent, 0.15) }} />
                        </Parallax>
                        <Parallax translateY={[40, -40]} speed={0} className="absolute -bottom-10 right-8">
                          <div className="w-32 h-32 rounded-full blur-2xl" style={{ backgroundColor: hexToRgba(accent, 0.12) }} />
                        </Parallax>
                      </div>
                      {/* Contenido centrado */}
                      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                        <section id={s.id} className="relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8 sm:p-10 backdrop-blur-sm text-left overflow-hidden scroll-mt-28 sm:scroll-mt-32 lg:scroll-mt-40">
                          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                          <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
                          <div className="relative z-10">
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-4 text-white">{s.title}</h2>

                            {/* Card con media + info */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
                              {/* Media */}
                              <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                                <div className="h-[220px] sm:h-[250px] md:h-[350px] lg:h-[450px] xl:h-[550px]">
                                  <ThreePreview accent={accent} variant={(function mapVariant() {
                                    const title = s.title.toLowerCase()
                                    if (title.includes('lead')) return 'leads'
                                    if (title.includes('atención') || title.includes('cliente')) return 'support'
                                    if (title.includes('cobran')) return 'collections'
                                    if (title.includes('encuesta')) return 'surveys'
                                    if (title.includes('automatiz')) return 'automation'
                                    return 'leads'
                                  })()} />
                                </div>
                              </div>
                              {/* Información */}
                              <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                                <div className="space-y-6">
                                  <div>
                                    <div className="flex items-center gap-2 mb-2" style={{ color: accent }}>
                                      <MessageCircleQuestion className="h-5 w-5" />
                                      <span className="text-base sm:text-lg font-semibold">¿Qué es?</span>
                                    </div>
                                    <p className="text-base sm:text-lg text-gray-200 leading-relaxed">{s.que_es}</p>
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2 mb-2" style={{ color: accent }}>
                                      <Target className="h-5 w-5" />
                                      <span className="text-base sm:text-lg font-semibold">¿Para qué sirve?</span>
                                    </div>
                                    <p className="text-base sm:text-lg text-gray-200 leading-relaxed">{s.para_que_sirve}</p>
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2 mb-2" style={{ color: accent }}>
                                      <Workflow className="h-5 w-5" />
                                      <span className="text-base sm:text-lg font-semibold">¿Cómo funciona?</span>
                                    </div>
                                    <p className="text-base sm:text-lg text-gray-200 leading-relaxed">{s.como_funciona}</p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                              <Link
                                href="/#contacto"
                                aria-label="Agendar consultoría"
                                className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:!w-5 [&_svg]:!h-5 [&_svg]:shrink-0 bg-primary hover:bg-primary/90 group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-3 sm:px-5 md:px-6 h-10 text-sm sm:text-base transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform-gpu w-full max-w-[240px] sm:max-w-none sm:w-auto"
                              >
                                <div className="relative z-10 flex items-center justify-center gap-2">
                                  <ChevronRight className="text-white/90" />
                                  <span className="relative z-10 font-light text-center leading-tight">Agendar consultoría</span>
                                </div>
                              </Link>
                              <Link
                                href="/#metodologia"
                                aria-label="Ver metodología"
                                className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:!w-5 [&_svg]:!h-5 [&_svg]:shrink-0 h-10 group relative rounded-2xl px-3 sm:px-5 md:px-6 text-sm sm:text-base transition-all duration-300 w-full max-w-[240px] sm:max-w-none sm:w-auto border border-[#374151] bg-[#0A0A0A] text-white hover:bg-[#1A1A1C]"
                              >
                                <div className="relative z-10 flex items-center justify-center gap-2">
                                  <ChevronRight className="text-white/90" />
                                  <span className="relative z-10 font-light text-center leading-tight">Ver metodología</span>
                                </div>
                              </Link>
                            </div>
                          </div>
                        </section>
                      </div>
                    </div>
                  </div>
                )})}
              </div>
            </div>
          </section>
        </main>
        <FooterSolutions />
      </div>
    </ParallaxProvider>
  )
}

function HeaderSolutions({ 
  openSol, 
  setOpenSol, 
  openRec, 
  setOpenRec, 
  openEmp, 
  setOpenEmp 
}: {
  openSol: boolean
  setOpenSol: (open: boolean) => void
  openRec: boolean
  setOpenRec: (open: boolean) => void
  openEmp: boolean
  setOpenEmp: (open: boolean) => void
}) {
  const [isScrolled, setIsScrolled] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'backdrop-blur-lg bg-black/90 border-b border-white/10 shadow-2xl' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 md:py-4 flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/" className="hover:opacity-80 transition-opacity duration-200 touch-manipulation p-1">
            <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-5 sm:h-6 md:h-8" />
          </Link>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-4">
          <nav className="flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl shadow-black/20">
            <div className="relative flex items-center" onMouseLeave={() => setOpenSol(false)}>
              <Link href="/#soluciones" className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">Soluciones</Link>
              <button
                aria-label="Abrir Soluciones"
                className="px-2 py-2 rounded-xl transition-colors text-gray-300 hover:text-white hover:bg-white/10"
                type="button"
                onMouseEnter={() => { setOpenSol(true); setOpenRec(false); setOpenEmp(false) }}
              >
                <ChevronDown className="h-4 w-4 opacity-70" />
              </button>
              {/* Mega menú Soluciones */}
              <div
                onMouseEnter={() => setOpenSol(true)}
                onMouseLeave={() => setOpenSol(false)}
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[min(100vw,1100px)] bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-300 ease-out transform origin-top ${openSol ? 'opacity-100 visible scale-100' : 'opacity-0 invisible -translate-y-1 scale-95'}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">SOLUCIONES</div>
                    <div className="space-y-2">
                      <Link href="/#agentes" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <Mic className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Agentes de Voz</div>
                          <div className="text-gray-400 text-xs">Llamadas con IA + handoff humano</div>
                        </div>
                      </Link>
                      <Link href="/#agentes" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <MessageSquare className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Agentes de Texto</div>
                          <div className="text-gray-400 text-xs">Chat omnicanal con memoria</div>
                        </div>
                      </Link>
                      <Link href="/#soluciones" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <Cog className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Automatizaciones</div>
                          <div className="text-gray-400 text-xs">RPA y orquestación de procesos</div>
                        </div>
                      </Link>
                      <Link href="/#metodologia" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <ScrollText className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Consultoría</div>
                          <div className="text-gray-400 text-xs">Estrategia y diseño conversacional</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">SECCIONES DEL HOME</div>
                    <div className="grid grid-cols-2 gap-2">
                      <Link href="/#metodologia" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><Target className="w-4 h-4 text-[#34D399]" /> Metodología</Link>
                      <Link href="/#soluciones" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><Zap className="w-4 h-4 text-[#34D399]" /> Soluciones</Link>
                      <Link href="/#ventajas" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><ShieldCheck className="w-4 h-4 text-[#34D399]" /> Beneficios</Link>
                      <Link href="/#agentes" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><BotIcon className="w-4 h-4 text-[#34D399]" /> Agentes IA</Link>
                      <Link href="/#resultados" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><BarChart3 className="w-4 h-4 text-[#34D399]" /> Métricas</Link>
                      <Link href="/#exito" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><Award className="w-4 h-4 text-[#34D399]" /> Casos de Éxito</Link>
                      <Link href="/#team" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><Users className="w-4 h-4 text-[#34D399]" /> Team</Link>
                      <Link href="/#contacto" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-sm text-gray-300 hover:text-white"><PhoneCall className="w-4 h-4 text-[#34D399]" /> Contacto</Link>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">RECURSOS & EMPRESA</div>
                    <div className="space-y-2">
                      <Link href="/#exito" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <Award className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Casos de Éxito</div>
                          <div className="text-gray-400 text-xs">Resultados por industria</div>
                        </div>
                      </Link>
                      <Link href="/#resultados" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <BarChart3 className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Métricas de Impacto</div>
                          <div className="text-gray-400 text-xs">KPIs y performance</div>
                        </div>
                      </Link>
                      <Link href="/#team" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <Users className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                         <div className="text-white text-sm font-medium">Team</div>
                          <div className="text-gray-400 text-xs">Equipo y cultura</div>
                        </div>
                      </Link>
                      <Link href="/#contacto" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer text-left">
                        <PhoneCall className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Contacto</div>
                          <div className="text-gray-400 text-xs">Hablemos de tu proyecto</div>
                        </div>
                      </Link>
                    </div>
                    <div className="mt-4 bg-white/5 border border-white/10 rounded-xl p-3">
                      <div className="text-sm font-semibold text-white mb-1">Demo guiada</div>
                      <div className="text-xs text-gray-400">Recorre la home y sus secciones clave en 2 minutos</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative flex items-center" onMouseLeave={() => setOpenRec(false)}>
              <Link href="/#exito" className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">Recursos</Link>
              <button
                aria-label="Abrir Recursos"
                className="px-2 py-2 rounded-xl transition-colors text-gray-300 hover:text-white hover:bg-white/10"
                type="button"
                onMouseEnter={() => { setOpenRec(true); setOpenSol(false); setOpenEmp(false) }}
              >
                <ChevronDown className="h-4 w-4 opacity-70" />
              </button>
              {/* Mega menú Recursos */}
              <div
                onMouseEnter={() => setOpenRec(true)}
                onMouseLeave={() => setOpenRec(false)}
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[min(100vw,1100px)] bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-300 ease-out transform origin-top ${openRec ? 'opacity-100 visible scale-100' : 'opacity-0 invisible -translate-y-1 scale-95'}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">RECURSOS</div>
                    <div className="space-y-2">
                      <Link href="/#exito" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <Award className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Casos de Éxito</div>
                          <div className="text-gray-400 text-xs">Resultados por industria</div>
                        </div>
                      </Link>
                      <Link href="/#resultados" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <BarChart3 className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Métricas de Impacto</div>
                          <div className="text-gray-400 text-xs">KPIs y performance</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">SECCIONES DEL HOME</div>
                    <div className="grid grid-cols-2 gap-2">
                      <Link href="/#metodologia" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white"><Target className="w-4 h-4 text-[#34D399]" /> Metodología</Link>
                      <Link href="/#agentes" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white"><BotIcon className="w-4 h-4 text-[#34D399]" /> Agentes IA</Link>
                      <Link href="/#ventajas" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white"><ShieldCheck className="w-4 h-4 text-[#34D399]" /> Beneficios</Link>
                      <Link href="/#contacto" className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 hover:text-white"><PhoneCall className="w-4 h-4 text-[#34D399]" /> Contacto</Link>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">SOPORTE & EMPRESA</div>
                    <div className="space-y-2">
                      <Link href="/#team" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <Users className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                         <div className="text-white text-sm font-medium">Team</div>
                          <div className="text-gray-400 text-xs">Equipo y cultura</div>
                        </div>
                      </Link>
                      <Link href="/#contacto" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <PhoneCall className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Contacto</div>
                          <div className="text-gray-400 text-xs">Hablemos de tu proyecto</div>
                        </div>
                      </Link>
                    </div>
                    <Link href="/#contacto" className="mt-4 w-full text-left bg-white/5 border border-white/10 rounded-xl p-3 hover:bg-white/10 transition-colors">
                      <div className="text-sm font-semibold text-white mb-1">Demo guiada</div>
                      <div className="text-xs text-gray-400">Recorre la home y sus secciones clave en 2 minutos</div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative flex items-center" onMouseLeave={() => setOpenEmp(false)}>
              <Link href="/#team" className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">Empresa</Link>
              <button
                aria-label="Abrir Empresa"
                className="px-2 py-2 rounded-xl transition-colors text-gray-300 hover:text-white hover:bg-white/10"
                type="button"
                onMouseEnter={() => { setOpenEmp(true); setOpenRec(false); setOpenSol(false) }}
              >
                <ChevronDown className="h-4 w-4 opacity-70" />
              </button>
              {/* Mega menú Empresa */}
              <div
                onMouseEnter={() => setOpenEmp(true)}
                onMouseLeave={() => setOpenEmp(false)}
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[min(100vw,1100px)] bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-300 ease-out transform origin-top ${openEmp ? 'opacity-100 visible scale-100' : 'opacity-0 invisible -translate-y-1 scale-95'}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">SOBRE NOSOTROS</div>
                    <div className="space-y-2">
                      <Link href="/#team" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <Users className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                         <div className="text-white text-sm font-medium">Team</div>
                          <div className="text-gray-400 text-xs">Equipo multidisciplinario</div>
                        </div>
                      </Link>
                      <Link href="/#metodologia" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <Target className="w-4 h-4 text-[#C8B4FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Metodología</div>
                          <div className="text-gray-400 text-xs">Cómo trabajamos</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">RECURSOS CLAVE</div>
                    <div className="space-y-2">
                      <Link href="/#exito" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <Award className="w-4 h-4 text-[#34D399] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Casos de Éxito</div>
                          <div className="text-gray-400 text-xs">Historias reales</div>
                        </div>
                      </Link>
                      <Link href="/#resultados" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <BarChart3 className="w-4 h-4 text-[#34D399] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Métricas</div>
                          <div className="text-gray-400 text-xs">KPIs e impacto</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-3">CONTACTO</div>
                    <div className="space-y-2">
                      <Link href="/#contacto" className="flex w-full items-start gap-3 p-2 rounded-lg hover:bg-white/10 text-left">
                        <PhoneCall className="w-4 h-4 text-[#6AB7FF] mt-0.5" />
                        <div>
                          <div className="text-white text-sm font-medium">Habla con nosotros</div>
                          <div className="text-gray-400 text-xs">Agenda una demo</div>
                        </div>
                      </Link>
                    </div>
                    <Link href="/#contacto" className="mt-4 w-full text-left bg-white/5 border border-white/10 rounded-xl p-3 hover:bg-white/10 transition-colors">
                      <div className="text-sm font-semibold text-white mb-1">Demo guiada</div>
                      <div className="text-xs text-gray-400">Recorre la home y sus secciones clave en 2 minutos</div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <Link href="/#contacto" className="px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-white bg-[#5E17EB] hover:bg-[#5E17EB]/90">Contacto</Link>
          </nav>
          <div className="flex items-center gap-3 ml-2">
            <Link href="https://www.linkedin.com/company/uplabs-ai/" target="_blank" aria-label="LinkedIn" className="text-white/80 hover:text-white transition-colors">
              <Linkedin className="w-5 h-5" />
            </Link>
            <Link href="https://www.instagram.com" target="_blank" aria-label="Instagram" className="text-white/80 hover:text-white transition-colors">
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

function FooterSolutions() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#05000E]/60 backdrop-blur-xl text-gray-400 text-sm">
      {/* Decorative Blurs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[28rem] w-[28rem] bg-[#5E17EB]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[30rem] w-[30rem] bg-[#3b82f6]/8 rounded-full blur-[160px]" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div>
          <div className="mb-4">
            <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-8" />
          </div>
          <p className="leading-relaxed">
            Automatizamos procesos de generación de leads, atención al cliente y
            optimización operativa mediante agentes de voz y texto impulsados por IA.
          </p>
        </div>
        <div className="space-y-3">
          <h4 className="text-white font-semibold mb-3">Soluciones</h4>
          <Link href="#leads" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Generación de Leads</Link>
          <Link href="#atencion" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Atención al Cliente</Link>
          <Link href="#cobranzas" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Cobranzas</Link>
          <Link href="#encuestas" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Encuestas</Link>
          <div className="pt-1">
            <Link href="/#consultoria" className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-white transition-colors hover:bg-white/10">
              Consultoría
            </Link>
          </div>
        </div>
        <div className="space-y-3">
          <h4 className="text-white font-semibold mb-3">Empresa</h4>
          <Link href="/#metodologia" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Metodología</Link>
          <Link href="/#ventajas" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Beneficos Clave</Link>
          <Link href="/#resultados" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Métricas de Impacto</Link>
          <Link href="/#team" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Team</Link>
          <Link href="/#contacto" className="block hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-105">Contacto</Link>
        </div>
        <div className="space-y-3">
          <h4 className="text-white font-semibold mb-3">Certificaciones</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
              <ShieldIcon className="h-4 w-4 text-green-400" />
              <span>ISO 27001 - Seguridad</span>
            </div>
            <div className="flex items-center space-x-4 transition-transform duration-300 hover:scale-105">
              <ShieldIcon className="h-4 w-4 text-green-400" />
              <span>SOC 2 Type II</span>
            </div>
            <div className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
              <ShieldIcon className="h-4 w-4 text-green-400" />
              <span>GDPR Compliance</span>
            </div>
            <div className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
              <ShieldIcon className="h-4 w-4 text-green-400" />
              <span>HIPAA Ready</span>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <h4 className="text-white font-semibold mb-3">Contacto</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
              <Mail className="h-4 w-4 text-purple-400" />
              <span>contacto@uplabs.ai</span>
            </div>
            <div className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
              <svg className="h-4 w-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Nueva York, EE. UU.</span>
            </div>
          </div>
          <div className="flex space-x-4 mt-4">
            <Link href="https://www.linkedin.com/company/uplabs-ai/" target="_blank" className="hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-110">
              <Linkedin className="h-5 w-5" />
            </Link>
            <Link href="https://www.instagram.com" target="_blank" className="hover:text-white transition-colors transform-gpu transition-transform duration-300 hover:scale-110">
              <Instagram className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-[#374151]/40 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} UPLABS AI · Todos los derechos reservados
      </div>
    </footer>
  )
}



