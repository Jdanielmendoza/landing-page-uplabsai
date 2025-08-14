'use client'

import React, { useRef, useEffect } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'

interface HeroSphereAnimationProps {
  userLevel?: number;
  assistantLevel?: number;
  initialColor1?: string; // Hex color string (e.g., "#FD82FF")
  initialColor2?: string; // Hex color string (e.g., "#5500FF")
}

const HeroSphereAnimation: React.FC<HeroSphereAnimationProps> = ({ userLevel = 0, assistantLevel = 0, initialColor1 = "#82ECFF", initialColor2 = "#9D00FF" }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const isHoveringRef = useRef(false);
  const userLevelRef = useRef(0)
  const assistantLevelRef = useRef(0)
  const frameCountRef = useRef(0)
  const smoothedMixRef = useRef(0)

  useEffect(() => { userLevelRef.current = userLevel }, [userLevel])
  useEffect(() => { assistantLevelRef.current = assistantLevel }, [assistantLevel])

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
      // Esfera optimizada: menos segmentos para mejor rendimiento
      const shellGeometry = new THREE.SphereGeometry(12, 32, 32);
      const shell = new THREE.Mesh(shellGeometry, shellMaterial);
      scene.add(shell);

      const particlesCount = 10000;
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

      // Guardar posiciones originales y velocidades para física ligera
      const originalPositions = new Float32Array(positions.length);
      originalPositions.set(positions);
      const velocities = new Float32Array(positions.length); // inicia en cero

      // Convert hex colors to vec3 (0-1 range)
      const hexToVec3 = (hex: string) => {
        const r = parseInt(hex.substring(1, 3), 16) / 255;
        const g = parseInt(hex.substring(3, 5), 16) / 255;
        const b = parseInt(hex.substring(5, 7), 16) / 255;
        return `vec3(${r.toFixed(2)}, ${g.toFixed(2)}, ${b.toFixed(2)})`;
      };

      const particleMaterial = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0.0 },
          uSize: { value: 28.0 * renderer.getPixelRatio() },
          uNoiseAmp: { value: 0.0 }
        },
        vertexShader: `
          uniform float uTime;
          uniform float uSize;
          uniform float uNoiseAmp;
          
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
            float noiseAmp = 1.5 + uNoiseAmp; // audio-driven deformación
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
            vec3 color1 = ${hexToVec3(initialColor1)};
            vec3 color2 = ${hexToVec3(initialColor2)};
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
        frameCountRef.current += 1;
        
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

        // Mezcla de audio (usuario + asistente) previa a física
        const uLevelAudio = Math.min(Math.max(userLevelRef.current, 0), 1)
        const aLevelAudio = Math.min(Math.max(assistantLevelRef.current, 0), 1)
        const audioMixLevel = Math.max(uLevelAudio * 0.8, aLevelAudio * 1.0)

        // Física ligera: resortes hacia posición original + dispersión por mouse y audio
        const STIFFNESS = 0.02;  // retorno un poco más firme
        const DAMPING = 0.935;   // amortiguación un poco mayor
        // Dirección del mouse en espacio mundo (aprox)
        const mouseDir = new THREE.Vector3(mouseRef.current.x, mouseRef.current.y, 0.5)
          .unproject(camera)
          .sub(camera.position)
          .normalize();
        const posAttr = particlesGeometry.getAttribute('position') as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < arr.length; i += 3) {
          const px = arr[i];
          const py = arr[i + 1];
          const pz = arr[i + 2];
          const ox = originalPositions[i];
          const oy = originalPositions[i + 1];
          const oz = originalPositions[i + 2];

          // Vector hacia original (muelle)
          velocities[i] += (ox - px) * STIFFNESS;
          velocities[i + 1] += (oy - py) * STIFFNESS;
          velocities[i + 2] += (oz - pz) * STIFFNESS;

          // Empuje radial, reforzado en dirección del mouse (aplica a toda la esfera con base alta)
          if (isHoveringRef.current) {
            const len = Math.sqrt(px * px + py * py + pz * pz) || 1.0;
            const ux = px / len; const uy = py / len; const uz = pz / len;
            const closeness = Math.max(0, ux * mouseDir.x + uy * mouseDir.y + uz * mouseDir.z); // 0..1
            const push = 0.04 + 0.18 * closeness; // fuerza de dispersión más sutil
            velocities[i] += ux * push;
            velocities[i + 1] += uy * push;
            velocities[i + 2] += uz * push;
          }

          // Empuje radial por audio (usuario/IA)
          if (audioMixLevel > 0.02) {
            const lenA = Math.sqrt(px * px + py * py + pz * pz) || 1.0;
            const uxA = px / lenA; const uyA = py / lenA; const uzA = pz / lenA;
            const pushAudio = audioMixLevel * 0.10; // audio un poco más sutil
            velocities[i] += uxA * pushAudio;
            velocities[i + 1] += uyA * pushAudio;
            velocities[i + 2] += uzA * pushAudio;
          }

          // Amortiguación
          velocities[i] *= DAMPING;
          velocities[i + 1] *= DAMPING;
          velocities[i + 2] *= DAMPING;

          // Integración
          arr[i] = px + velocities[i];
          arr[i + 1] = py + velocities[i + 1];
          arr[i + 2] = pz + velocities[i + 2];
        }
        posAttr.needsUpdate = true;

        // Modulación por niveles de audio (usuario y asistente)
        const u = Math.min(Math.max(userLevelRef.current, 0), 1)
        const a = Math.min(Math.max(assistantLevelRef.current, 0), 1)
        const rawMix = Math.max(u * 0.8, a * 1.0) // prioriza asistente si habla
        // Suavizado exponencial para evitar picos y reducir costos de repintado
        smoothedMixRef.current += (rawMix - smoothedMixRef.current) * 0.12
        const mix = smoothedMixRef.current

        // Inyectar audio en shader para deformación por ruido
        particleMaterial.uniforms.uNoiseAmp.value = Math.min(1.5, mix * 1.2)

        // Aumentar deformación general cuando hay hover
        const hoverBoost = isHoveringRef.current ? 0.06 : 0.0
        const scaleFactor = 1 + Math.min(0.12, mix * 0.09 + hoverBoost)
        shell.scale.setScalar(scaleFactor)

        // Actualiza el envMap con menos frecuencia para mejor rendimiento
        if (frameCountRef.current % 20 === 0) {
          const prevVisible = shell.visible
          shell.visible = false;
          cubeCamera.update(renderer, scene);
          shell.visible = prevVisible;
        }
        // Partículas más grandes durante dispersión (hover o audio)
        const dispersionActive = isHoveringRef.current || audioMixLevel > 0.05
        const baseSize = dispersionActive ? 40.0 : 32.0
        const sizeBoost = dispersionActive ? 40.0 : 30.0
        particleMaterial.uniforms.uSize.value = (baseSize + mix * sizeBoost) * renderer.getPixelRatio()

        //----------------------------- la esfera se ve con el movimiento fluido
        shell.visible = false; 
        cubeCamera.update(renderer, scene);
        shell.visible = true;
        //-----------------------------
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

export default HeroSphereAnimation;
