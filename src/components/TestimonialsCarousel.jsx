import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const TestimonialsCarousel = ({ testimonials = [], autoPlayInterval = 5000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  // Auto-advance carousel
  useEffect(() => {
    if (!isAutoPlay || testimonials.length === 0) return

    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % testimonials.length)
    }, autoPlayInterval)

    return () => clearInterval(timer)
  }, [isAutoPlay, testimonials.length, autoPlayInterval])

  if (!testimonials || testimonials.length === 0) {
    return null
  }

  const currentTestimonial = testimonials[currentIndex]

  const goToPrevious = () => {
    setCurrentIndex(prev => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlay(false)
  }

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % testimonials.length)
    setIsAutoPlay(false)
  }

  const goToSlide = (index) => {
    setCurrentIndex(index)
    setIsAutoPlay(false)
  }

  return (
    <div 
      className="relative w-full"
      onMouseEnter={() => setIsAutoPlay(false)}
      onMouseLeave={() => setIsAutoPlay(true)}
    >
      {/* Main Testimonial Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 md:p-12 rounded-lg shadow-lg"
        >
          {/* Client Info */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 mb-8">
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              src={currentTestimonial.clientImage || currentTestimonial.image || '/placeholder-avatar.jpg'}
              alt={currentTestimonial.clientName || currentTestimonial.name || 'Client'}
              className="w-20 h-20 md:w-28 md:h-28 rounded-full object-cover border-4 border-primary-600 flex-shrink-0"
            />
            <div className="text-center md:text-left">
              <h4 className="text-2xl md:text-2xl font-serif font-bold text-primary-900 mb-2">
                {currentTestimonial.clientName || currentTestimonial.name}
              </h4>
              <p className="text-sm text-primary-600 font-semibold mb-3">
                {currentTestimonial.eventType || currentTestimonial.event}
              </p>
              
              {/* Rating */}
              <div className="flex justify-center md:justify-start gap-1 text-accent-gold text-sm">
                {[...Array(currentTestimonial.rating || 5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
            </div>
          </div>

          {/* Testimonial Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-700 italic text-center md:text-left text-lg md:text-base leading-relaxed mb-6 font-light"
          >
            "{currentTestimonial.testimonialText || currentTestimonial.text}"
          </motion.p>

          {/* Additional Info */}
          {currentTestimonial.date && (
            <p className="text-sm text-gray-500 text-center md:text-left">
              {new Date(currentTestimonial.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="flex items-center justify-center gap-6 mt-8">
        {/* Previous Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={goToPrevious}
          className="p-3 rounded-full bg-primary-600 text-white hover:bg-primary-700 transition-colors shadow-lg"
          aria-label="Previous testimonial"
        >
          <FaChevronLeft size={15} />
        </motion.button>

        {/* Indicator Dots */}
        <div className="flex gap-2">
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all rounded-full ${
                index === currentIndex
                  ? 'bg-primary-600 w-5 h-2'
                  : 'bg-gray-400 w-3 h-3 hover:bg-gray-500'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Next Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={goToNext}
          className="p-3 rounded-full bg-primary-600 text-white hover:bg-primary-700 transition-colors shadow-lg"
          aria-label="Next testimonial"
        >
          <FaChevronRight size={15} />
        </motion.button>
      </div>

      {/* Slide Counter */}
      <p className="text-center mt-6 text-gray-600 text-sm">
        {currentIndex + 1} / {testimonials.length}
      </p>
    </div>
  )
}

export default TestimonialsCarousel
