export default function Services() {
  const services = [
    {
      title: 'AI Automation & Intelligent Solutions',
      description: 'Leverage cutting-edge AI to automate processes and create intelligent business solutions.',
    },
    {
      title: 'Web & Mobile Application Development',
      description: 'Build scalable, responsive web and mobile applications with modern frameworks.',
    },
    {
      title: 'Cloud Integration (AWS / Azure)',
      description: 'Seamless cloud migration and integration services for enterprise scalability.',
    },
    {
      title: 'DevOps & CI/CD Automation',
      description: 'Streamline your development pipeline with automated CI/CD and DevOps practices.',
    },
    {
      title: 'Data Analytics & Business Insights',
      description: 'Transform data into actionable insights with advanced analytics and visualization.',
    },
  ]

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-12 text-center">
          Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-bg p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-primary/20"
            >
              <h3 className="text-xl font-semibold text-secondary mb-3">
                {service.title}
              </h3>
              <p className="text-text leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
