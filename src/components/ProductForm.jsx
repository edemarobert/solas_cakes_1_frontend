import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaSpinner } from 'react-icons/fa'
import toast from 'react-hot-toast'

const ProductForm = ({ product, onSubmit, onCancel }) => {
  const defaultFormData = {
    name: '',
    description: '',
    category: 'Wedding',
    flavors: '',
    basePrice: '',
    sizes: [{ name: 'Standard', servings: 10, priceAdjustment: 0 }],
    featured: false,
    images: [],
    customizable: true,
    preparationTime: '',
    dietary: ''
  }

  // Properly format product data for editing
  const initializeFormData = () => {
    if (!product) return defaultFormData
    
    return {
      ...defaultFormData,
      ...product,
      // Convert flavors array to comma-separated string if needed
      flavors: Array.isArray(product.flavors)
        ? product.flavors.join(', ')
        : (product.flavors || ''),
      // Ensure sizes is an array of properly formatted objects
      sizes: Array.isArray(product.sizes) && product.sizes.length > 0
        ? product.sizes.map(s => ({
            name: s.name || '',
            servings: Number(s.servings) || 0,
            priceAdjustment: Number(s.priceAdjustment) || 0
          }))
        : [{ name: 'Standard', servings: 10, priceAdjustment: 0 }],
      // Convert basePrice to string for input field
      basePrice: product.basePrice ? String(product.basePrice) : '',
      preparationTime: product.preparationTime ? String(product.preparationTime) : ''
    }
  }

  const [formData, setFormData] = useState(initializeFormData())
  const [loading, setLoading] = useState(false)
  const [imageUrls, setImageUrls] = useState(product?.images || [])

  const categories = ['Wedding', 'Birthday', 'Corporate', 'Anniversary', 'Custom']

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleAddImageUrl = () => {
    setImageUrls([...imageUrls, ''])
  }

  const handleImageUrlChange = (index, value) => {
    const updated = [...imageUrls]
    updated[index] = value
    setImageUrls(updated)
  }

  const handleRemoveImageUrl = (index) => {
    setImageUrls(imageUrls.filter((_, i) => i !== index))
  }

  const handleAddSize = () => {
    setFormData({
      ...formData,
      sizes: [
        ...formData.sizes,
        { name: '', servings: 0, priceAdjustment: 0 }
      ]
    })
  }

  const handleSizeChange = (index, field, value) => {
    const updated = [...formData.sizes]
    updated[index] = { ...updated[index], [field]: value }
    setFormData({ ...formData, sizes: updated })
  }

  const handleRemoveSize = (index) => {
    setFormData({
      ...formData,
      sizes: formData.sizes.filter((_, i) => i !== index)
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validation
    if (!formData.name.trim()) {
      toast.error('Product name is required')
      return
    }
    if (!formData.category) {
      toast.error('Category is required')
      return
    }
    if (!formData.basePrice || formData.basePrice <= 0) {
      toast.error('Valid base price is required')
      return
    }
    if (formData.sizes.some(s => !s.name || s.servings <= 0)) {
      toast.error('All sizes must have a name and servings count')
      return
    }

    try {
      setLoading(true)
      const submitData = {
        ...formData,
        basePrice: Number(formData.basePrice),
        images: imageUrls.filter(url => url.trim()), // Filter empty URLs
        flavors: (formData.flavors || '')
          .split(',')
          .map(f => f.trim())
          .filter(f => f),
        sizes: formData.sizes.map(s => ({
          name: s.name,
          servings: Number(s.servings),
          priceAdjustment: Number(s.priceAdjustment)
        })),
        preparationTime: formData.preparationTime ? Number(formData.preparationTime) : 0
      }

      await onSubmit(submitData)
    } catch (error) {
      console.error('Form submission error:', error)
      toast.error('Error submitting form')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Info */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Basic Information</h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Royal Wedding Cake"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Detailed product description..."
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Base Price (UGX) *
            </label>
            <input
              type="number"
              name="basePrice"
              value={formData.basePrice}
              onChange={handleChange}
              placeholder="e.g., 450000"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Preparation Time (days)
            </label>
            <input
              type="number"
              name="preparationTime"
              value={formData.preparationTime}
              onChange={handleChange}
              placeholder="e.g., 3"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Flavors (comma-separated)
          </label>
          <input
            type="text"
            name="flavors"
            value={formData.flavors}
            onChange={handleChange}
            placeholder="e.g., Vanilla, Chocolate, Red Velvet"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Dietary Information
          </label>
          <input
            type="text"
            name="dietary"
            value={formData.dietary}
            onChange={handleChange}
            placeholder="e.g., Gluten-free, Vegan, Dairy-free"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
              className="w-4 h-4 rounded"
            />
            <span className="font-semibold text-gray-900">Featured Product</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="customizable"
              checked={formData.customizable}
              onChange={handleChange}
              className="w-4 h-4 rounded"
            />
            <span className="font-semibold text-gray-900">Customizable</span>
          </label>
        </div>
      </div>

      {/* Sizes */}
      <div className="space-y-4">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Sizes</h3>
          <button
            type="button"
            onClick={handleAddSize}
            className="text-primary-600 hover:text-primary-700 font-semibold"
          >
            + Add Size
          </button>
        </div>

        <div className="space-y-4">
          {formData.sizes.map((size, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="border border-gray-300 rounded-lg p-4 relative"
            >
              {formData.sizes.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveSize(index)}
                  className="absolute top-3 right-3 text-red-600 hover:text-red-700 font-bold"
                >
                  ✕
                </button>
              )}

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1">
                    Size Name *
                  </label>
                  <input
                    type="text"
                    value={size.name}
                    onChange={(e) => handleSizeChange(index, 'name', e.target.value)}
                    placeholder="e.g., Small, Medium, Large"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1">
                    Servings *
                  </label>
                  <input
                    type="number"
                    value={size.servings}
                    onChange={(e) => handleSizeChange(index, 'servings', e.target.value)}
                    placeholder="e.g., 10"
                    min="1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-1">
                    Price Adjustment (UGX)
                  </label>
                  <input
                    type="number"
                    value={size.priceAdjustment}
                    onChange={(e) => handleSizeChange(index, 'priceAdjustment', e.target.value)}
                    placeholder="e.g., 50000"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Images */}
      <div className="space-y-4">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Images</h3>
          <button
            type="button"
            onClick={handleAddImageUrl}
            className="text-primary-600 hover:text-primary-700 font-semibold"
          >
            + Add Image URL
          </button>
        </div>

        <div className="space-y-4">
          {imageUrls.map((url, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
              <input
                type="url"
                value={url}
                onChange={(e) => handleImageUrlChange(index, e.target.value)}
                placeholder="https://example.com/image.jpg"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              {imageUrls.length > 0 && (
                <button
                  type="button"
                  onClick={() => handleRemoveImageUrl(index)}
                  className="px-4 py-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-lg font-semibold transition-colors"
                >
                  Remove
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex gap-4 pt-6">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading && <FaSpinner className="animate-spin" />}
          {product ? 'Update Product' : 'Add Product'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="flex-1 btn-secondary disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default ProductForm
