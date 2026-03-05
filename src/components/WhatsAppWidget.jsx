import React, { useState } from 'react'
import { FaWhatsapp, FaTimes, FaPaperPlane } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'
import { whatsappMessages, whatsappQuickReplies, sendWhatsAppMessage, generateWhatsAppMessage } from '../utils/whatsapp'
import { BUSINESS_INFO } from '../constants'

const WhatsAppWidget = () => {
  const [isOpen, setIsOpen] = useState(false)

  const handleQuickReply = (replyType, data = {}) => {
    const url = generateWhatsAppMessage(replyType, data)
    window.open(url, '_blank')
  }

  return (
    <>
      {/* Widget Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 w-16 h-16 rounded-full bg-green-500 text-white shadow-lg flex items-center justify-center hover:bg-green-600 transition-colors duration-300"
        title="Chat with us on WhatsApp"
      >
        <FaWhatsapp size={32} />
      </motion.button>

      {/* Chat Widget */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="fixed bottom-24 right-6 z-40 w-80 max-h-96 bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-green-500 text-white p-4 flex justify-between items-center">
              <div>
                <h3 className="font-bold">{BUSINESS_INFO.name}</h3>
                <p className="text-xs text-green-100">Usually responds in 1 hour</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white hover:text-green-100">
                <FaTimes />
              </button>
            </div>

            {/* Chat Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Greeting */}
              <div className="bg-gray-100 p-3 rounded-lg rounded-tl-none max-w-xs">
                <p className="text-sm text-gray-700">{whatsappMessages.greeting}</p>
                <span className="text-xs text-gray-500">10:30 AM</span>
              </div>

              {/* Quick Replies */}
              <div className="space-y-2">
                <p className="text-xs text-gray-500 font-semibold">Quick Replies:</p>
                {whatsappQuickReplies.map((reply, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickReply(reply.value, reply.data)}
                    className="w-full text-left bg-green-50 hover:bg-green-100 p-3 rounded-lg text-sm font-medium text-green-700 transition-colors duration-200 border-l-4 border-green-500"
                  >
                    📝 {reply.text}
                  </button>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="border-t p-4 bg-gray-50">
              <button
                onClick={() => sendWhatsAppMessage(BUSINESS_INFO.phoneRaw)}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200"
              >
                <FaPaperPlane /> Start Chat
              </button>
              <p className="text-xs text-gray-600 text-center mt-2">
                Call us: <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} className="text-green-600 font-semibold hover:underline">{BUSINESS_INFO.phone}</a>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default WhatsAppWidget
