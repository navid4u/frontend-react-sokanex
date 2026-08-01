import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import FeaturePage from '../components/FeaturePage'
import livestreamApi from '../api/livestream.api'
import { mediaUrl } from '../api/helpers'
import { formatDateTime } from '../utils/formatters'

export default function LiveDetailPage() {
  const { slug } = useParams()
  const [item, setItem] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => { livestreamApi.getBySlug(slug).then(({ data }) => setItem(data?.data || data)).catch((requestError) => setError(requestError?.response?.data?.detail || 'رویداد دریافت نشد.')) }, [slug])
  if (error && !item) return <FeaturePage title="خطا" description={error}/>
  if (!item) return <FeaturePage title="در حال دریافت…"/>
  const live = item.is_live_now || item.status === 'LIVE'
  const destination = live ? item.stream_url : item.replay_url
  return <FeaturePage title={item.title} description={`میزبان: ${item.host || 'سوکانکس'}`}><article className="live-premium" dir="rtl"><div className="live-cover">{item.thumbnail && <img src={mediaUrl(item.thumbnail)} alt=""/>}<span className={live ? 'on' : ''}>{live ? '● در حال پخش' : 'رویداد برنامه‌ریزی‌شده'}</span></div><div className="live-copy"><small>LIVE EVENT</small><h2>{item.title}</h2><p>{item.description}</p><div><span>شروع <b>{formatDateTime(item.starts_at)}</b></span>{item.ends_at && <span>پایان <b>{formatDateTime(item.ends_at)}</b></span>}</div>{destination ? <a href={destination} target="_blank" rel="noreferrer">{live ? 'ورود به پخش زنده' : 'مشاهده بازپخش'}</a> : <em>{live ? 'آدرس پخش هنوز ثبت نشده است.' : 'لینک ورود هم‌زمان با شروع رویداد فعال می‌شود.'}</em>}</div></article></FeaturePage>
}
