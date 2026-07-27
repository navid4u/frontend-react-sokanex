import { useRef, useState } from 'react'

export default function useToast() {
  const [toast, setToast] = useState('')
  const timeoutRef = useRef(null)
  const dismiss = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    setToast('')
  }
  const notify = (message) => {
    dismiss()
    setToast(message)
    timeoutRef.current = window.setTimeout(dismiss, 3200)
  }
  const ToastComponent = toast ? <div className="toast" role="status"><span>✓</span>{toast}<button onClick={dismiss} aria-label="بستن اعلان">×</button></div> : null
  return { notify, ToastComponent }
}
