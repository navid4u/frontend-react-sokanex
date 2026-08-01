const baseUrl = (import.meta.env.VITE_API_BASE_URL || 'https://api.sokanex.com').replace(/\/$/, '')

export const mediaUrl = (value) => {
  if (!value) return null
  if (/^https?:\/\//i.test(value)) {
    try {
      const url = new URL(value)
      if (url.hostname === 'api.sokanex.com') return `${baseUrl}${url.pathname}${url.search}`
      return url.protocol === 'http:' && baseUrl.startsWith('https:') ? value.replace(/^http:/i, 'https:') : value
    } catch { return value }
  }
  return `${baseUrl}/${String(value).replace(/^\//, '')}`
}

export const toFormData = (values) => {
  const data = new FormData()
  const fileFields = new Set(['avatar', 'image', 'cover_image', 'thumbnail', 'logo', 'attachment', 'video', 'video_file', 'icon'])
  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return
    if (fileFields.has(key) && typeof value === 'string') return
    if (typeof value === 'boolean') { data.append(key, String(value)); return }
    if (Array.isArray(value)) { value.forEach((item) => data.append(key, item)); return }
    data.append(key, value)
  })
  return data
}

export const fieldErrors = (error) => {
  const payload = error?.response?.data
  const status = error?.response?.status
  if (!payload || typeof payload !== 'object') {
    if (status === 413) return { _form: 'حجم فایل از محدودیت مجاز سرور بیشتر است.' }
    if (status === 403) return { _form: 'مجوز انجام این عملیات برای حساب شما فعال نیست.' }
    if (status === 404) return { _form: 'مسیر این قابلیت در نسخه فعلی سرور پیدا نشد.' }
    if (status === 502 || status === 503 || status === 504) return { _form: 'سرویس بک‌اند موقتاً در دسترس نیست. وضعیت Gunicorn و پراکسی سرور را بررسی کنید.' }
    return { _form: error?.code === 'ERR_NETWORK' ? 'ارتباط با سرور برقرار نشد.' : 'پاسخ معتبر از سرور دریافت نشد.' }
  }
  const errors = payload.errors && typeof payload.errors === 'object' ? payload.errors : payload
  return Object.fromEntries(Object.entries(errors).map(([key, value]) => [key === 'detail' || key === 'message' ? '_form' : key, Array.isArray(value) ? value.join(' ') : typeof value === 'object' ? Object.values(value).flat().join(' ') : String(value)]))
}
