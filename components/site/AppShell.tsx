'use client'

import React from 'react'
import { ParallaxProvider } from 'react-scroll-parallax'
import Header from '@/components/site/Header'
import Footer from '@/components/site/Footer'
import { LanguageProvider } from '@/lib/language-context'
import { Toaster } from '@/components/ui/toaster'

type Props = {
  children: React.ReactNode
}

const AppShell: React.FC<Props> = ({ children }) => {
  return (
    <ParallaxProvider>
      <LanguageProvider>
        <div className="bg-black min-h-screen">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
        <Toaster />
      </LanguageProvider>
    </ParallaxProvider>
  )
}

export default AppShell


