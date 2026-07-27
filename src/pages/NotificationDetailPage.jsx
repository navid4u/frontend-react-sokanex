import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import FeaturePage from '../components/FeaturePage'
import notificationsApi from '../api/notifications.api'
import { formatDateTime } from '../utils/formatters'

export default function NotificationDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [item, setItem] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    notificationsApi.getById(id).then(async ({ data }) => {
      const value = data?.data || data
      setItem(value)
      if (!value.is_read) await notificationsApi.markRead(id)
    }).catch((requestError) => setError(requestError?.response?.data?.detail || 'اعلان پیدا نشد.'))
  }, [id])

  if (error) return <FeaturePage title="خطا" description={error} />
  if (!item) return <FeaturePage title="در حال دریافت…" />
  return <FeaturePage title={item.title} description={formatDateTime(item.created_at)}>
    <div className="notification-detail-actions"><button type="button" onClick={() => navigate('/notifications')}>× بستن اعلان</button></div>
    <div className="card p-5"><p className="whitespace-pre-wrap leading-8">{item.message}</p><p className="mt-4 muted">نوع اعلان: {item.notification_type}</p></div>
  </FeaturePage>
}
