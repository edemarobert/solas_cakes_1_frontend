/**
 * Custom hook for data fetching with loading and error states
 * Eliminates repeated fetch logic across pages
 */

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '../context/AuthProvider'
import { getApiErrorMessage, logError } from '../utils/errorMessages'

/**
 * useFetchData - Reusable hook for API data fetching
 * @param {string} endpoint - API endpoint path
 * @param {any} fallbackData - Data to use if fetch fails
 * @param {boolean} skip - Skip fetching if true
 * @returns {Object} { data, loading, error, refetch }
 */
export const useFetchData = (
  endpoint,
  fallbackData = null,
  skip = false
) => {
  const { api } = useAuth()
  const [data, setData] = useState(fallbackData)
  const [loading, setLoading] = useState(!skip)
  const [error, setError] = useState(null)

  // Memoized fetch function (stable reference)
  const refetch = useCallback(async () => {
    if (skip) return

    try {
      setLoading(true)
      setError(null)
      const response = await api.get(endpoint)

      // Handle different response structures
      const responseData = response.data.data || response.data.cakes || 
                          response.data.services || response.data.events || 
                          response.data.testimonials || response.data

      setData(responseData || fallbackData)
    } catch (err) {
      const errorMessage = getApiErrorMessage(err)
      setError(errorMessage)
      logError(`useFetchData(${endpoint})`, err)
      setData(fallbackData)
    } finally {
      setLoading(false)
    }
  }, [api, endpoint, skip, fallbackData])

  // Fetch on mount and when dependencies change
  useEffect(() => {
    refetch()
  }, [refetch])

  return {
    data,
    loading,
    error,
    refetch
  }
}

/**
 * useFetchMultiple - Fetch multiple endpoints concurrently
 * @param {Array} endpoints - Array of {url, fallback} objects
 * @param {boolean} skip - Skip fetching if true
 * @returns {Object} { data: [], loading, error, refetch }
 */
export const useFetchMultiple = (endpoints = [], skip = false) => {
  const { api } = useAuth()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(!skip && endpoints.length > 0)
  const [error, setError] = useState(null)

  const refetch = useCallback(async () => {
    if (skip || !endpoints || endpoints.length === 0) return

    try {
      setLoading(true)
      setError(null)

      const promises = endpoints.map(({ url }) => 
        api.get(url).catch(err => ({ error: err }))
      )

      const responses = await Promise.all(promises)

      const results = responses.map((response, index) => {
        if (response.error) {
          logError(`useFetchMultiple(${endpoints[index].url})`, response.error)
          // Return fallback only on error
          return endpoints[index].fallback || null
        }

        return response.data.data || response.data.cakes || 
               response.data.services || response.data.events || 
               response.data.testimonials || response.data || 
               endpoints[index].fallback || null
      })

      setData(results)
    } catch (err) {
      const errorMessage = getApiErrorMessage(err)
      setError(errorMessage)
      logError('useFetchMultiple', err)
      // Return fallback data only on actual error
      setData(endpoints.map(e => e.fallback || null))
    } finally {
      setLoading(false)
    }
  }, [api, endpoints, skip])

  // Use effect that only runs on mount and when refetch callback changes
  useEffect(() => {
    if (!skip) {
      refetch()
    }
  }, [refetch, skip])

  return {
    data,
    loading,
    error,
    refetch
  }
}
