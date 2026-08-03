const persianDigits = '۰۱۲۳۴۵۶۷۸۹'
const arabicDigits = '٠١٢٣٤٥٦٧٨٩'

export const latinDigits = (value = '') => String(value)
  .replace(/[۰-۹]/g, (digit) => persianDigits.indexOf(digit))
  .replace(/[٠-٩]/g, (digit) => arabicDigits.indexOf(digit))

export const normalizeIranPhone = (value = '') => {
  let phone = latinDigits(value).replace(/[^\d+]/g, '')
  if (phone.startsWith('+98')) phone = `0${phone.slice(3)}`
  else if (phone.startsWith('0098')) phone = `0${phone.slice(4)}`
  else if (phone.startsWith('98') && phone.length === 12) phone = `0${phone.slice(2)}`
  else if (phone.startsWith('9') && phone.length === 10) phone = `0${phone}`
  return phone
}

export const isIranMobile = (value) => /^09\d{9}$/.test(normalizeIranPhone(value))
