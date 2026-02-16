'use client'

import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-primary cursor-pointer" onClick={() => scrollToSection('home')}>
             CognivaBharat Tech
            </h1>
          </div>
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-primary hover:text-[#1e40af] transition-colors font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-primary hover:text-[#1e40af] transition-colors font-medium"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('training')}
              className="text-primary hover:text-[#1e40af] transition-colors font-medium"
            >
              Training
            </button>
    
            <button
              onClick={() => scrollToSection('contact')}
              className="text-primary hover:text-[#1e40af] transition-colors font-medium"
            >
              Contact
            </button>
          </div>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-accent text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#d97706] transition-colors shadow-md"
          >
            Get Started
          </button>
        </div>
      </div>
    </nav>
  )
}
