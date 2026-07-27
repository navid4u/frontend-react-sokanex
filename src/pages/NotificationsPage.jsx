import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FeaturePage from '../components/FeaturePage'
import Pagination from '../components/Pagination'
import notificationsApi from '../api/notifications.api'
import { collectionOf } from '../hooks/useRemoteList'
import { formatDateTime } from '../utils/formatters'

export default function NotificationsPage() {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [page, setPage] = useState(1)
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const load = () => {
    setLoading(true)
    notificationsApi.list({ page, page_size: 20 }).then(({ data }) => {
      setItems(collectionOf(data))
      setCount(data?.count || data?.data?.count || collectionOf(data).length)
      setError('')
    }).catch((requestError) => setError(requestError?.response?.data?.detail || 'دریافت اعلان‌ها انجام نشد.')).finally(() => setLoading(false))
  }
  // Initial and paginated server synchronization.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(load, [page])
  const open = async (item) => {
    try {
      if (!item.is_read) {
        await notificationsApi.markRead(item.id)
        setItems((list) => list.map((value) => value.id === item.id ? { ...value, is_read: true } : value))
      }
      navigate(item.target_url || `/notifications/${item.id}`)
    } catch (requestError) { setError(requestError?.response?.data?.detail || 'به‌روزرسانی اعلان انجام نشد.') }
  }
  const markAll = async () => {
    try { await notificationsApi.markAllRead(); load() }
    catch (requestError) { setError(requestError?.response?.data?.detail || 'به‌روزرسانی اعلان‌ها انجام نشد.') }
  }

  return <FeaturePage title="اعلان‌ها" description="به‌روزرسانی‌ها و پیام‌های حساب شما.">
    <div className="notification-page-toolbar"><button className="notification-close" onClick={() => navigate('/dashboard')}>× بستن</button><button className="btn btn-secondary" onClick={markAll}>خواندن همه</button></div>
    {loading ? <div className="loading-state" /> : error ? <p className="text-rose-600">{error}</p> : <div className="signal-list">{items.map((item) => <button onClick={() => open(item)} className="signal w-full text-right" key={item.id}><span className="coin">♧</span><span className="signal-main"><strong>{item.title}</strong><small>{item.message} · {formatDateTime(item.created_at)}</small></span><span className={item.is_read ? 'status neutral' : 'status warning'}>{item.is_read ? 'خوانده‌شده' : 'جدید'} · {item.notification_type}</span></button>)}</div>}
    <Pagination page={page} count={count} onChange={setPage} />
  </FeaturePage>
}
