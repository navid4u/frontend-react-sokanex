/* eslint-disable react-refresh/only-export-components, react-hooks/exhaustive-deps */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

const FeedbackContext = createContext(null)
export const emitFeedback = (detail) => window.dispatchEvent(new CustomEvent('sokanex:feedback', { detail }))

export function FeedbackProvider({ children }) {
  const [messages, setMessages] = useState([])
  const [requests, setRequests] = useState(0)
  const timers = useRef(new Map())
  const dismiss = useCallback((id) => {
    setMessages((items) => items.filter((item) => item.id !== id))
    window.clearTimeout(timers.current.get(id)); timers.current.delete(id)
  }, [])
  const notify = useCallback((message, type = 'success', title) => {
    if (type === 'success') {
      try {
        if (JSON.parse(localStorage.getItem('sokanex-preferences') || '{}').quietSuccess) return
      } catch { /* Invalid local preferences fall back to normal feedback. */ }
    }
    const id = Date.now() + Math.random()
    setMessages((items) => [...items.slice(-2), { id, message, type, title: title || (type === 'error' ? 'عملیات ناموفق' : 'عملیات موفق') }])
    timers.current.set(id, window.setTimeout(() => dismiss(id), type === 'error' ? 6500 : 4200))
  }, [dismiss])
  useEffect(() => {
    const feedback = (event) => notify(event.detail?.message, event.detail?.type, event.detail?.title)
    const request = (event) => setRequests((value) => Math.max(0, value + (event.detail === 'start' ? 1 : -1)))
    window.addEventListener('sokanex:feedback', feedback); window.addEventListener('sokanex:request', request)
    return () => { window.removeEventListener('sokanex:feedback', feedback); window.removeEventListener('sokanex:request', request); timers.current.forEach((timer) => window.clearTimeout(timer)) }
  }, [notify])
  return <FeedbackContext.Provider value={{ notify }}>
    {requests > 0 && <div className="global-progress" aria-label="در حال ارتباط با سرور"><i /></div>}
    {children}
    <section className="toast-stack" aria-live="polite">{messages.map((item) => <article className={`luxury-toast ${item.type}`} key={item.id}><span>{item.type === 'error' ? '!' : '✓'}</span><div><b>{item.title}</b><p>{item.message}</p></div><button onClick={() => dismiss(item.id)} aria-label="بستن پیام">×</button><i /></article>)}</section>
  </FeedbackContext.Provider>
}

export const useFeedback = () => useContext(FeedbackContext)
