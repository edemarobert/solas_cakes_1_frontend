import React from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FaHeart, FaFire, FaStar } from 'react-icons/fa'

const AboutPage = () => {
  const team = [
    {
      name: 'Margaret Muwanya',
      role: 'Founder & Head Pastry Chef',
      image: 'https://via.placeholder.com/300x300?text=Margaret',
      bio: 'With 15 years of experience in artisanal baking, Margaret brings passion and precision.'
    },
    {
      name: 'James Nakayima',
      role: 'Head Chef & Event Planner',
      image: 'https://via.placeholder.com/300x300?text=James',
      bio: 'James orchestrates every detail to create magical celebrations.'
    },
    {
      name: 'Amara Ssemakula',
      role: 'Design & Decoration Lead',
      image: 'https://via.placeholder.com/300x300?text=Amara',
      bio: 'Transforming visions into stunning visual realities with creative flair.'
    },
    {
      name: 'David Kibedi',
      role: 'Operations Manager',
      image: 'https://via.placeholder.com/300x300?text=David',
      bio: 'Ensuring seamless execution and excellence in every service.'
    }
  ]

  const values = [
    {
      icon: <FaHeart />,
      title: 'Passion',
      description: 'We pour our hearts into every cake, every event, every celebration'
    },
    {
      icon: <FaFire />,
      title: 'Excellence',
      description: 'Unwavering commitment to quality and attention to detail'
    },
    {
      icon: <FaStar />,
      title: 'Creativity',
      description: 'Innovative designs that bring your wildest dreams to life'
    }
  ]

  return (
    <>
      <Helmet>
        <title>About Solas Cakes - Our Story & Team</title>
        <meta name="description" content="Learn about Solas Cakes, our story, team, and commitment to excellence." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-warm py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="section-title text-center">About Solas Cakes</h1>
          <p className="section-subtitle text-center">
            Where passion meets craftsmanship
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-4xl font-serif font-bold mb-6 text-primary-900">Our Journey</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Solas Cakes was founded in 2013 with a simple dream: to craft exceptional cakes and coordinate unforgettable celebrations. What began as a small bakery operation has grown into a full-service event planning company, serving Kampala and beyond.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Every cake tells a story. Every event is a celebration of life's precious moments. We believe in combining time-honored baking techniques with innovative designs to create experiences that linger in the hearts of our clients.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, we're proud to have catered to over 500 events and created thousands of memories for families across Uganda and East Africa.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <img
                src="https://via.placeholder.com/500x400?text=Our+Story"
                alt="Solas Cakes Story"
                className="rounded-lg shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 rounded-lg bg-gradient-warm"
              >
                <div className="text-5xl text-accent-gold mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3 text-primary-900">{value.title}</h3>
                <p className="text-gray-700">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="text-center card-hover"
              >
                <div className="mb-4 overflow-hidden rounded-lg h-64">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-serif font-bold mb-1 text-primary-900">{member.name}</h3>
                <p className="text-primary-600 font-semibold text-sm mb-3">{member.role}</p>
                <p className="text-gray-700 text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-8">Our Culinary Philosophy</h2>
          <div className="bg-gradient-warm p-10 rounded-lg">
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              We believe that great food is an expression of love and attention. Every ingredient is carefully selected, every technique thoughtfully executed. We honor traditional recipes while embracing modern innovation to deliver cakes and catering that exceed expectations.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Locally sourced when possible, prepared with respect for taste and quality, presented with pride—this is the Solas Cakes difference.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">Our Milestones</h2>
          <div className="space-y-8">
            {[
              { year: '2013', milestone: 'Solas Cakes Founded with passion for artisanal baking' },
              { year: '2015', milestone: 'Expanded to include full catering services' },
              { year: '2018', milestone: 'Opened state-of-the-art kitchen facility' },
              { year: '2020', milestone: 'Expanded operations to serve East African region' },
              { year: '2024', milestone: 'Celebrated 500+ events and 10,000+ happy guests' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 items-start"
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary-600 text-white font-bold">
                    {item.year}
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-lg text-gray-700">{item.milestone}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default AboutPage
