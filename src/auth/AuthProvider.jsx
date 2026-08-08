/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import api from '../api/client'
import accountsApi from '../api/accounts.api'
import { normalizeIranPhone } from '../utils/phone'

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

const extractAuthPayload = (responseData) => {
  const envelope = responseData?.data || responseData || {}
  const tokens = envelope.tokens || envelope.token || envelope.jwt || envelope
  return {
    ...envelope,
    access: tokens.access || tokens.access_token || envelope.access_token,
    refresh: tokens.refresh || tokens.refresh_token || envelope.refresh_token,
  }
}

const tokenExpiry = (token) => {
  try { return JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).exp * 1000 }
  catch { return 0 }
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
      const payload = data?.data || data
      if (!payload?.user) throw new Error('Dashboard response is incomplete')
      setUser(payload.user)
      setCapabilities({ ...emptyCapabilities, ...(payload.capabilities || {}) })
      setIsAuthenticated(true)
      setDashboard(payload)
      return payload
    } catch (error) { throw error }
  }, [clearSession])

  const refreshSession = useCallback(async () => {
    const refresh = localStorage.getItem('refresh_token')
    if (!refresh) return false
    try {
      const { data } = await api.post('/api/token/refresh/', { refresh }, { skipFeedback: true })
      const payload = data?.data || data
      if (!payload?.access) return false
      localStorage.setItem('access_token', payload.access)
      if (payload.refresh) localStorage.setItem('refresh_token', payload.refresh)
      return true
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) clearSession()
      return false
    }
  }, [clearSession])

  useEffect(() => {
    let active = true
    const restoreSession = async () => {
      if (!localStorage.getItem('access_token')) {
        if (active) setLoading(false)
        return
      }
      try { await loadDashboard() } catch (error) {
        // Network and temporary server errors must not destroy a valid login.
        if (error.response?.status === 401 || error.response?.status === 403) {
          const refreshed = await refreshSession()
          if (refreshed) await loadDashboard().catch(() => {})
        }
      }
      finally { if (active) setLoading(false) }
    }
    restoreSession()
    return () => { active = false }
  }, [loadDashboard, refreshSession])

  useEffect(() => {
    if (!isAuthenticated) return
    const keepAlive = async () => {
      const access = localStorage.getItem('access_token')
      const expiresIn = tokenExpiry(access) - Date.now()
      if (!access || expiresIn < 5 * 60 * 1000) await refreshSession()
    }
    keepAlive()
    const timer = window.setInterval(keepAlive, 4 * 60 * 1000)
    const onVisibility = () => { if (document.visibilityState === 'visible') keepAlive() }
    document.addEventListener('visibilitychange', onVisibility)
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', onVisibility) }
  }, [isAuthenticated, refreshSession])

  const login = async (username, password) => {
    const enteredUsername = username.trim()
    const response = await api.post('/api/token/', { username: enteredUsername, password })
    const payload = extractAuthPayload(response.data)
    if (!payload?.access || !payload?.refresh) {
      throw new Error('Token response is incomplete')
    }
    localStorage.setItem('access_token', payload.access)
    localStorage.setItem('refresh_token', payload.refresh)
    await loadDashboard()
    return payload
  }

  const register = async (formData) => (await api.post('/api/accounts/register/', formData)).data
  const requestOtp = async (phone) => (await accountsApi.requestOtp(normalizeIranPhone(phone))).data
  const verifyOtp = async (phone, code) => {
    const { data } = await accountsApi.verifyOtp(normalizeIranPhone(phone), code)
    const payload = extractAuthPayload(data)
    if (!payload?.access || !payload?.refresh) throw new Error('Token response is incomplete')
    localStorage.setItem('access_token', payload.access)
    localStorage.setItem('refresh_token', payload.refresh)
    await loadDashboard()
    return payload
  }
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

  const value = { user, dashboard, capabilities, loading, isAuthenticated, login, register, requestOtp, verifyOtp, logout, updateProfile, refreshUser: loadDashboard, can: (capability) => capabilities[capability] === true || roleCapabilityFallbacks[user?.role]?.includes(capability) === true }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
