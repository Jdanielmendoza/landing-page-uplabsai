"use client"

import React, { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Mic,
  BrainCircuit,
  Scaling,
  Lightbulb,
  FileText,
  DollarSign,
  HeartHandshake,
  BotMessageSquare,
  BadgePercent,
  MessageCircleQuestion,
  Search,
  Cog,
  ShieldCheck,
  Linkedin,
  Twitter,
  Mail,
  MessageSquare,
  CheckCircle,
  TrendingDown,
  TrendingUp,
  Zap,
  Target,
} from "lucide-react"
import Link from "next/link"
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ParallaxProvider, Parallax } from 'react-scroll-parallax';

// Componente para selector de país con código telefónico
const PhoneCountrySelector = ({ value, onChange }: { value: string; onChange: (value: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState({
    name: 'Bolivia',
    code: 'BO',
    dialCode: '+591',
    flag: '🇧🇴'
  })

  const countries = [
    { name: 'Bolivia', code: 'BO', dialCode: '+591', flag: '🇧🇴' },
    { name: 'Estados Unidos', code: 'US', dialCode: '+1', flag: '🇺🇸' },
    { name: 'México', code: 'MX', dialCode: '+52', flag: '🇲🇽' },
    { name: 'Argentina', code: 'AR', dialCode: '+54', flag: '🇦🇷' },
    { name: 'Brasil', code: 'BR', dialCode: '+55', flag: '🇧🇷' },
    { name: 'Chile', code: 'CL', dialCode: '+56', flag: '🇨🇱' },
    { name: 'Colombia', code: 'CO', dialCode: '+57', flag: '🇨🇴' },
    { name: 'Perú', code: 'PE', dialCode: '+51', flag: '🇵🇪' },
    { name: 'España', code: 'ES', dialCode: '+34', flag: '🇪🇸' },
    { name: 'Reino Unido', code: 'GB', dialCode: '+44', flag: '🇬🇧' },
    { name: 'Alemania', code: 'DE', dialCode: '+49', flag: '🇩🇪' },
    { name: 'Francia', code: 'FR', dialCode: '+33', flag: '🇫🇷' },
    { name: 'Italia', code: 'IT', dialCode: '+39', flag: '🇮🇹' },
    { name: 'Canadá', code: 'CA', dialCode: '+1', flag: '🇨🇦' },
    { name: 'Australia', code: 'AU', dialCode: '+61', flag: '🇦🇺' },
    { name: 'China', code: 'CN', dialCode: '+86', flag: '🇨🇳' },
    { name: 'Japón', code: 'JP', dialCode: '+81', flag: '🇯🇵' },
    { name: 'Corea del Sur', code: 'KR', dialCode: '+82', flag: '🇰🇷' },
    { name: 'India', code: 'IN', dialCode: '+91', flag: '🇮🇳' },
    { name: 'Singapur', code: 'SG', dialCode: '+65', flag: '🇸🇬' },
    { name: 'Emiratos Árabes Unidos', code: 'AE', dialCode: '+971', flag: '🇦🇪' },
    { name: 'Israel', code: 'IL', dialCode: '+972', flag: '🇮🇱' },
    { name: 'Sudáfrica', code: 'ZA', dialCode: '+27', flag: '🇿🇦' }
  ]

  const handleCountrySelect = (country: typeof countries[0]) => {
    setSelectedCountry(country)
    setIsOpen(false)
    // Actualizar el valor con el código del país
    const phoneNumber = value.replace(/^\+\d+\s*/, '') // Remover código anterior
    onChange(`${country.dialCode} ${phoneNumber}`)
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const phoneValue = e.target.value
    // Mantener el código del país seleccionado
    const phoneNumber = phoneValue.replace(/^\+\d+\s*/, '') // Remover código anterior
    onChange(`${selectedCountry.dialCode} ${phoneNumber}`)
  }

  return (
    <div className="relative">
      <div className="flex gap-2">
        {/* Selector de país */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-2 bg-black/30 border border-gray-600 text-white px-3 py-2 rounded-md focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 w-24"
          >
            <span className="text-lg">{selectedCountry.flag}</span>
            <span className="text-sm">{selectedCountry.dialCode}</span>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {/* Dropdown de países */}
          {isOpen && (
            <div className="absolute top-full left-0 mt-1 bg-black/95 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl z-50 max-h-60 overflow-y-auto min-w-[200px]">
              {countries.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => handleCountrySelect(country)}
                  className="flex items-center space-x-3 w-full px-4 py-2 text-left text-white hover:bg-white/10 transition-colors"
                >
                  <span className="text-lg">{country.flag}</span>
                  <span className="text-sm">{country.name}</span>
                  <span className="text-xs text-gray-400 ml-auto">{country.dialCode}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        
        {/* Input de teléfono */}
        <Input 
          type="tel" 
          placeholder="Celular" 
          value={value.replace(/^\+\d+\s*/, '')} // Mostrar solo el número sin código
          onChange={handlePhoneChange}
          className="flex w-full rounded-md border px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base"
        />
      </div>
    </div>
  )
}

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isContactDropdownOpen, setIsContactDropdownOpen] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
    setIsContactDropdownOpen(false)
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'backdrop-blur-lg bg-black/90 border-b border-white/10 shadow-2xl' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 md:py-4 flex justify-between items-center">
        <div className="flex items-center">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="hover:opacity-80 transition-opacity duration-200 touch-manipulation p-1"
            aria-label="Go to top"
          >
            <img src="/logo-uplabs-svg.svg" alt="UPLABS AI" className="h-5 sm:h-6 md:h-8" />
          </button>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-4">
          <nav className="flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl shadow-black/20">
            <button onClick={() => scrollToSection('metodologia')} className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">
              
              Metodología
            </button>
            <button onClick={() => scrollToSection('soluciones')} className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">
              Soluciones
            </button>
            <button onClick={() => scrollToSection('agentes')} className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">
              Agentes
            </button>
            <button onClick={() => scrollToSection('ventajas')} className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">
              Ventajas
            </button>
            <button onClick={() => scrollToSection('resultados')} className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10">
              Resultados
            </button>
            <div className="relative">
              <button 
                onMouseEnter={() => setIsContactDropdownOpen(true)}
                onMouseLeave={() => setIsContactDropdownOpen(false)}
                className="px-4 py-2 text-sm font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 text-gray-300 hover:text-white hover:bg-white/10"
              >
                Contacto
              </button>
              
              {/* Dropdown Menu */}
              <div 
                onMouseEnter={() => setIsContactDropdownOpen(true)}
                onMouseLeave={() => setIsContactDropdownOpen(false)}
                className={`absolute top-full left-0 mt-2 bg-black/95 backdrop-blur-lg border border-white/10 rounded-xl shadow-2xl transition-all duration-300 ease-out transform ${
                  isContactDropdownOpen 
                    ? 'opacity-100 visible translate-y-0 scale-100' 
                    : 'opacity-0 invisible -translate-y-2 scale-95'
                }`}
              >
                <div className="py-2 px-1">
                  
                </div>
              </div>
            </div>
          </nav>
          
          {/* Language Switch */}
          
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-white p-2.5 sm:p-3 hover:bg-white/10 rounded-lg transition-colors touch-manipulation"
          aria-label="Toggle menu"
        >
          <div className="w-6 h-6 flex flex-col justify-between">
            <span className={`block h-0.5 w-full bg-white transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2.5' : ''}`}></span>
            <span className={`block h-0.5 w-full bg-white transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block h-0.5 w-full bg-white transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden absolute top-full left-0 right-0 backdrop-blur-lg bg-black/95 border-b border-white/10 transition-all duration-300 ${
        isMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
      }`}>
        <nav className="px-4 sm:px-6 py-4 sm:py-6 space-y-2 sm:space-y-4">
          <button onClick={() => scrollToSection('metodologia')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 sm:py-2 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">
            Metodología
          </button>
          <button onClick={() => scrollToSection('soluciones')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 sm:py-2 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">
            Soluciones
          </button>
          <button onClick={() => scrollToSection('agentes')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 sm:py-2 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">
            Agentes
          </button>
          <button onClick={() => scrollToSection('ventajas')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 sm:py-2 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">
            Ventajas
          </button>
          <button onClick={() => scrollToSection('resultados')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 sm:py-2 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">
            Resultados
          </button>
          <button onClick={() => scrollToSection('contacto')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-3 sm:py-2 text-base sm:text-sm font-medium rounded-lg hover:bg-white/5 px-3">
            Contacto
          </button>
          
          {/* Mobile Language Switch */}
          <div className="pt-4 border-t border-white/10">
            <div className="flex justify-center">
              
            </div>
          </div>
        </nav>
      </div>
  </header>
)
}

const HeroAnimation = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouseRef = useRef({ x: 0, y: 0 });
    const isHoveringRef = useRef(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
            
            renderer.setSize(canvas.clientWidth, canvas.clientHeight);
            renderer.setPixelRatio(window.devicePixelRatio);
            renderer.setClearColor(0x000000, 0);

            const cubeRenderTarget = new THREE.WebGLCubeRenderTarget(256, {
                format: THREE.RGBAFormat,
                generateMipmaps: true,
                minFilter: THREE.LinearMipmapLinearFilter,
            });
            const cubeCamera = new THREE.CubeCamera(1, 1000, cubeRenderTarget);

            const shellMaterial = new THREE.MeshPhysicalMaterial({
                color: 0x050505,
                metalness: 0,
                roughness: 0.0,
                transmission: 0.98,
                ior: 1.7, 
                reflectivity: 0.9, 
                envMap: cubeRenderTarget.texture,
                envMapIntensity: 2.5,
                transparent: true,
            });
                         // Esfera más pequeña - reducida de 15 a 12
             const shellGeometry = new THREE.SphereGeometry(12, 64, 64);
            const shell = new THREE.Mesh(shellGeometry, shellMaterial);
            scene.add(shell);

            const particlesCount = 5000;
            const positions = new Float32Array(particlesCount * 3);
            for (let i = 0; i < particlesCount; i++) {
                let theta = Math.acos(THREE.MathUtils.randFloatSpread(2));
                let phi = THREE.MathUtils.randFloatSpread(360);
                                 // Partículas ajustadas al nuevo tamaño de la esfera
                 positions[i * 3] = 10 * Math.sin(theta) * Math.cos(phi);
                 positions[i * 3 + 1] = 10 * Math.sin(theta) * Math.sin(phi);
                 positions[i * 3 + 2] = 10 * Math.cos(theta);
            }
            const particlesGeometry = new THREE.BufferGeometry();
            particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

            const particleMaterial = new THREE.ShaderMaterial({
                uniforms: {
                    uTime: { value: 0.0 },
                    uSize: { value: 30.0 * renderer.getPixelRatio() }
                },
                vertexShader: `
                    uniform float uTime;
                    uniform float uSize;
                    
                    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                    vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
                    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

                    float snoise(vec3 v) {
                        const vec2 C = vec2(1.0/6.0, 1.0/3.0);
                        const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
                        vec3 i = floor(v + dot(v, C.yyy));
                        vec3 x0 = v - i + dot(i, C.xxx);
                        vec3 g = step(x0.yzx, x0.xyz);
                        vec3 l = 1.0 - g;
                        vec3 i1 = min(g.xyz, l.zxy);
                        vec3 i2 = max(g.xyz, l.zxy);
                        vec3 x1 = x0 - i1 + C.xxx;
                        vec3 x2 = x0 - i2 + C.yyy;
                        vec3 x3 = x0 - D.yyy;
                        i = mod289(i);
                        vec4 p = permute(permute(permute(
                                    i.z + vec4(0.0, i1.z, i2.z, 1.0))
                                + i.y + vec4(0.0, i1.y, i2.y, 1.0))
                                + i.x + vec4(0.0, i1.x, i2.x, 1.0));
                        float n_ = 0.142857142857;
                        vec3 ns = n_ * D.wyz - D.xzx;
                        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
                        vec4 x_ = floor(j * ns.z);
                        vec4 y_ = floor(j - 7.0 * x_);
                        vec4 x = x_ * ns.x + ns.yyyy;
                        vec4 y = y_ * ns.x + ns.yyyy;
                        vec4 h = 1.0 - abs(x) - abs(y);
                        vec4 b0 = vec4(x.xy, y.xy);
                        vec4 b1 = vec4(x.zw, y.zw);
                        vec4 s0 = floor(b0) * 2.0 + 1.0;
                        vec4 s1 = floor(b1) * 2.0 + 1.0;
                        vec4 sh = -step(h, vec4(0.0));
                        vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
                        vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
                        vec3 p0 = vec3(a0.xy, h.x);
                        vec3 p1 = vec3(a0.zw, h.y);
                        vec3 p2 = vec3(a1.xy, h.z);
                        vec3 p3 = vec3(a1.zw, h.w);
                        vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
                        p0 *= norm.x;
                        p1 *= norm.y;
                        p2 *= norm.z;
                        p3 *= norm.w;
                        vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
                        m = m * m;
                        return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
                    }

                    void main() {
                        vec4 modelPosition = modelMatrix * vec4(position, 1.0);
                        float time = uTime * 0.15;
                        float noiseFreq = 0.5;
                        float noiseAmp = 1.5;
                        vec3 noisePos = vec3(
                            snoise(modelPosition.xyz * noiseFreq + time),
                            snoise(modelPosition.yzx * noiseFreq + time),
                            snoise(modelPosition.zxy * noiseFreq + time)
                        );
                        modelPosition.xyz += noisePos * noiseAmp;
                        vec4 viewPosition = viewMatrix * modelPosition;
                        vec4 projectedPosition = projectionMatrix * viewPosition;
                        gl_Position = projectedPosition;
                        gl_PointSize = uSize * (1.0 / -viewPosition.z);
                    }
                `,
                fragmentShader: `
                    uniform float uTime;
                    void main() {
                        float dist = distance(gl_PointCoord, vec2(0.5));
                        float strength = smoothstep(0.5, 0.0, dist);
                        vec3 color1 = vec3(0.51, 0.93, 1.0); // 82ECFF
                        vec3 color2 = vec3(0.62, 0.0, 1.0); // 9D00FF
                        vec3 mixedColor = mix(color1, color2, sin(uTime + gl_FragCoord.x * 0.01) * 0.5 + 0.5);
                        gl_FragColor = vec4(mixedColor, strength);
                    }
                `,
                transparent: true,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
            });

            const energyCore = new THREE.Points(particlesGeometry, particleMaterial);
            scene.add(energyCore);

            const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
            scene.add(ambientLight);

            camera.position.z = 25;

            const controls = new OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.enableZoom = false;
            controls.enablePan = false;
            controls.minDistance = 20;
            controls.maxDistance = 40;
            controls.minPolarAngle = Math.PI / 3;
            controls.maxPolarAngle = 2 * Math.PI / 3;

            const clock = new THREE.Clock();
            
            // Event listeners para hover y seguimiento del mouse
            const handleMouseMove = (event: MouseEvent) => {
                const rect = canvas.getBoundingClientRect();
                mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
                mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
            };

            const handleMouseEnter = () => {
                isHoveringRef.current = true;
            };

            const handleMouseLeave = () => {
                isHoveringRef.current = false;
            };

            canvas.addEventListener('mousemove', handleMouseMove);
            canvas.addEventListener('mouseenter', handleMouseEnter);
            canvas.addEventListener('mouseleave', handleMouseLeave);

            const animate = () => {
                requestAnimationFrame(animate);
                const elapsedTime = clock.getElapsedTime();
                particleMaterial.uniforms.uTime.value = elapsedTime;
                
                // Animación de seguimiento del mouse cuando hay hover
                if (isHoveringRef.current) {
                    const targetX = mouseRef.current.x * 5; // Sensibilidad del movimiento
                    const targetY = mouseRef.current.y * 3;
                    
                    // Suavizar el movimiento de la esfera
                    shell.position.x += (targetX - shell.position.x) * 0.05;
                    shell.position.y += (targetY - shell.position.y) * 0.05;
                    energyCore.position.x += (targetX - energyCore.position.x) * 0.05;
                    energyCore.position.y += (targetY - energyCore.position.y) * 0.05;
                } else {
                    // Volver a la posición original cuando no hay hover
                    shell.position.x += (0 - shell.position.x) * 0.02;
                    shell.position.y += (0 - shell.position.y) * 0.02;
                    energyCore.position.x += (0 - energyCore.position.x) * 0.02;
                    energyCore.position.y += (0 - energyCore.position.y) * 0.02;
                }
                
                shell.visible = false; 
                cubeCamera.update(renderer, scene);
                shell.visible = true;
                controls.update();
                renderer.render(scene, camera);
            };
            animate();

            const handleResize = () => {
                const container = canvas.parentElement;
                if (container) {
                    const width = container.clientWidth;
                    const height = container.clientHeight;
                    camera.aspect = width / height;
                    camera.updateProjectionMatrix();
                    renderer.setSize(width, height);
                }
            };

            window.addEventListener('resize', handleResize);
            handleResize(); // Initial resize

            return () => {
                window.removeEventListener('resize', handleResize);
                canvas.removeEventListener('mousemove', handleMouseMove);
                canvas.removeEventListener('mouseenter', handleMouseEnter);
                canvas.removeEventListener('mouseleave', handleMouseLeave);
            };
        }
    }, []);

    return <canvas ref={canvasRef} className="w-full h-full" />;
};


const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden bg-black pt-16 sm:pt-20">
    {/* Mobile-optimized background */}
    <div 
      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] sm:w-[150%] h-[120%] sm:h-[150%] opacity-45"
      style={{
        background: "radial-gradient(circle at center, #7c3aed 5%, transparent 40%)",
        animation: "breathe 6s ease-in-out infinite"
      }}
    />
    <style jsx>{`
      @keyframes breathe {
        0%, 100% {
          transform: translate(-50%, -50%) scale(0.6);
        }
        50% {
          transform: translate(-50%, -50%) scale(1.8);
        }
      }
    `}</style>
    <div className="absolute inset-0 bg-black/50" />
    
    {/* Mobile-optimized content */}
    <div className="relative z-10 px-4 sm:px-6 py-8 sm:py-16 md:py-20 space-y-4 sm:space-y-6 md:space-y-8">
      {/* Mobile-optimized title */}
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white tracking-tight leading-tight max-w-4xl mx-auto px-2">
        Soluciones Empresariales para
        <br className="block sm:hidden" />
        <br className="hidden sm:block" />
        <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          Reducir Costos
        </span>
      </h1>
      
      {/* Mobile-optimized description */}
      <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-2 sm:px-4">
        Integración alineada y funcional para empresas
      </p>
      
      {/* Mobile-optimized animation container */}
      <div className="flex justify-center pt-4 sm:pt-8 md:pt-12 lg:pt-16 h-[220px] sm:h-[250px] md:h-[350px] lg:h-[450px] xl:h-[550px]">
        <HeroAnimation />
      </div>
      
      {/* Mobile-optimized button */}
      <div className="flex justify-center pt-8 sm:pt-8 md:pt-12 lg:pt-16 px-4">
        <Button 
          onClick={() => {
            const element = document.getElementById('contacto')
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' })
            }
          }}
          className="group relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl px-3 sm:px-6 py-6 sm:py-3 text-sm sm:text-base transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 transform-gpu w-full max-w-[200px] sm:max-w-none sm:w-auto min-h-[80px] sm:min-h-[40px]"
          aria-label="Habla con nuestro agente de voz"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          <div className="relative z-10 flex flex-col items-center justify-center space-y-2 sm:space-y-0 sm:flex-row sm:space-x-3 sm:mr-0">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2 border border-white/30 flex-shrink-0">
              <Mic className="h-5 w-5" />
            </div>
            <span className="relative z-10 font-light text-center text-xs sm:text-sm leading-tight">Habla con nuestro agente de voz</span>
          </div>
        </Button>
      </div>
    </div>
  </section>
)


  const Methodology = () => (
    <section id="metodologia" className="relative bg-gradient-to-br from-[#897FD2]/10 via-[#897FD2]/8 to-[#897FD2]/12 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
      {/* Parallax Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <Parallax translateY={[-80, 80]} speed={0} className="absolute top-16 left-8">
          <div className="w-64 h-64 bg-[#AA89FA]/60 rounded-full blur-3xl animate-pulse"></div>
        </Parallax>
        <Parallax translateY={[60, -60]} speed={0} className="absolute bottom-16 right-8">
          <div className="w-56 h-56 bg-[#FF89ED]/60 rounded-full blur-2xl animate-pulse"></div>
        </Parallax>
      </div>
    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
      <Parallax translateY={[-10, 10]}>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">Nuestra Metodología de Transformación</h2>
        <p className="text-base sm:text-lg lg:text-xl text-gray-400 mb-12 sm:mb-16 max-w-3xl mx-auto leading-relaxed">Un proceso claro y estratégico en 3 pasos para garantizar el éxito</p>
      </Parallax>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
         <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 overflow-hidden transform-gpu">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(124, 58, 237, 0.15), transparent 100%)"}}></div>
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
          <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-purple-500/10 to-purple-500/5 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
          <div className="relative z-10">
            <div className="mb-4 inline-block transition-all duration-300 group-hover:scale-110">
              <span className="text-indigo-400 text-5xl sm:text-6xl md:text-7xl font-bold block text-center">1</span>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-3 sm:mb-4 transition-colors duration-300 group-hover:text-purple-100">Diagnóstico Estratégico</h3>
              <p className="text-sm sm:text-base lg:text-lg text-gray-400 transition-colors duration-300 group-hover:text-gray-300 leading-relaxed">Entendemos sus procesos para identificar oportunidades de alto impacto y retorno de inversión</p>
          </div>
        </div>
                 <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 overflow-hidden transform-gpu">
           <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(124, 58, 237, 0.15), transparent 100%)"}}></div>
           <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
           <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-purple-500/10 to-purple-500/5 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
          <div className="relative z-10">
            <div className="mb-4 inline-block transition-all duration-300 group-hover:scale-110">
              <span className="text-indigo-400 text-5xl sm:text-6xl md:text-7xl font-bold block text-center">2</span>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-3 sm:mb-4 transition-colors duration-300 group-hover:text-purple-100">Adaptación a Medida</h3>
               <p className="text-sm sm:text-base lg:text-lg text-gray-400 transition-colors duration-300 group-hover:text-gray-300 leading-relaxed">Personalizamos y entrenamos la IA para que se integre de forma nativa con sus sistemas existentes</p>
          </div>
        </div>
         <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 overflow-hidden transform-gpu">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(124, 58, 237, 0.15), transparent 100%)"}}></div>
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
          <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-purple-500/10 to-purple-500/5 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
          <div className="relative z-10">
            <div className="mb-4 inline-block transition-all duration-300 group-hover:scale-110">
              <span className="text-indigo-400 text-5xl sm:text-6xl md:text-7xl font-bold block text-center">3</span>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-3 sm:mb-4 transition-colors duration-300 group-hover:text-purple-100">Implementación y Soporte</h3>
              <p className="text-sm sm:text-base lg:text-lg text-gray-400 transition-colors duration-300 group-hover:text-gray-300 leading-relaxed">Acompañamos la adopción del sistema en todas las fases, desde la cultura hasta el mantenimiento</p>
          </div>
        </div>
      </div>
    </div>
  </section>
)

const Solutions = () => {
    const solutions = [
        { title: "Generación de Leads", description: "Agentes que califican, segmentan y gestionan objeciones, transfiriendo prospectos listos para la conversión y registrando todo en su CRM.", icon: <DollarSign className="h-6 w-6 text-indigo-400"/>, featured: true },
        { title: "Atención al Cliente", description: "Agentes que califican, segmentan y gestionan objeciones, transfiriendo prospectos listos para la conversión y registrando todo en su CRM.", icon: <HeartHandshake className="h-6 w-6 text-indigo-400"/> },
        { title: "Optimización de Cobranzas", description: "Automatice recordatorios de pago con conversaciones personalizadas e integración a plataformas de pago para reducir la mora.", icon: <BadgePercent className="h-6 w-6 text-indigo-400"/> },
        { title: "Encuestas Inteligentes", description: "Realice encuestas masivas con recolección de data en tiempo real, detección de emociones y resúmenes con alertas procesables.", icon: <MessageCircleQuestion className="h-6 w-6 text-indigo-400"/> },
        { title: "Automatización de Procesos", description: "Relevamos sus procesos clave, identificamos oportunidades y construimos innovación sobre su operatividad actual.", icon: <BotMessageSquare className="h-6 w-6 text-indigo-400"/> },
    ]
                    return (
          <section id="soluciones" className="relative bg-gradient-to-br from-[#AA89FA]/10 via-[#AA89FA]/8 to-[#AA89FA]/12 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
            {/* Parallax Background Elements */}
            <div className="absolute inset-0 opacity-10">
              <Parallax translateY={[-100, 100]} speed={0} className="absolute top-32 right-20">
                <div className="w-40 h-40 bg-[#89FAB7]/60 rounded-full blur-3xl animate-pulse"></div>
              </Parallax>
              <Parallax translateY={[80, -80]} speed={0} className="absolute bottom-32 left-20">
                <div className="w-28 h-28 bg-[#A370FF]/60 rounded-full blur-2xl animate-pulse"></div>
              </Parallax>
            </div>
             <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
                 <Parallax translateY={[-8, 8]}>
                   <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">Soluciones de IA a la Medida de sus Desafíos</h2>
                   <p className="text-base sm:text-lg lg:text-xl text-gray-400 mb-12 sm:mb-16 max-w-4xl mx-auto leading-relaxed">Agentes de texto, voz y automatización que operan sobre sus procesos para escalar la eficiencia y reducir la carga operativa</p>
                 </Parallax>
                
                                 {/* Grid superior - 3 columnas asimétricas */}
                 <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mb-4 md:mb-6">
                     {/* Card grande - ocupa 6 columnas */}
                     <div className="md:col-span-6 group relative bg-gradient-to-br from-[#897FD2]/20 to-[#AA89FA]/10 border border-[#897FD2]/30 rounded-xl p-4 sm:p-6 md:p-8 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-[#897FD2]/30 hover:border-[#897FD2]/50 hover:shadow-2xl hover:shadow-[#897FD2]/30 hover:scale-105 text-left overflow-hidden transform-gpu">
                         <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(137, 127, 210, 0.25), transparent 100%)"}}></div>
                         <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-[#897FD2]/20 to-[#897FD2]/10 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-[#AA89FA]/20 to-[#AA89FA]/10 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="relative z-10">
                             <div className="mb-4 md:mb-6 inline-block bg-white/20 p-3 md:p-4 rounded-lg transition-all duration-300 group-hover:bg-white/30 group-hover:scale-110">
                                 {React.cloneElement(solutions[0].icon, { className: "h-6 w-6 md:h-8 md:w-8 text-white transition-colors duration-300 group-hover:text-[#AA89FA]" })}
                             </div>
                             <h3 className="text-xl md:text-2xl font-semibold text-white mb-3 md:mb-4 transition-colors duration-300 group-hover:text-[#AA89FA]">{solutions[0].title}</h3>
                             <p className="text-sm md:text-base lg:text-lg text-gray-300 transition-colors duration-300 group-hover:text-gray-200 leading-relaxed">{solutions[0].description}</p>
                         </div>
                     </div>
                     
                     {/* Card mediano - ocupa 3 columnas */}
                     <div className="md:col-span-3 group relative bg-gradient-to-br from-[#FF89ED]/20 to-[#FF89ED]/10 border border-[#FF89ED]/30 rounded-xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-[#FF89ED]/30 hover:border-[#FF89ED]/50 hover:shadow-2xl hover:shadow-[#FF89ED]/30 hover:scale-105 text-left overflow-hidden transform-gpu">
                         <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(255, 137, 237, 0.25), transparent 100%)"}}></div>
                         <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-[#FF89ED]/20 to-[#FF89ED]/10 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-[#FF89ED]/20 to-[#FF89ED]/10 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="relative z-10">
                             <div className="mb-4 inline-block bg-white/10 p-3 rounded-lg transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                                 {React.cloneElement(solutions[1].icon, { className: "h-6 w-6 text-[#FF89ED] transition-colors duration-300 group-hover:text-[#FF89ED]" })}
                             </div>
                             <h3 className="text-lg md:text-xl font-semibold text-white mb-3 transition-colors duration-300 group-hover:text-[#FF89ED]">{solutions[1].title}</h3>
                             <p className="text-sm md:text-base text-gray-400 transition-colors duration-300 group-hover:text-gray-300">{solutions[1].description}</p>
                         </div>
                     </div>
                     
                     {/* Card pequeño - ocupa 3 columnas */}
                     <div className="md:col-span-3 group relative bg-gradient-to-br from-[#89FAB7]/20 to-[#89FAB7]/10 border border-[#89FAB7]/30 rounded-xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-[#89FAB7]/30 hover:border-[#89FAB7]/50 hover:shadow-2xl hover:shadow-[#89FAB7]/30 hover:scale-105 text-left overflow-hidden transform-gpu">
                         <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(137, 250, 183, 0.25), transparent 100%)"}}></div>
                         <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-[#89FAB7]/20 to-[#89FAB7]/10 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-[#89FAB7]/20 to-[#89FAB7]/10 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="relative z-10">
                             <div className="mb-4 inline-block bg-white/10 p-3 rounded-lg transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                                 {React.cloneElement(solutions[2].icon, { className: "h-6 w-6 text-[#89FAB7] transition-colors duration-300 group-hover:text-[#89FAB7]" })}
                             </div>
                             <h3 className="text-base md:text-lg font-semibold text-white mb-3 transition-colors duration-300 group-hover:text-[#89FAB7]">{solutions[2].title}</h3>
                             <p className="text-xs md:text-sm text-gray-400 transition-colors duration-300 group-hover:text-gray-300">{solutions[2].description}</p>
                         </div>
                     </div>
                 </div>
                 
                 {/* Grid inferior - 3 columnas asimétricas */}
                 <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
                     {/* Card mediano - ocupa 4 columnas */}
                     <div className="md:col-span-4 group relative bg-gradient-to-br from-[#A370FF]/20 to-[#A370FF]/10 border border-[#A370FF]/30 rounded-xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-[#A370FF]/30 hover:border-[#A370FF]/50 hover:shadow-2xl hover:shadow-[#A370FF]/30 hover:scale-105 text-left overflow-hidden transform-gpu">
                         <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(163, 112, 255, 0.25), transparent 100%)"}}></div>
                         <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-[#A370FF]/20 to-[#A370FF]/10 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-[#A370FF]/20 to-[#A370FF]/10 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="relative z-10">
                             <div className="mb-4 inline-block bg-white/10 p-3 rounded-lg transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                                 {React.cloneElement(solutions[3].icon, { className: "h-6 w-6 text-[#A370FF] transition-colors duration-300 group-hover:text-[#A370FF]" })}
                             </div>
                             <h3 className="text-lg md:text-xl font-semibold text-white mb-3 transition-colors duration-300 group-hover:text-[#A370FF]">{solutions[3].title}</h3>
                             <p className="text-sm md:text-base text-gray-400 transition-colors duration-300 group-hover:text-gray-300">{solutions[3].description}</p>
                         </div>
                     </div>
                     
                     {/* Card mediano - ocupa 4 columnas */}
                     <div className="md:col-span-4 group relative bg-gradient-to-br from-[#6AB7FF]/20 to-[#6AB7FF]/10 border border-[#6AB7FF]/30 rounded-xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-[#6AB7FF]/30 hover:border-[#6AB7FF]/50 hover:shadow-2xl hover:shadow-[#6AB7FF]/30 hover:scale-105 text-left overflow-hidden transform-gpu">
                         <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(106, 183, 255, 0.25), transparent 100%)"}}></div>
                         <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-[#6AB7FF]/20 to-[#6AB7FF]/10 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-[#6AB7FF]/20 to-[#6AB7FF]/10 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="relative z-10">
                             <div className="mb-4 inline-block bg-white/10 p-3 rounded-lg transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                                 {React.cloneElement(solutions[4].icon, { className: "h-6 w-6 text-[#6AB7FF] transition-colors duration-300 group-hover:text-[#6AB7FF]" })}
                             </div>
                             <h3 className="text-lg md:text-xl font-semibold text-white mb-3 transition-colors duration-300 group-hover:text-[#6AB7FF]">{solutions[4].title}</h3>
                             <p className="text-sm md:text-base text-gray-400 transition-colors duration-300 group-hover:text-gray-300">{solutions[4].description}</p>
                         </div>
                     </div>
                     
                     {/* Card pequeño - ocupa 4 columnas */}
                     <div className="md:col-span-4 group relative bg-gradient-to-br from-[#7E22CE]/20 to-[#7E22CE]/10 border border-[#7E22CE]/30 rounded-xl p-4 sm:p-6 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-[#7E22CE]/30 hover:border-[#7E22CE]/50 hover:shadow-2xl hover:shadow-[#7E22CE]/30 hover:scale-105 text-left overflow-hidden transform-gpu">
                         <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(126, 34, 206, 0.25), transparent 100%)"}}></div>
                         <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-[#7E22CE]/20 to-[#7E22CE]/10 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
                         <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-[#7E22CE]/20 to-[#7E22CE]/10 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                            <div className="relative z-10">
                             <div className="mb-4 inline-block bg-white/10 p-3 rounded-lg transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                                 {React.cloneElement(solutions[4].icon, { className: "h-6 w-6 text-[#7E22CE] transition-colors duration-300 group-hover:text-[#7E22CE]" })}
                                </div>
                             <h3 className="text-base md:text-lg font-semibold text-white mb-3 transition-colors duration-300 group-hover:text-[#7E22CE]">{solutions[4].title}</h3>
                             <p className="text-xs md:text-sm text-gray-400 transition-colors duration-300 group-hover:text-gray-300">{solutions[4].description}</p>
                            </div>
                        </div>
                </div>
            </div>
        </section>
    )
}


  const CompetitiveAdvantage = () => (
    <section id="ventajas" className="relative bg-gradient-to-br from-[#FF89ED]/10 via-[#FF89ED]/8 to-[#FF89ED]/12 py-20 sm:py-24 md:py-32 lg:py-40 xl:py-48 text-white overflow-hidden">
      {/* Parallax Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <Parallax translateY={[-90, 90]} speed={0} className="absolute top-16 left-8">
          <div className="w-64 h-64 bg-[#89FAB7]/60 rounded-full blur-3xl animate-pulse"></div>
        </Parallax>
        <Parallax translateY={[70, -70]} speed={0} className="absolute bottom-16 right-8">
          <div className="w-56 h-56 bg-[#6AB7FF]/60 rounded-full blur-2xl animate-pulse"></div>
        </Parallax>
      </div>
         <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
                     <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-8 sm:mb-12 leading-tight">Ventaja Competitiva Real y Medible</h2>
        <p className="text-base sm:text-lg lg:text-xl text-gray-400 mb-24 sm:mb-32 max-w-3xl mx-auto leading-relaxed">Nos diferenciamos por ofrecer capacidades que transforman su operación</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 md:gap-x-24 md:gap-y-32 text-center">
          <div className="group cursor-pointer">
            <div className="mb-4 sm:mb-6 flex justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white sm:w-12 sm:h-12">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12,6 12,12 16,14"></polyline>
              </svg>
            </div>
            <p className="font-bold text-lg sm:text-xl md:text-2xl transition-all duration-300 group-hover:scale-110">SERVICIO</p>
            <p className="font-thin text-4xl sm:text-5xl md:text-6xl tracking-wider transition-all duration-300 group-hover:scale-110">24/7</p>
          </div>
          <div className="group cursor-pointer">
            <div className="mb-4 sm:mb-6 flex justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white sm:w-12 sm:h-12">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
              </svg>
            </div>
            <p className="font-bold text-lg sm:text-xl md:text-2xl transition-all duration-300 group-hover:scale-110">TOTAL</p>
            <p className="font-thin text-4xl sm:text-5xl md:text-6xl tracking-wider transition-all duration-300 group-hover:scale-110">INTEGRACIÓN</p>
          </div>
          <div className="group cursor-pointer">
            <div className="mb-4 sm:mb-6 flex justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white sm:w-12 sm:h-12">
                <path d="M3 3v18h18"></path>
                <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"></path>
              </svg>
            </div>
            <p className="font-bold text-lg sm:text-xl md:text-2xl transition-all duration-300 group-hover:scale-110">DATOS EN TIEMPO REAL</p>
            <p className="font-thin text-4xl sm:text-5xl md:text-6xl tracking-wider transition-all duration-300 group-hover:scale-110">DASHBOARDS</p>
          </div>
          <div className="group cursor-pointer">
            <div className="mb-4 sm:mb-6 flex justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white sm:w-12 sm:h-12">
                <path d="M12 2v20M2 12h20"></path>
              </svg>
            </div>
            <p className="font-bold text-lg sm:text-xl md:text-2xl transition-all duration-300 group-hover:scale-110">ESCALABILIDAD</p>
            <p className="font-thin text-4xl sm:text-5xl md:text-6xl tracking-wider transition-all duration-300 group-hover:scale-110">ILIMITADA</p>
          </div>
        </div>
        </div>
    </section>
)

const AgentTypes = () => {
  const [activeTab, setActiveTab] = useState("Voz")
  const tabs = ["Voz", "Texto", "Híbrido", "RPA"] as const
  
  const agentData: Record<typeof tabs[number], {
    icon: JSX.Element;
    title: string;
    mainText: string;
    subText: string;
    metrics: string[];
    features: string[];
  }> = {
    "Voz": {
      icon: (
        <div className="relative">
          <Mic className="text-4xl text-[#7423FF]" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#7423FF] rounded-full animate-pulse"></div>
        </div>
      ),
      title: "AGENTES DE VOZ",
      mainText: "Llamadas automáticas con IA conversacional natural",
      subText: "Atención telefónica 24/7, verificación de identidad por voz",
      metrics: ["99.9% precisión", "Respuesta <2s", "24/7 disponible"],
      features: ["Llamadas automáticas", "Verificación de identidad", "Atención personalizada", "Integración CRM"]
    },
    "Texto": {
      icon: (
        <div className="relative">
          <MessageSquare className="text-4xl text-[#34D399]" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#34D399] rounded-full animate-pulse"></div>
        </div>
      ),
      title: "AGENTES DE TEXTO",
      mainText: "Agentes de chat para WhatsApp, Telegram o Messenger",
      subText: "WhatsApp, email, chat web con respuestas instantáneas",
      metrics: ["<1s respuesta", "Multi-canal", "Escalable"],
      features: ["WhatsApp Business", "Chat web", "Email automático", "Integración omnicanal"]
    },
    "Híbrido": {
      icon: (
        <div className="relative">
          <div className="flex items-center space-x-2">
            <Mic className="text-3xl text-[#7423FF]" />
            <MessageSquare className="text-3xl text-[#34D399]" />
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#82ECFF] rounded-full animate-pulse"></div>
        </div>
      ),
      title: "AGENTES HÍBRIDOS",
      mainText: "Voz y texto integrados en una sola solución",
      subText: "Transición fluida entre canales, experiencia omnicanal completa",
      metrics: ["Omnicanal", "Sincronizado", "Inteligente"],
      features: ["Voz + Texto", "Transición automática", "Contexto compartido", "Analytics unificado"]
    },
    "RPA": {
      icon: (
        <div className="relative">
          <Cog className="text-4xl text-[#7423FF]" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#626262] rounded-full animate-pulse"></div>
        </div>
      ),
      title: "RPA (ROBOTIC PROCESS AUTOMATION)",
      mainText: "Automatización inteligente de procesos empresariales",
      subText: "Automatización de tareas repetitivas con IA avanzada",
      metrics: ["99.5% precisión", "24/7 operación", "ROI 300%"],
      features: ["Automatización de procesos", "Integración de sistemas", "Monitoreo en tiempo real", "Escalabilidad empresarial"]
    }
  }

  return (
    <section id="agentes" className="relative bg-gradient-to-br from-[#0A0A0A]/90 via-[#0A0A0A]/95 to-[#0A0A0A]/90 py-16 sm:py-20 lg:py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <Parallax translateY={[-50, 50]} speed={0} className="absolute top-20 right-32">
          <div className="w-32 h-32 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        </Parallax>
        <Parallax translateY={[50, -50]} speed={0} className="absolute bottom-20 left-32">
          <div className="w-28 h-28 bg-green-500/20 rounded-full blur-2xl animate-pulse"></div>
        </Parallax>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-12 sm:mb-16 leading-tight">
          Tipos de Agentes IA
        </h2>
        
        {/* Tabs */}
        <div className="flex justify-center mb-8 sm:mb-12 px-4">
          <div className="flex flex-wrap justify-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl shadow-black/20">
            {tabs.map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm sm:text-base font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 ${
                  activeTab === tab 
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/30' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content Cards */}
        <div className="flex justify-center items-center">
          {tabs.map((tab, index) => {
            const data = agentData[tab];
            const isActive = activeTab === tab;
            
            return (
              <div
                key={tab}
                className={`relative group transition-all duration-500 ease-in-out max-w-xl w-full ${
                  isActive ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
                }`}
                style={{ display: isActive ? 'block' : 'none' }}
              >

                
                <div className={`relative bg-gradient-to-br ${
                  tab === "Voz" 
                    ? 'from-[#7423FF]/20 to-[#7423FF]/10 border-[#7423FF]/30' 
                    : tab === "Texto"
                    ? 'from-[#34D399]/20 to-[#34D399]/10 border-[#34D399]/30'
                    : tab === "Híbrido"
                    ? 'from-[#82ECFF]/20 to-[#82ECFF]/10 border-[#82ECFF]/30'
                    : 'from-[#626262]/20 to-[#626262]/10 border-[#626262]/30'
                } border rounded-xl p-4 sm:p-6 backdrop-blur-sm overflow-hidden`}>
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="mb-4 inline-block bg-white/10 p-3 rounded-lg">
                      {data.icon}
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-3 sm:mb-4">
                      {data.title}
                    </h3>
                    
                    {/* Main Text */}
                    <p className="text-sm sm:text-base lg:text-lg text-gray-400 leading-relaxed mb-4">
                      {data.mainText}
                    </p>
                    


                    {/* Metrics */}
                    <div className="flex flex-wrap justify-center gap-4 mb-8">
                      {data.metrics.map((metric, i) => (
                        <div key={i} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-blue-300" />
                          <span className="text-sm text-gray-300">{metric}</span>
                        </div>
                      ))}
                    </div>

                    {/* Features */}
                    <h4 className="text-lg font-bold text-white mb-6 text-center">Características:</h4>
                    <div className="flex flex-wrap justify-center gap-4">
                      {data.features.map((feature, i) => (
                        <div key={i} className="flex items-center space-x-2">
                          <CheckCircle className={`h-4 w-4 ${
                            tab === "Voz" ? 'text-[#7423FF]' : tab === "Texto" ? 'text-[#34D399]' : tab === "Híbrido" ? 'text-[#82ECFF]' : 'text-[#626262]'
                          }`} />
                          <span className="text-sm text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>


                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  )
}

const Results = () => {
    const results = [
        { 
            value: "-30%", 
            label: "Reducción de Costos", 
            sublabel: "frente a un operador humano.",
            icon: <TrendingDown className="text-3xl text-white" />
        },
        { 
            value: "+40%", 
            label: "Mejora en Satisfacción", 
            sublabel: "Por inmediatez en la experiencia.",
            icon: <TrendingUp className="text-3xl text-white" />
        },
        { 
            value: "x5", 
            label: "Más Productividad", 
            sublabel: "Entrega 5 veces más data.",
            icon: <Zap className="text-3xl text-white" />
        },
        { 
            value: "+300%", 
            label: "Incremento en Ventas", 
            sublabel: "Con seguimiento IA.",
            icon: <Target className="text-3xl text-white" />
        },
    ]
                    return (
                      <section id="resultados" className="relative bg-gradient-to-br from-[#A370FF]/10 via-[#A370FF]/8 to-[#A370FF]/12 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
            {/* Parallax Background Elements */}
            <div className="absolute inset-0 opacity-10">
              <Parallax translateY={[-120, 120]} speed={0} className="absolute top-24 left-24">
                <div className="w-44 h-44 bg-[#9CA3AF]/60 rounded-full blur-3xl animate-pulse"></div>
              </Parallax>
              <Parallax translateY={[100, -100]} speed={0} className="absolute bottom-24 right-24">
                <div className="w-36 h-36 bg-[#7E22CE]/60 rounded-full blur-2xl animate-pulse"></div>
              </Parallax>
            </div>
             <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
                 <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">Resultados, No Promesas</h2>
                 <p className="text-base sm:text-lg lg:text-xl text-gray-400 mb-12 sm:mb-16 max-w-3xl mx-auto leading-relaxed">Impacto medible en las métricas que definen su negocio</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {results.map((r,i) => (
                         <div key={i} className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-blue-400/20 rounded-xl p-4 sm:p-6 backdrop-blur-sm text-center overflow-hidden transition-all duration-500 ease-out hover:bg-white/10 hover:border-blue-400/40 hover:shadow-2xl hover:shadow-blue-500/20 hover:scale-105 transform-gpu">
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: "radial-gradient(80% 80% at 50% 120%, rgba(59, 130, 246, 0.15), transparent 100%)"}}></div>
                            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-blue-500/10 to-blue-500/5 blur-3xl transition-all duration-700 group-hover:scale-150"></div>
                            <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-blue-500/10 to-blue-500/5 blur-2xl transition-all duration-700 group-hover:scale-150"></div>
                            <div className="relative z-10">
                                <div className="mb-4 flex justify-center">
                                    <div className="inline-block bg-white/10 p-3 rounded-lg transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                                        {r.icon}
                                    </div>
                                </div>
                                <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-3 transition-colors duration-300 group-hover:text-blue-100">{r.value}</p>
                                <p className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-white transition-colors duration-300 group-hover:text-blue-50">{r.label}</p>
                                <p className="text-gray-400 text-xs sm:text-sm md:text-base mt-1 sm:mt-2 transition-colors duration-300 group-hover:text-gray-300 leading-relaxed">{r.sublabel}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

const IndustrySuccess = () => {
  const [activeTab, setActiveTab] = useState("Banca")
  const tabs = ["Banca", "Seguros", "Salud", "Inmobiliaria", "Retail"] as const
  
  const industryData: Record<typeof tabs[number], {
    icon: JSX.Element;
    title: string;
    mainText: string;
    subText: string;
  }> = {
    "Banca": {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
          <rect x="2" y="6" width="20" height="12" rx="2" ry="2"></rect>
          <line x1="2" x2="22" y1="12" y2="12"></line>
        </svg>
      ),
      title: "BANCA",
      mainText: "-40% costos operativos con agentes IA",
      subText: "Atención 24/7, verificación automática de identidad completa"
    },
    "Seguros": {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      ),
      title: "SEGUROS",
      mainText: "-60% tiempo en procesamiento de siniestros",
      subText: "Detección automática de fraudes, atención personalizada"
    },
    "Salud": {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
        </svg>
      ),
      title: "SALUD",
      mainText: "+50% eficiencia en gestión de citas médicas",
      subText: "Optimización de horarios, atención al paciente 24/7 continua"
    },
    "Inmobiliaria": {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9,22 9,12 15,12 15,22"></polyline>
        </svg>
      ),
      title: "INMOBILIARIA",
      mainText: "+35% conversión de leads cualificados",
      subText: "Seguimiento automático, gestión inteligente de visitas"
    },
    "Retail": {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" x2="21" y1="6" y2="6"></line>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
      ),
      title: "RETAIL",
      mainText: "+45% incremento en ventas online",
      subText: "Asistencia personalizada, recomendaciones inteligentes"
    }
  }
      return (
      <section className="relative bg-gradient-to-br from-[#6AB7FF]/10 via-[#6AB7FF]/8 to-[#6AB7FF]/12 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
        {/* Parallax Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <Parallax translateY={[-110, 110]} speed={0} className="absolute top-20 right-32">
            <div className="w-38 h-38 bg-[#9CA3AF]/60 rounded-full blur-3xl animate-pulse"></div>
          </Parallax>
          <Parallax translateY={[90, -90]} speed={0} className="absolute bottom-20 left-32">
            <div className="w-30 h-30 bg-[#A370FF]/60 rounded-full blur-2xl animate-pulse"></div>
          </Parallax>
        </div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-12 sm:mb-16 leading-tight">Éxito Comprobado en Industrias Líderes</h2>
        <div className="flex justify-center mb-6 sm:mb-8 px-4">
          <div className="flex flex-wrap justify-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl shadow-black/20">
            {tabs.map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 sm:px-4 md:px-6 py-2 sm:py-3 text-sm sm:text-base font-light rounded-xl transition-all duration-300 ease-out transform hover:scale-110 ${
                  activeTab === tab 
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="relative h-64 flex items-center justify-center">
          {tabs.map((tab, index) => {
            const isActive = activeTab === tab;
            const data = industryData[tab];
            
            return (
              <div
                key={tab}
                className={`absolute w-full max-w-lg transition-all duration-500 ease-in-out ${
                  isActive 
                    ? 'opacity-100 z-10' 
                    : 'opacity-0 z-0'
                }`}
              >
                <div className="relative bg-gradient-to-r from-purple-600/50 to-indigo-600/50 border border-white/10 backdrop-blur-sm p-8 rounded-xl flex items-center justify-center space-x-6 h-48">
                  <div className="flex items-center justify-center space-x-6">
                    <div className="text-4xl">
                      {data.icon}
                    </div>
                    <div className="text-left">
                      <p className="text-3xl font-bold text-white">{data.title}</p>
                      <p className="text-lg text-indigo-200">{data.mainText}</p>
                      <p className="text-base text-indigo-300">{data.subText}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  )
}

const CTAForm = () => {
     const [formData, setFormData] = useState({
         nombre: '',
         empresa: '',
         email: '',
         proceso: '',
         telefono: ''
     })
     const [errors, setErrors] = useState<{[key: string]: string}>({})
     const [isSubmitting, setIsSubmitting] = useState(false)
     const [isSubmitted, setIsSubmitted] = useState(false)

     const validateForm = () => {
         const newErrors: {[key: string]: string} = {}
         
         if (!formData.nombre.trim()) newErrors.nombre = 'Nombre es requerido'
         if (!formData.empresa.trim()) newErrors.empresa = 'Empresa es requerida'
         if (!formData.email.trim()) newErrors.email = 'El email es requerido'
         else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email inválido'
         else {
             // Validar que no sea un correo personal
             const personalDomains = ['gmail.com', 'outlook.com', 'hotmail.com', 'yahoo.com', 'yahoo.es', 'live.com', 'msn.com']
             const emailDomain = formData.email.split('@')[1]?.toLowerCase()
             if (personalDomains.includes(emailDomain)) {
                 newErrors.email = 'Ingresa un correo corporativo'
             }
         }
         if (!formData.telefono.trim()) {
            newErrors.telefono = 'El celular es requerido'
        } else {
            const digitsOnly = formData.telefono.replace(/[^0-9]/g, ''); // Elimina todo excepto dígitos
            if (digitsOnly.length < 7 || digitsOnly.length > 15) {
                newErrors.telefono = 'El celular debe tener entre 7 y 15 dígitos'
            }
        }
        if (!formData.proceso.trim()) newErrors.proceso = 'El proceso es requerido'
         
         setErrors(newErrors)
         return Object.keys(newErrors).length === 0
     }

     const handleSubmit = async (e: React.FormEvent) => {
         e.preventDefault()
         if (!validateForm()) return
         
         setIsSubmitting(true)
         // Simular envío
         await new Promise(resolve => setTimeout(resolve, 2000))
         setIsSubmitting(false)
         setIsSubmitted(true)
         
         // Reset form después de 3 segundos
         setTimeout(() => {
             setFormData({nombre: '', empresa: '', email: '', proceso: '', telefono: ''})
             setIsSubmitted(false)
         }, 3000)
     }

     const handleChange = (field: string, value: string) => {
         setFormData(prev => ({...prev, [field]: value}))
         if (errors[field]) {
             setErrors(prev => ({...prev, [field]: ''}))
         }
     }

                return (
          <section id="contacto" className="relative bg-gradient-to-br from-[#9CA3AF]/10 via-[#9CA3AF]/8 to-[#9CA3AF]/12 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
            {/* Parallax Background Elements */}
            <div className="absolute inset-0 opacity-10">
              <Parallax translateY={[-130, 130]} speed={0} className="absolute top-32 left-32">
                <div className="w-40 h-40 bg-[#7E22CE]/60 rounded-full blur-3xl animate-pulse"></div>
              </Parallax>
              <Parallax translateY={[110, -110]} speed={0} className="absolute bottom-32 right-32">
                <div className="w-34 h-34 bg-[#A370FF]/60 rounded-full blur-2xl animate-pulse"></div>
              </Parallax>
            </div>
              <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
                  <div className="group relative bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-4 sm:p-6 md:p-8 lg:p-12 backdrop-blur-sm transition-all duration-500 ease-out overflow-hidden transform-gpu">
                     <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 blur-3xl"></div>
                     <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-gradient-to-tr from-purple-500/10 to-purple-500/5 blur-2xl"></div>
                     <div className="relative z-10">
                         <div className="text-center mb-6 sm:mb-8 md:mb-12">
                             <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 leading-tight">Automate Processes with AI Agents</h2>
                             <p className="text-base sm:text-lg lg:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">We help businesses reduce costs and increase productivity with Voice and Text AI Agents with hyper realistic capabilities</p>
                         </div>
                         
                         {isSubmitted ? (
                             <div className="text-center py-12">
                                 <div className="mb-6">
                                     <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                         </svg>
                                     </div>
                                     <h3 className="text-2xl font-bold text-white mb-2">¡Mensaje Enviado!</h3>
                                     <p className="text-gray-400">Nos contactaremos contigo muy pronto</p>
                                 </div>
                             </div>
                         ) : (
                             <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                                     <div>
                                         <div className="relative">
                                             <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-20">
                                                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                     <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                                     <circle cx="12" cy="7" r="4"></circle>
                                                 </svg>
                                             </div>
                                             <Input 
                                                 type="text" 
                                                 placeholder="Nombre Completo *" 
                                                 value={formData.nombre}
                                                 onChange={(e) => handleChange('nombre', e.target.value)}
                                                 className={`bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base pl-10 ${errors.nombre ? 'border-red-500' : ''}`}
                                             />
                                         </div>
                                         {errors.nombre && (
                                           <div role="alert" className="relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground text-foreground bg-red-500/10 border-red-500/20 mt-2">
                                             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-x h-4 w-4 text-red-400">
                                               <circle cx="12" cy="12" r="10"></circle>
                                               <path d="m15 9-6 6"></path>
                                               <path d="m9 9 6 6"></path>
                                             </svg>
                                             <div className="text-sm [&_p]:leading-relaxed text-red-400">{errors.nombre}</div>
                                           </div>
                                         )}
                                     </div>
                                     <div>
                                         <div className="relative">
                                             <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-20">
                                                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                     <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                                     <polyline points="9,22 9,12 15,12 15,22"></polyline>
                                                 </svg>
                                             </div>
                                             <Input 
                                                 type="text" 
                                                 placeholder="Nombre de la Empresa *" 
                                                 value={formData.empresa}
                                                 onChange={(e) => handleChange('empresa', e.target.value)}
                                                 className={`bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base pl-10 ${errors.empresa ? 'border-red-500' : ''}`}
                                             />
                                         </div>
                                         {errors.empresa && (
                                           <div role="alert" className="relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground text-foreground bg-red-500/10 border-red-500/20 mt-2">
                                             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-x h-4 w-4 text-red-400">
                                               <circle cx="12" cy="12" r="10"></circle>
                                               <path d="m15 9-6 6"></path>
                                               <path d="m9 9 6 6"></path>
                                             </svg>
                                             <div className="text-sm [&_p]:leading-relaxed text-red-400">{errors.empresa}</div>
                                           </div>
                                         )}
                                     </div>
                                 </div>
                                 
                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                                     <div>
                                         <div className="relative">
                                             <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-20">
                                                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                     <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                                     <polyline points="22,6 12,13 2,6"></polyline>
                                                 </svg>
                                             </div>
                                             <Input 
                                                 type="email" 
                                                 placeholder="Email Corporativo *" 
                                                 value={formData.email}
                                                 onChange={(e) => handleChange('email', e.target.value)}
                                                 className={`bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base pl-10 ${errors.email ? 'border-red-500' : ''}`}
                                             />
                                         </div>
                                         {errors.email && (
                                           <div role="alert" className="relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground text-foreground bg-red-500/10 border-red-500/20 mt-2">
                                             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-x h-4 w-4 text-red-400">
                                               <circle cx="12" cy="12" r="10"></circle>
                                               <path d="m15 9-6 6"></path>
                                               <path d="m9 9 6 6"></path>
                                             </svg>
                                             <div className="text-sm [&_p]:leading-relaxed text-red-400">{errors.email}</div>
                                           </div>
                                         )}
                                     </div>
                                     <div>
                                         <div className="relative">
                                             <PhoneCountrySelector 
                                                 value={formData.telefono}
                                                 onChange={(value) => handleChange('telefono', value)}
                                             />
                                         </div>
                                         {errors.telefono && (
                                           <div role="alert" className="relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground text-foreground bg-red-500/10 border-red-500/20 mt-2">
                                             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-x h-4 w-4 text-red-400">
                                               <circle cx="12" cy="12" r="10"></circle>
                                               <path d="m15 9-6 6"></path>
                                               <path d="m9 9 6 6"></path>
                                             </svg>
                                             <div className="text-sm [&_p]:leading-relaxed text-red-400">{errors.telefono}</div>
                                           </div>
                                         )}
                                     </div>
                                 </div>

                                 <div>
                                     <div className="relative">
                                         <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-20">
                                             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                 <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                                                 <circle cx="12" cy="12" r="10"></circle>
                                                 <line x1="12" x2="12" y1="17" y2="17"></line>
                                             </svg>
                                         </div>
                                         <Input 
                                             type="text" 
                                             placeholder="¿En qué proceso busca mejorar? *" 
                                             value={formData.proceso}
                                             onChange={(e) => handleChange('proceso', e.target.value)}
                                             className={`bg-black/30 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-500 focus:ring-purple-500/20 transition-all duration-300 h-12 text-base pl-10 ${errors.proceso ? 'border-red-500' : ''}`}
                                         />
                                     </div>
                                     {errors.proceso && (
                                       <div role="alert" className="relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground text-foreground bg-red-500/10 border-red-500/20 mt-2">
                                         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-x h-4 w-4 text-red-400">
                                           <circle cx="12" cy="12" r="10"></circle>
                                           <path d="m15 9-6 6"></path>
                                           <path d="m9 9 6 6"></path>
                                         </svg>
                                         <div className="text-sm [&_p]:leading-relaxed text-red-400">{errors.proceso}</div>
                                       </div>
                                     )}
                                 </div>

                                 <Button 
                                     type="submit" 
                                     disabled={isSubmitting}
                                     className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm sm:text-base md:text-lg lg:text-xl py-3 sm:py-4 md:py-6 mt-6 sm:mt-8 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed font-light"
                                 >
                                     {isSubmitting ? (
                                         <span className="flex items-center justify-center">
                                             <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                             </svg>
                                             Enviando...
                                         </span>
                                     ) : 'Agendar Reunión'}
                                 </Button>
                                 
                                 <Button 
                                     type="button"
                                     className="w-full bg-[#10141C] hover:bg-[#10141C]/80 border border-gray-600 text-gray-300 hover:text-white text-sm sm:text-base md:text-lg lg:text-xl py-3 sm:py-4 md:py-6 mt-4 transition-all duration-300 font-light"
                                 >
                                     Más Información
                                 </Button>
                                 
                                 <p className="text-center text-xs sm:text-sm text-gray-500 mt-4">
                                     * Campos obligatorios. Sus datos están protegidos y no serán compartidos.
                                 </p>
                    </form>
                         )}
                     </div>
                </div>
            </div>
        </section>
    )
}


// Footer Corporativo
const Footer = () => (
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
        <Link href="#soluciones" className="block hover:text-white transition-colors">Generación de Leads</Link>
        <Link href="#soluciones" className="block hover:text-white transition-colors">Atención al Cliente</Link>
        <Link href="#soluciones" className="block hover:text-white transition-colors">Optimización de Cobranzas</Link>
        <Link href="#soluciones" className="block hover:text-white transition-colors">Encuestas Inteligentes</Link>
      </div>
      <div className="space-y-3">
        <h4 className="text-white font-semibold mb-3">Empresa</h4>
        <Link href="#metodologia" className="block hover:text-white transition-colors">Metodología</Link>
        <Link href="#ventajas" className="block hover:text-white transition-colors">Ventajas</Link>
        <Link href="#resultados" className="block hover:text-white transition-colors">Resultados</Link>
        <Link href="#contacto" className="block hover:text-white transition-colors">Contacto</Link>
        <Link href="/about" className="block hover:text-white transition-colors">Sobre Nosotros</Link>
        <Link href="/team" className="block hover:text-white transition-colors">Nuestro Equipo</Link>
      </div>
      <div className="space-y-3">
        <h4 className="text-white font-semibold mb-3">Certificaciones</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span>ISO 27001 - Seguridad</span>
          </div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span>SOC 2 Type II</span>
          </div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span>GDPR Compliance</span>
          </div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span>HIPAA Ready</span>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <h4 className="text-white font-semibold mb-3">Contacto</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Mail className="h-4 w-4 text-purple-400" />
            <span>contacto@uplabs.ai</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg className="h-4 w-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>New York, USA</span>
          </div>
        </div>
        <div className="flex space-x-4 mt-4">
          <Link href="https://www.linkedin.com" target="_blank" className="hover:text-white transition-colors">
            <Linkedin className="h-5 w-5" />
          </Link>
          <Link href="https://twitter.com" target="_blank" className="hover:text-white transition-colors">
            <Twitter className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
    <div className="border-t border-[#374151]/40 py-4 text-center text-xs text-gray-500">
      © {new Date().getFullYear()} UPLABS AI · Todos los derechos reservados
    </div>
  </footer>
)

export default function LandingPage() {
  return (
    <ParallaxProvider>
      <div className="bg-black">
        <Header />
        <main>
            <Hero />
            <Methodology />
            <Solutions />
            <CompetitiveAdvantage />
            <AgentTypes />
            <Results />
            <IndustrySuccess />
            <CTAForm />
        </main>
            <Footer />
      </div>
    </ParallaxProvider>
  )
}
