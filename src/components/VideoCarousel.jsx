import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { ROUTES } from '../constants'

const VideoCarousel = ({ videos = [], autoPlayInterval = 6000, showBrandContent = true }) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Default videos if none provided
  const carouselVideos = videos.length > 0 ? videos : [
    {
      id: 1,
    //   src: 'https://videos.pexels.com/video-files/5698558/5698558-uhd_3840_2160_25fps.mp4',
      src: 'video_1.mp4',
      caption: 'Premium Artisanal Cakes',
      subtitle: 'Handcrafted with love and finest ingredients',
      description: 'Experience the perfect blend of taste and elegance with our signature cakes',
      ctas: [
        { text: 'Explore Our Cakes', link: ROUTES.SHOP, style: 'primary' },
        { text: 'Learn More', link: ROUTES.ABOUT, style: 'secondary' }
      ]
    },
    {
      id: 2,
    //   src: 'https://www.pexels.com/download/video/7525330/',
      src: '/video_2.mp4',
      caption: 'Stunning Cake Designs',
      subtitle: 'Custom creations for your special moments',
      description: 'From wedding masterpieces to birthday celebrations, we bring your vision to life',
      ctas: [
        { text: 'View Portfolio', link: ROUTES.EVENTS, style: 'primary' },
        { text: 'See More', link: ROUTES.SHOP, style: 'secondary' }
      ]
    },
    {
      id: 3,
    //   src: 'https://www.pexels.com/download/video/29779714/',
        src: '/video_4.mp4',
      caption: 'Event Excellence',
      subtitle: 'Full service planning and coordination',
      description: 'Let us handle everything while you enjoy your celebration',
      ctas: [
        { text: 'Plan Your Event', link: ROUTES.CONTACT, style: 'primary' },
        { text: 'Explore Catering', link: ROUTES.CATERING, style: 'secondary' }
      ]
    }
  ]

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselVideos.length)
    }, autoPlayInterval)

    return () => clearInterval(timer)
  }, [carouselVideos.length, autoPlayInterval])

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselVideos.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselVideos.length) % carouselVideos.length)
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Video Container */}
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute w-full h-full"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            src={carouselVideos[currentIndex].src}
            onError={() => {
              console.warn(`Video failed to load: ${carouselVideos[currentIndex].src}`)
              // Fallback will be handled by the container's gradient overlay
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark Overlay */}
      <div className="absolute w-full h-full bg-black/30 z-[5]" />

      {/* Navigation Arrows */}
      {carouselVideos.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
            aria-label="Previous video"
          >
            <FaChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
            aria-label="Next video"
          >
            <FaChevronRight size={24} />
          </button>
        </>
      )}

      {/* Carousel Indicators */}
      {carouselVideos.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {carouselVideos.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? 'bg-white w-3 h-3'
                  : 'bg-white/50 w-2 h-2 hover:bg-white/70'
              }`}
              whileHover={{ scale: 1.2 }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Caption Overlay */}
      <motion.div
        key={`caption-${currentIndex}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 h-full flex items-center justify-center"
      >
        <div className="text-center text-white max-w-4xl mx-auto px-4">
          {showBrandContent ? (
            <>
              <motion.h1
                className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 drop-shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Solas Cakes
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl font-light mb-8 drop-shadow-md max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                From artisanal cakes to full-scale event planning, we handle every detail of your celebration
              </motion.p>
              <motion.div
                className="flex gap-4 justify-center flex-wrap"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <Link to={ROUTES.SHOP} className="btn-primary text-lg">
                  Explore Our Cakes
                </Link>
                <Link to={ROUTES.CONTACT} className="btn-secondary text-lg">
                  Book a Consultation
                </Link>
              </motion.div>
            </>
          ) : (
            <>
              <motion.h2
                className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 drop-shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                {carouselVideos[currentIndex].caption}
              </motion.h2>
              <motion.p
                className="text-lg md:text-2xl font-light drop-shadow-md mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                {carouselVideos[currentIndex].subtitle}
              </motion.p>
              {carouselVideos[currentIndex].description && (
                <motion.p
                  className="text-base md:text-lg font-light drop-shadow-md mb-8 max-w-2xl mx-auto"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  {carouselVideos[currentIndex].description}
                </motion.p>
              )}
              {carouselVideos[currentIndex].ctas && carouselVideos[currentIndex].ctas.length > 0 && (
                <motion.div
                  className="flex gap-4 justify-center flex-wrap"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  {carouselVideos[currentIndex].ctas.map((cta, index) => (
                    <Link
                      key={index}
                      to={cta.link}
                      className={cta.style === 'primary' ? 'btn-primary text-lg' : 'btn-secondary text-lg'}
                    >
                      {cta.text}
                    </Link>
                  ))}
                </motion.div>
              )}
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default VideoCarousel
