'use client'

import { useState } from 'react'

export default function Training() {
  const [showEnrollForm, setShowEnrollForm] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [showInternshipForm, setShowInternshipForm] = useState(false)
  const [showThankYou, setShowThankYou] = useState(false)
  const [lastSubmission, setLastSubmission] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    course: '',
  })

  const courses = [
    {
      id: 1,
      title: 'DevOps & AWS with AI',
      duration: '3 Months',
      fee: '₹25,000',
    },
    {
      id: 2,
      title: 'Full Stack Development with AI',
      duration: '6 Months',
      fee: '₹35,000',
    },
    {
      id: 3,
      title: 'MERN / MEAN Stack',
      duration: '4 Months',
      fee: '₹30,000',
    },
    {
      id: 4,
      title: 'Master in Data Science with AI',
      duration: '6 Months',
      fee: '₹40,000',
    },
    {
      id: 5,
      title: 'Digital Marketing with AI',
      duration: '3 Months',
      fee: '₹20,000',
    },
    {
      id: 6,
      title: 'Cyber Security',
      duration: '4 Months',
      fee: '₹35,000',
    },
  ]

  const handleEnroll = (course) => {
    setSelectedCourse(course)
    setFormData({ ...formData, course: course.title })
    setShowEnrollForm(true)
  }

  const handleInternshipClick = () => {
    setFormData({ ...formData, course: 'Internship Program' })
    setShowInternshipForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('http://localhost:8000/api/submit-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setLastSubmission(formData)
        setShowThankYou(true)
        setFormData({ name: '', mobile: '', email: '', course: '' })
        setShowEnrollForm(false)
        setShowInternshipForm(false)
        setSelectedCourse(null)
      } else {
        alert('Error submitting form. Please try again.')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error submitting form. Please try again.')
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="training" className="py-20 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-12 text-center">
          Training & Internship Programs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 h-full flex flex-col justify-between"
            >
              <h3 className="text-xl font-semibold text-secondary mb-4">
                {course.title}
              </h3>
              <div className="space-y-2 mb-6">
                <p className="text-text">
                  <span className="font-semibold">Duration:</span> {course.duration}
                </p>
                <p className="text-text">
                  <span className="font-semibold">Fee:</span> {course.fee}
                </p>
              </div>
              <button
                onClick={() => handleEnroll(course)}
                className="w-full bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#d97706] transition-colors shadow-md"
              >
                Enroll Now
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200 mb-8">
          <h3 className="text-2xl font-semibold text-secondary mb-4">
            Internship Highlights
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <li className="flex items-center text-text">
              <span className="text-accent mr-2">✓</span>
              3 / 6 months duration
            </li>
            <li className="flex items-center text-text">
              <span className="text-accent mr-2">✓</span>
              Real-time projects
            </li>
            <li className="flex items-center text-text">
              <span className="text-accent mr-2">✓</span>
              Mentorship & certification
            </li>
            <li className="flex items-center text-text">
              <span className="text-accent mr-2">✓</span>
              Career & placement guidance
            </li>
          </ul>
          <button
            onClick={handleInternshipClick}
            className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#d97706] transition-colors shadow-md"
          >
            Apply for Internship
          </button>
        </div>

        {(showEnrollForm || showInternshipForm) && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-2xl">
              <h3 className="text-2xl font-bold text-secondary mb-6">
                {showEnrollForm ? 'Enrollment Form' : 'Internship Application'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-text font-medium mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-text font-medium mb-2">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-text font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#d97706] transition-colors"
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowEnrollForm(false)
                      setShowInternshipForm(false)
                      setFormData({ name: '', mobile: '', email: '', course: '' })
                    }}
                    className="flex-1 bg-gray-200 text-text px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showThankYou && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-2xl text-center">
              <h3 className="text-2xl font-bold text-secondary mb-4">
                Thank you for choosing CognivaBharat Tech!
              </h3>
              <p className="text-text mb-2">
                {lastSubmission?.name
                  ? `Dear ${lastSubmission.name},`
                  : 'Dear Learner,'}
              </p>
              <p className="text-text mb-4">
                {lastSubmission?.course
                  ? `Your interest in our "${lastSubmission.course}" program has been received.`
                  : 'Your course enquiry has been received.'}
              </p>
              <p className="text-text mb-6">
                Our team will contact you shortly with payment details and next steps.
                Once your payment is completed, you will get a confirmation email with all the course information.
              </p>
              <button
                onClick={() => setShowThankYou(false)}
                className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-md"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
