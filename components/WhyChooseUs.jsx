export default function WhyChooseUs() {
  const features = [
    {
      title: 'AI-first approach',
      description: 'Cutting-edge AI integration in all our solutions and training programs.',
    },
    {
      title: 'Real-time project-based learning',
      description: 'Hands-on experience with live projects and industry scenarios.',
    },
    {
      title: 'Industry mentors',
      description: 'Learn from experienced professionals working in top tech companies.',
    },
    {
      title: 'Scalable & secure solutions',
      description: 'Enterprise-grade solutions built with security and scalability in mind.',
    },
    {
      title: 'Career-focused training',
      description: 'Training programs designed to boost your career and placement opportunities.',
    },
  ]

  return (
    <section id="why-choose-us" className="py-20 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-12 text-center">
          Why Choose CBT
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200"
            >
              <h3 className="text-xl font-semibold text-secondary mb-3">
                {feature.title}
              </h3>
              <p className="text-text leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
