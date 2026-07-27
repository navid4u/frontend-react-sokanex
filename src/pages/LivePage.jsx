import { Link } from 'react-router-dom'
import FeaturePage from '../components/FeaturePage'
import livestreamApi from '../api/livestream.api'
import { mediaUrl } from '../api/helpers'
import { formatDateTime } from '../utils/formatters'
import useRemoteList from '../hooks/useRemoteList'
const status = { SCHEDULED: 'زمان‌بندی‌شده', LIVE: 'در حال پخش', ENDED: 'پایان‌یافته', CANCELLED: 'لغوشده' }
export default function LivePage() { const { items, loading, error } = useRemoteList(() => livestreamApi.list(), []); return <FeaturePage title="رویدادهای زنده" description="پخش‌های زنده آموزشی و تحلیلی سوکانکس."><div className="signal-list">{loading ? 'در حال دریافت…' : error || (items.length ? items.map((item) => <Link key={item.id} className="signal" to={`/live/${item.slug}`}>{mediaUrl(item.thumbnail) ? <img className="h-12 w-16 rounded-xl object-cover" src={mediaUrl(item.thumbnail)} alt="" /> : <span className="coin">◉</span>}<span className="signal-main"><strong>{item.title}</strong><small>{item.description || `میزبان: ${item.host || 'سوکانکس'}`} · {formatDateTime(item.starts_at)}</small></span><span className={item.is_live_now || item.status === 'LIVE' ? 'status success' : 'status neutral'}>{item.is_live_now || item.status === 'LIVE' ? 'در حال پخش' : status[item.status] || item.status}</span></Link>) : <p className="empty">رویدادی وجود ندارد.</p>)}</div></FeaturePage> }
