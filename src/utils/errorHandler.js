export function getApiError(error) {
  if (error?.code === 'ERR_NETWORK' || !error?.response) return 'ارتباط با سرور برقرار نشد. اتصال شبکه یا وضعیت سرور را بررسی کنید.'
  const data = error.response?.data
  const url = error.config?.url || ''
  if (error.response?.status === 404 && (url.includes('/api/academy/') || url.includes('/upgrade-requests/'))) {
    return 'این بخش در حال حاضر در دسترس نیست. لطفاً کمی بعد دوباره تلاش کنید.'
  }
  if (typeof data === 'string') return error.response?.status === 404 ? 'مسیر درخواستی روی سرور پیدا نشد.' : 'پاسخ نامعتبر از سرور دریافت شد.'
  if (!data) return 'پاسخی از سرور دریافت نشد.'
  if (typeof data.detail === 'string') return data.detail
  if (typeof data.message === 'string' && !data.errors) return data.message
  if (typeof data.errors === 'string') return data.errors
  if (data.errors?.detail) return String(Array.isArray(data.errors.detail) ? data.errors.detail[0] : data.errors.detail)
  const source = data.errors || data
  const firstField = Object.keys(source)[0]
  if (firstField) {
    const value = source[firstField]
    return Array.isArray(value) ? String(value[0]) : typeof value === 'object' ? Object.values(value).flat().join(' ') : String(value)
  }
  return 'درخواست با خطا مواجه شد.'
}

export function getFieldError(error, fieldName) {
  const errors = error?.response?.data?.errors || error?.response?.data
  if (!errors?.[fieldName]) return null
  return Array.isArray(errors[fieldName]) ? errors[fieldName][0] : String(errors[fieldName])
}

export const HTTP_STATUS = { OK: 200, CREATED: 201, NO_CONTENT: 204, BAD_REQUEST: 400, UNAUTHORIZED: 401, FORBIDDEN: 403, NOT_FOUND: 404, TOO_MANY_REQUESTS: 429, SERVER_ERROR: 500, SERVICE_UNAVAILABLE: 503 }
