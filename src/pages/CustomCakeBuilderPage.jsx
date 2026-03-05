import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FaPalette, FaRuler, FaCamera, FaShoppingCart } from 'react-icons/fa'
import { useCartStore } from '../store/cartStore'
import toast from 'react-hot-toast'

const CustomCakeBuilderPage = () => {
  const { addToCart } = useCartStore()
  const [currentStep, setCurrentStep] = useState(1)
  const [preview, setPreview] = useState({
    shape: 'round',
    baseColor: '#c9a281',
    size: 'Medium (8-12 servings)',
    flavor: 'Vanilla',
    filling: 'Buttercream',
    toppers: [],
    inscriptionText: '',
    inspirationPhotos: [],
  })

  const flavors = ['Vanilla', 'Chocolate', 'Lemon', 'Strawberry', 'Red Velvet', 'Carrot Cake', 'White Chocolate']
  const fillings = ['Buttercream', 'Chocolate Ganache', 'Fruit Filling', 'Cream Cheese', 'Custard', 'Salted Caramel']
  const toppers = ['Fresh Flowers', 'Edible Gold', 'Sprinkles', 'Fresh Berries', 'Chocolate Shards', 'Custom Topper']
  const sizes = [
    { label: 'Small (4-6 servings)', price: 120000 },
    { label: 'Medium (8-12 servings)', price: 180000 },
    { label: 'Large (15-20 servings)', price: 280000 },
    { label: 'Extra Large (25+ servings)', price: 420000 }
  ]

  const basePrice = sizes.find(s => s.label === preview.size)?.price || 180000
  const topperPrice = preview.toppers.length * 15000
  const totalPrice = basePrice + topperPrice

  const handleAddToCart = () => {
    const cake = {
      id: Date.now(),
      name: 'Custom Cake',
      basePrice: totalPrice,
      image: 'https://via.placeholder.com/300x300?text=Custom+Cake',
      size: preview.size,
      category: 'Custom',
      customizations: preview,
      quantity: 1
    }
    addToCart(cake)
    toast.success('Custom cake added to cart!')
  }

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files)
    files.forEach(file => {
      const reader = new FileReader()
      reader.onload = (event) => {
        setPreview(prev => ({
          ...prev,
          inspirationPhotos: [...prev.inspirationPhotos, event.target.result]
        }))
      }
      reader.readAsDataURL(file)
    })
  }

  return (
    <>
      <Helmet>
        <title>Custom Cake Builder - Solas Cakes</title>
      </Helmet>

      <div className="min-h-screen bg-gradient-warm py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-serif font-bold mb-4 text-center">Custom Cake Builder</h1>
          <p className="text-center text-gray-600 mb-12">Design your perfect cake with our interactive builder</p>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Builder Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Step Indicator */}
              <div className="flex gap-2 mb-8">
                {[1, 2, 3, 4].map(step => (
                  <button
                    key={step}
                    onClick={() => setCurrentStep(step)}
                    className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                      currentStep === step
                        ? 'bg-primary-600 text-white'
                        : step < currentStep
                        ? 'bg-green-500 text-white cursor-pointer'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    Step {step}
                  </button>
                ))}
              </div>

              {/* Step 1: Size & Shape */}
              {currentStep === 1 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-lg shadow-lg">
                  <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2">
                    <FaRuler /> Choose Size & Shape
                  </h2>
                  
                  <div className="space-y-6">
                    {/* Size Selection */}
                    <div>
                      <h3 className="font-semibold text-lg mb-4">Cake Size</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        {sizes.map(size => (
                          <button
                            key={size.label}
                            onClick={() => setPreview(prev => ({ ...prev, size: size.label }))}
                            className={`p-4 rounded-lg border-2 transition-all text-left ${
                              preview.size === size.label
                                ? 'bg-primary-100 border-primary-600'
                                : 'bg-gray-50 border-gray-300 hover:border-primary-600'
                            }`}
                          >
                            <p className="font-semibold">{size.label}</p>
                            <p className="text-primary-600 font-bold">₦{size.price.toLocaleString()}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Shape Selection */}
                    <div>
                      <h3 className="font-semibold text-lg mb-4">Cake Shape</h3>
                      <div className="flex gap-4">
                        {['round', 'square', 'rectangular', 'heart'].map(shape => (
                          <button
                            key={shape}
                            onClick={() => setPreview(prev => ({ ...prev, shape }))}
                            className={`px-6 py-3 rounded-lg border-2 capitalize font-semibold transition-all ${
                              preview.shape === shape
                                ? 'bg-primary-600 text-white border-primary-600'
                                : 'bg-white border-gray-300 hover:border-primary-600'
                            }`}
                          >
                            {shape}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button onClick={() => setCurrentStep(2)} className="btn-primary w-full">
                      Next: Flavors
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Flavor & Filling */}
              {currentStep === 2 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-lg shadow-lg">
                  <h2 className="text-2xl font-serif font-bold mb-6">Choose Flavor & Filling</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-lg mb-4">Cake Flavor</h3>
                      <div className="grid md:grid-cols-3 gap-3">
                        {flavors.map(flavor => (
                          <button
                            key={flavor}
                            onClick={() => setPreview(prev => ({ ...prev, flavor }))}
                            className={`p-3 rounded-lg border-2 font-semibold transition-all ${
                              preview.flavor === flavor
                                ? 'bg-primary-600 text-white border-primary-600'
                                : 'bg-gray-50 border-gray-300 hover:border-primary-600'
                            }`}
                          >
                            {flavor}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg mb-4">Filling</h3>
                      <div className="grid md:grid-cols-3 gap-3">
                        {fillings.map(filling => (
                          <button
                            key={filling}
                            onClick={() => setPreview(prev => ({ ...prev, filling }))}
                            className={`p-3 rounded-lg border-2 font-semibold transition-all ${
                              preview.filling === filling
                                ? 'bg-primary-600 text-white border-primary-600'
                                : 'bg-gray-50 border-gray-300 hover:border-primary-600'
                            }`}
                          >
                            {filling}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button onClick={() => setCurrentStep(1)} className="btn-secondary flex-1">
                        Back
                      </button>
                      <button onClick={() => setCurrentStep(3)} className="btn-primary flex-1">
                        Next: Decorations
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Decorations & Toppers */}
              {currentStep === 3 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-lg shadow-lg">
                  <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2">
                    <FaPalette /> Decorations & Toppers
                  </h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-lg mb-4">Toppers (₦15,000 each)</h3>
                      <div className="grid md:grid-cols-3 gap-3 mb-4">
                        {toppers.map(topper => (
                          <button
                            key={topper}
                            onClick={() => {
                              if (preview.toppers.includes(topper)) {
                                setPreview(prev => ({ ...prev, toppers: prev.toppers.filter(t => t !== topper) }))
                              } else {
                                setPreview(prev => ({ ...prev, toppers: [...prev.toppers, topper] }))
                              }
                            }}
                            className={`p-3 rounded-lg border-2 font-semibold transition-all ${
                              preview.toppers.includes(topper)
                                ? 'bg-accent-rose bg-opacity-20 border-accent-rose text-primary-900'
                                : 'bg-gray-50 border-gray-300 hover:border-primary-600'
                            }`}
                          >
                            {topper}
                          </button>
                        ))}
                      </div>
                      <p className="text-sm text-gray-600">Selected: {preview.toppers.join(', ') || 'None'}</p>
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg mb-4">Inscription Text</h3>
                      <textarea
                        value={preview.inscriptionText}
                        onChange={(e) => setPreview(prev => ({ ...prev, inscriptionText: e.target.value }))}
                        placeholder="Add your custom message (e.g., 'Happy Birthday Sarah!')"
                        rows="3"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                      />
                    </div>

                    <div className="flex gap-4">
                      <button onClick={() => setCurrentStep(2)} className="btn-secondary flex-1">
                        Back
                      </button>
                      <button onClick={() => setCurrentStep(4)} className="btn-primary flex-1">
                        Next: Inspiration
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Inspiration Photos */}
              {currentStep === 4 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-lg shadow-lg">
                  <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2">
                    <FaCamera /> Upload Inspiration Photos
                  </h2>
                  
                  <div className="space-y-6">
                    <div>
                      <p className="text-gray-600 mb-4">Upload reference photos to help us understand your vision</p>
                      <div className="border-2 border-dashed border-primary-300 rounded-lg p-8 text-center">
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                          id="photo-upload"
                        />
                        <label htmlFor="photo-upload" className="cursor-pointer">
                          <FaCamera className="text-4xl text-primary-300 mx-auto mb-3" />
                          <p className="font-semibold text-primary-900 mb-1">Click to upload photos</p>
                          <p className="text-sm text-gray-600">PNG, JPG, GIF up to 5MB</p>
                        </label>
                      </div>
                    </div>

                    {preview.inspirationPhotos.length > 0 && (
                      <div>
                        <h3 className="font-semibold mb-3">Uploaded Photos ({preview.inspirationPhotos.length})</h3>
                        <div className="grid grid-cols-3 gap-4">
                          {preview.inspirationPhotos.map((photo, index) => (
                            <div key={index} className="relative group">
                              <img src={photo} alt={`Inspiration ${index}`} className="w-full h-32 object-cover rounded-lg" />
                              <button
                                onClick={() => setPreview(prev => ({ ...prev, inspirationPhotos: prev.inspirationPhotos.filter((_, i) => i !== index) }))}
                                className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-4">
                      <button onClick={() => setCurrentStep(3)} className="btn-secondary flex-1">
                        Back
                      </button>
                      <button onClick={handleAddToCart} className="btn-primary flex-1 flex items-center justify-center gap-2">
                        <FaShoppingCart /> Add to Cart
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Preview & Summary */}
            <div className="sticky top-24 h-fit">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-lg shadow-lg p-6 space-y-6">
                <h3 className="text-2xl font-serif font-bold text-primary-900">Your Cake</h3>

                {/* Preview Image */}
                <div className="bg-gradient-warm rounded-lg p-8 text-center h-48 flex items-center justify-center">
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Preview</p>
                    <div
                      className={`w-32 h-32 mx-auto rounded-lg shadow-md border-4 border-primary-200`}
                      style={{ backgroundColor: preview.baseColor }}
                    />
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Size:</span>
                    <span className="font-semibold">{preview.size}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shape:</span>
                    <span className="font-semibold capitalize">{preview.shape}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Flavor:</span>
                    <span className="font-semibold">{preview.flavor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Filling:</span>
                    <span className="font-semibold">{preview.filling}</span>
                  </div>
                  {preview.toppers.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Toppers:</span>
                      <span className="font-semibold text-right">{preview.toppers.length} selected</span>
                    </div>
                  )}
                  {preview.inscriptionText && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Inscription:</span>
                      <span className="font-semibold text-right">Yes</span>
                    </div>
                  )}
                </div>

                {/* Price */}
                <div className="border-t pt-4">
                  <div className="flex justify-between mb-2">
                    <span>Base Price:</span>
                    <span>₦{basePrice.toLocaleString()}</span>
                  </div>
                  {topperPrice > 0 && (
                    <div className="flex justify-between mb-2">
                      <span>Toppers (+₦15k each):</span>
                      <span>₦{topperPrice.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-lg pt-2 border-t text-primary-600">
                    <span>Total:</span>
                    <span>₦{totalPrice.toLocaleString()}</span>
                  </div>
                </div>

                <button onClick={handleAddToCart} className="btn-primary w-full flex items-center justify-center gap-2">
                  <FaShoppingCart /> Add to Cart
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default CustomCakeBuilderPage
