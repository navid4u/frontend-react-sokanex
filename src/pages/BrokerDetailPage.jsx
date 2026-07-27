import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import FeaturePage from '../components/FeaturePage'
import brokersApi from '../api/brokers.api'
import { mediaUrl } from '../api/helpers'
import { formatDecimal } from '../utils/formatters'
const external = (url, label) => url && <a className="ui-button ui-button-primary" href={url} target="_blank" rel="noreferrer">{label}</a>
export default function BrokerDetailPage() { const { slug } = useParams(); const [item, setItem] = useState(null); const [error, setError] = useState(''); useEffect(() => { brokersApi.getBySlug(slug).then(({ data }) => setItem(data?.data || data)).catch((e) => setError(e?.response?.data?.detail || 'بروکر از سرور دریافت نشد.')) }, [slug]); if (error) return <FeaturePage title="خطا" description={error} />; if (!item) return <FeaturePage title="در حال دریافت…" />; return <FeaturePage title={item.name} description={item.short_description}><div className="card space-y-5 p-5" dir="rtl">{mediaUrl(item.logo) && <img className="h-20 rounded-xl object-contain" src={mediaUrl(item.logo)} alt={item.name} />}<p className="leading-8">{item.description}</p><div className="grid gap-3 sm:grid-cols-3"><span>کشور: {item.country || '—'}</span><span>رگولاتوری: {item.regulation || '—'}</span><span>حداقل واریز: {formatDecimal(item.minimum_deposit, 0)}</span></div><div className="flex flex-wrap gap-2">{external(item.website_url, 'ورود به سایت')}{external(item.registration_url, 'ثبت‌نام')}{external(item.support_url, 'پشتیبانی')}</div></div></FeaturePage> }
