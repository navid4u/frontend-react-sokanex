export const marketLabels = {
  crypto: 'ارز دیجیتال',
  forex: 'فارکس',
  gold: 'طلا',
  stock: 'سهام',
  index: 'شاخص',
}

export const signalStatus = {
  draft: { label: 'پیش‌نویس', className: 'status neutral' },
  pending: { label: 'در انتظار بررسی', className: 'status warning' },
  approved: { label: 'تأییدشده', className: 'status success' },
  rejected: { label: 'ردشده', className: 'status danger' },
  active: { label: 'فعال', className: 'status info' },
  successful: { label: 'موفق', className: 'status success' },
  failed: { label: 'ناموفق', className: 'status danger' },
  cancelled: { label: 'لغوشده', className: 'status neutral' },
}

export const signalStatusInfo = (value) => signalStatus[value] || { label: value || 'نامشخص', className: 'status neutral' }

export const validateSignalPrices = ({ direction, entry_price, stop_loss, take_profit }) => {
  const entry = Number(entry_price)
  const stop = Number(stop_loss)
  const target = Number(take_profit)
  if (![entry, stop, target].every(Number.isFinite)) return { _form: 'مقادیر قیمت را به‌درستی وارد کنید.' }
  if (direction === 'buy' && !(stop < entry && entry < target)) {
    return { _form: 'برای خرید باید حد ضرر کمتر از ورود و حد سود بیشتر از ورود باشد.' }
  }
  if (direction === 'sell' && !(target < entry && entry < stop)) {
    return { _form: 'برای فروش باید حد سود کمتر از ورود و حد ضرر بیشتر از ورود باشد.' }
  }
  return {}
}
