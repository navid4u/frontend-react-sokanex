/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import api from '../api/client'

const AuthContext = createContext(null)
const emptyCapabilities = {
  can_submit_signals: false,
  can_review_signals: false,
  can_manage_content: false,
  can_manage_users: false,
  can_teach_academy: false,
  can_manage_academy: false,
  can_manage_roles: false,
}
const roleCapabilityFallbacks = {
  SUPER_ADMIN: Object.keys(emptyCapabilities),
  ADMIN: ['can_review_signals', 'can_manage_content', 'can_manage_users', 'can_teach_academy', 'can_manage_academy', 'can_manage_roles'],
  EMPLOYEE: ['can_review_signals', 'can_manage_content'],
  TRADER: ['can_submit_signals'],
  USER: [],
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [capabilities, setCapabilities] = useState(emptyCapabilities)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [dashboard, setDashboard] = useState(null)

  const clearSession = useCallback(() => {
    ;['access_token', 'refresh_token', 'mock_role', 'mock_username'].forEach((key) => localStorage.removeItem(key))
    setUser(null)
    setCapabilities(emptyCapabilities)
    setIsAuthenticated(false)
    setDashboard(null)
  }, [])

  const loadDashboard = useCallback(async () => {
    try {
      const { data } = await api.get('/api/dashboard/')
      if (!data?.success || !data?.data?.user) throw new Error('Dashboard response is incomplete')
      setUser(data.data.user)
      setCapabilities({ ...emptyCapabilities, ...(data.data.capabilities || {}) })
      setIsAuthenticated(true)
      setDashboard(data.data)
      return data.data
    } catch (error) {
      clearSession()
      throw error
    }
  }, [clearSession])

  useEffect(() => {
    let active = true
    const restoreSession = async () => {
      if (!localStorage.getItem('access_token')) {
        if (active) setLoading(false)
        return
      }
      try { await loadDashboard() } catch { /* Invalid sessions are cleared centrally. */ }
      finally { if (active) setLoading(false) }
    }
    restoreSession()
    return () => { active = false }
  }, [loadDashboard])

  const login = async (username, password) => {
    const enteredUsername = username.trim()
    const usernameCandidates = [...new Set([
      enteredUsername,
      enteredUsername.toLowerCase(),
      enteredUsername.charAt(0).toUpperCase() + enteredUsername.slice(1).toLowerCase(),
    ])]
    let response
    let lastError
    for (const candidate of usernameCandidates) {
      try {
        response = await api.post('/api/token/', { username: candidate, password })
        break
      } catch (error) {
        lastError = error
        if (error?.response?.status !== 401) break
      }
    }
    if (!response) throw lastError
    const { data } = response
    localStorage.setItem('access_token', data.access)
    localStorage.setItem('refresh_token', data.refresh)
    await loadDashboard()
    return data
  }

  const register = async (formData) => (await api.post('/api/accounts/register/', formData)).data
  const logout = () => {
    const refresh = localStorage.getItem('refresh_token')
    if (refresh) api.post('/api/accounts/logout/', { refresh }).catch(() => {})
    clearSession()
  }
  const updateProfile = async (formData, config = {}) => {
    const { data } = await api.patch('/api/accounts/profile/', formData, config)
    const updatedUser = data?.user || data?.data?.user || data?.data || data
    setUser((current) => ({ ...current, ...updatedUser }))
    return updatedUser
  }

  const value = { user, dashboard, capabilities, loading, isAuthenticated, login, register, logout, updateProfile, refreshUser: loadDashboard, can: (capability) => capabilities[capability] === true || roleCapabilityFallbacks[user?.role]?.includes(capability) === true }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
