'use client'

export default function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-secondary pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            AI-Powered Software Solutions & Industry-Ready Tech Training
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto">
            We deliver intelligent AI solutions, scalable software, and real-time project training with internships.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('services')}
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
            >
              Explore Services
            </button>
            <button
              onClick={() => scrollToSection('training')}
              className="bg-accent text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#ea580c] transition-all shadow-lg hover:shadow-xl"
            >
              Join Internship Program
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
