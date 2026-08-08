import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import FeaturePage from '../components/FeaturePage'
import livestreamApi from '../api/livestream.api'
import { mediaUrl } from '../api/helpers'
import productApi from '../api/product.api'
import { emitFeedback } from '../components/FeedbackProvider'
import { formatDateTime } from '../utils/formatters'

export default function LiveDetailPage() {
  const { slug } = useParams()
  const [item, setItem] = useState(null)
  const [error, setError] = useState('')
  const [presence, setPresence] = useState(null)
  useEffect(() => { livestreamApi.getBySlug(slug).then(({ data }) => setItem(data?.data || data)).catch((requestError) => setError(requestError?.response?.data?.detail || 'رویداد دریافت نشد.')) }, [slug])
  const normalizedStatus = String(item?.status || '').toLowerCase()
  const live = Boolean(item?.is_live_now || normalizedStatus === 'live')
  useEffect(() => { if (slug && live) productApi.livePresence(slug).then(({data}) => setPresence(data?.data || data)).catch(() => {}) }, [slug, live])
  if (error && !item) return <FeaturePage title="خطا" description={error}/>
  if (!item) return <FeaturePage title="در حال دریافت…"/>
  const destination = live ? item.stream_url : item.replay_url
  const statusLabel = live ? '● در حال پخش' : normalizedStatus === 'ended' ? 'پایان‌یافته' : normalizedStatus === 'disabled' ? 'غیرفعال' : 'برنامه‌ریزی‌شده'
  const speak = async () => { try { await productApi.requestToSpeak(slug); emitFeedback({type:'success',title:'درخواست ارسال شد',message:'درخواست صحبت شما برای میزبان ارسال شد.'}) } catch { emitFeedback({type:'error',title:'ارسال انجام نشد',message:'قابلیت درخواست صحبت هنوز در سرور فعال نیست.'}) } }
  return <FeaturePage title={item.title} description={`میزبان: ${item.host || 'سوکانکس'}`}><article className="live-premium" dir="rtl"><div className="live-cover">{item.thumbnail && <img src={mediaUrl(item.thumbnail)} alt=""/>}<span className={live ? 'on' : ''}>{statusLabel}</span>{Number.isFinite(Number(presence?.viewer_count)) && <b className="live-viewers">{Number(presence.viewer_count).toLocaleString('fa-IR')} نفر حاضر</b>}</div><div className="live-copy"><small>LIVE EVENT</small><h2>{item.title}</h2><p>{item.description}</p><div><span>شروع <b>{formatDateTime(item.starts_at)}</b></span>{item.ends_at && <span>پایان <b>{formatDateTime(item.ends_at)}</b></span>}</div>{destination ? <a href={destination} target="_blank" rel="noreferrer">{live ? 'ورود به پخش زنده' : 'مشاهده بازپخش'}</a> : <em>{normalizedStatus === 'disabled' ? 'این لایو در حال حاضر غیرفعال است.' : live ? 'آدرس پخش هنوز ثبت نشده است.' : 'لینک ورود هم‌زمان با شروع رویداد فعال می‌شود.'}</em>}{live && <button className="speak-request" onClick={speak}>درخواست صحبت</button>}</div></article>{live && <section className="live-chat-placeholder"><h2>گفت‌وگوی زنده</h2><p>پیام‌های لایو پس از اتصال کانال امن سرور، اینجا نمایش داده می‌شوند.</p></section>}</FeaturePage>
}
