const validDate = (value) => {
  if (!value) return null
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

export function formatDateTime(isoString) {
  const date = validDate(isoString)
  if (!date) return ''
  return new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(date)
}

export function formatDate(isoString) {
  const date = validDate(isoString)
  if (!date) return ''
  return new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }).format(date)
}

export function formatDecimal(value, decimals = 2) {
  if (value === null || value === undefined) return '0'
  const number = typeof value === 'string' ? Number.parseFloat(value) : value
  if (Number.isNaN(number)) return '0'
  return number.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}

export function formatWalletDisplay(balance) {
  const number = typeof balance === 'string' ? Number.parseFloat(balance) : balance
  if (Number.isNaN(number)) return '0.00'
  return number.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function timeAgo(isoString) {
  const date = validDate(isoString)
  if (!date) return ''
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)
  if (seconds < 60) return 'لحظاتی پیش'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes} دقیقه پیش`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} ساعت پیش`
  const days = Math.floor(hours / 24)
  return days < 30 ? `${days} روز پیش` : formatDate(isoString)
}

export function durationToHMS(totalSeconds) {
  if (!totalSeconds) return ''
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return hours > 0 ? `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}` : `${minutes}:${String(seconds).padStart(2, '0')}`
}
