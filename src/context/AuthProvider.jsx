import React, { useContext, useState, useEffect, useMemo } from 'react'
import { AuthContext } from './AuthContext'
import axios from 'axios'



// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('auth_token'))
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Memoize API instance - only recreate when token changes
  const api = useMemo(() => {
    const instance = axios.create({
      baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
      headers: {
        'Content-Type': 'application/json',
      }
    })

    // Add token to requests
    if (token) {
      instance.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }

    return instance
  }, [token])

  // Verify token on mount
  useEffect(() => {
    const verifyToken = async () => {
      if (token) {
        try {
          const response = await api.get('/auth/verify')
          setUser(response.data.user)
        } catch (err) {
          setToken(null)
          localStorage.removeItem('auth_token')
          api.defaults.headers.common['Authorization'] = ''
          console.log(err)
        }
      }
      setLoading(false)
    }

    verifyToken()
  }, [token, api])

  // Register
  const register = async (data) => {
    try {
      setError(null)
      const response = await api.post('/auth/register', data)
      const { token: newToken, user: userData } = response.data

      setToken(newToken)
      setUser(userData)
      localStorage.setItem('auth_token', newToken)
      // eslint-disable-next-line react-hooks/immutability
      api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`

      return response.data
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Registration failed'
      setError(errorMessage)
      throw err
    }
  }

  // Login
  const login = async (email, password) => {
    try {
      setError(null)
      const response = await api.post('/auth/login', { email, password })
      const { token: newToken, user: userData } = response.data

      setToken(newToken)
      setUser(userData)
      localStorage.setItem('auth_token', newToken)
      // eslint-disable-next-line react-hooks/immutability
      api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`

      return response.data
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed'
      setError(errorMessage)
      throw err
    }
  }

  // Logout
  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('auth_token')
    // eslint-disable-next-line react-hooks/immutability
    api.defaults.headers.common['Authorization'] = ''
  }

  // Update Profile
  const updateProfile = async (data) => {
    try {
      setError(null)
      const response = await api.put('/auth/profile', data)
      setUser(response.data.user)
      return response.data
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Update failed'
      setError(errorMessage)
      throw err
    }
  }

  // Change Password
  const changePassword = async (currentPassword, newPassword, confirmPassword) => {
    try {
      setError(null)
      const response = await api.put('/auth/change-password', {
        currentPassword,
        newPassword,
        confirmPassword
      })
      return response.data
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Password change failed'
      setError(errorMessage)
      throw err
    }
  }

  // Get All Users (Admin)
  const getAllUsers = async () => {
    try {
      setError(null)
      const response = await api.get('/auth/admin/users')
      return response.data
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to fetch users'
      setError(errorMessage)
      throw err
    }
  }

  // Update User Role (Admin)
  const updateUserRole = async (userId, role) => {
    try {
      setError(null)
      const response = await api.put(`/auth/admin/users/${userId}/role`, { role })
      return response.data
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to update role'
      setError(errorMessage)
      throw err
    }
  }

  // Delete User (Admin)
  const deleteUserAccount = async (userId) => {
    try {
      setError(null)
      const response = await api.delete(`/auth/admin/users/${userId}`)
      return response.data
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to delete user'
      setError(errorMessage)
      throw err
    }
  }

  const isAuthenticated = !!user
  const isAdmin = user?.role === 'admin'

  const value = {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    isAdmin,
    register,
    login,
    logout,
    updateProfile,
    changePassword,
    getAllUsers,
    updateUserRole,
    deleteUserAccount,
    api
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthContext
