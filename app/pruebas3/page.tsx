"use client"

import HeroSphereAnimation from '@/components/three/HeroSphereAnimation';

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold text-center mb-12">Pruebas de Esferas Animadas</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Esfera 1 */}
        <div className="bg-[#1A1A1C] rounded-lg p-6 shadow-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Opción 1</h2>
          <div className="w-full max-w-sm h-64 bg-gray-900 rounded-lg overflow-hidden relative">
            <HeroSphereAnimation initialColor1="#FD82FF" initialColor2="#5500FF" />
    </div>
          <p className="mt-4 text-sm text-gray-400">color1: #FD82FF, color2: #5500FF</p>
  </div>

        {/* Esfera 2 */}
        <div className="bg-[#1A1A1C] rounded-lg p-6 shadow-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Opción 2</h2>
          <div className="w-full max-w-sm h-64 bg-gray-900 rounded-lg overflow-hidden relative">
            <HeroSphereAnimation initialColor1="#0088FF" initialColor2="#9D00FF" />
            </div>
          <p className="mt-4 text-sm text-gray-400">color1: #0088FF, color2: #9D00FF</p>
            </div>

        {/* Esfera 3 */}
        <div className="bg-[#1A1A1C] rounded-lg p-6 shadow-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Opción 3</h2>
          <div className="w-full max-w-sm h-64 bg-gray-900 rounded-lg overflow-hidden relative">
            <HeroSphereAnimation initialColor1="#AA89FA" initialColor2="#9D00FF" />
          </div>
          <p className="mt-4 text-sm text-gray-400">color1: #AA89FA, color2: #9D00FF</p>
        </div>
      </div>
      
      {/* Nuevas Esferas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        {/* Esfera 4 */}
        <div className="bg-[#1A1A1C] rounded-lg p-6 shadow-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Opción 4</h2>
          <div className="w-full max-w-sm h-64 bg-gray-900 rounded-lg overflow-hidden relative">
            <HeroSphereAnimation initialColor1="#FFD700" initialColor2="#4B0082" />
        </div>
          <p className="mt-4 text-sm text-gray-400">color1: #FFD700 (Dorado), color2: #4B0082 (Índigo Profundo)</p>
      </div>

        {/* Esfera 5 */}
        <div className="bg-[#1A1A1C] rounded-lg p-6 shadow-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Opción 5</h2>
          <div className="w-full max-w-sm h-64 bg-gray-900 rounded-lg overflow-hidden relative">
            <HeroSphereAnimation initialColor1="#FF69B4" initialColor2="#8A2BE2" />
      </div>
          <p className="mt-4 text-sm text-gray-400">color1: #FF69B4 (Rosa Brillante), color2: #8A2BE2 (Violeta Azulado)</p>
      </div>

        {/* Esfera 6 */}
        <div className="bg-[#1A1A1C] rounded-lg p-6 shadow-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Opción 6</h2>
          <div className="w-full max-w-sm h-64 bg-gray-900 rounded-lg overflow-hidden relative">
            <HeroSphereAnimation initialColor1="#00FF00" initialColor2="#00FFFF" />
        </div>
          <p className="mt-4 text-sm text-gray-400">color1: #00FF00 (Verde Lima), color2: #00FFFF (Cian Brillante)</p>
        </div>
      </div>

      {/* Más Nuevas Esferas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        {/* Esfera 7 */}
        <div className="bg-[#1A1A1C] rounded-lg p-6 shadow-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Opción 7</h2>
          <div className="w-full max-w-sm h-64 bg-gray-900 rounded-lg overflow-hidden relative">
            <HeroSphereAnimation initialColor1="#82ECFF" initialColor2="#9D00FF" />
        </div>
          <p className="mt-4 text-sm text-gray-400">color1: #82ECFF, color2: #9D00FF</p>
        </div>

        {/* Esfera 8 */}
        <div className="bg-[#1A1A1C] rounded-lg p-6 shadow-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Opción 8</h2>
          <div className="w-full max-w-sm h-64 bg-gray-900 rounded-lg overflow-hidden relative">
            <HeroSphereAnimation initialColor1="#6AB7FF" initialColor2="#5E17EB" />
        </div>
          <p className="mt-4 text-sm text-gray-400">color1: #6AB7FF, color2: #5E17EB</p>
      </div>

        {/* Esfera 9 */}
        <div className="bg-[#1A1A1C] rounded-lg p-6 shadow-lg flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Opción 9</h2>
          <div className="w-full max-w-sm h-64 bg-gray-900 rounded-lg overflow-hidden relative">
            <HeroSphereAnimation initialColor1="#D782FF" initialColor2="#5500FF" />
            </div>
          <p className="mt-4 text-sm text-gray-400">color1: #D782FF, color2: #5500FF</p>
            </div>
          </div>
    </div>
  );
}


