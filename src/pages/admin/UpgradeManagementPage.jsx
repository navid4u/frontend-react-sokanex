/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import accountsApi from '../../api/accounts.api'
import { collectionOf } from '../../hooks/useRemoteList'

const labels = { PENDING: 'در انتظار', APPROVED: 'تأیید شده', REJECTED: 'رد شده' }
export default function UpgradeManagementPage() {
  const [items, setItems] = useState([]); const [status, setStatus] = useState('PENDING'); const [error, setError] = useState('')
  const load = () => accountsApi.manageUpgradeRequests({ status: status || undefined }).then(({ data }) => setItems(collectionOf(data))).catch(() => setError('دریافت درخواست‌ها انجام نشد.'))
  useEffect(() => { load() }, [status])
  const review = async (item, nextStatus) => {
    const admin_note = window.prompt(nextStatus === 'APPROVED' ? 'یادداشت تأیید (اختیاری)' : 'دلیل رد درخواست') ?? ''
    try { await accountsApi.reviewUpgradeRequest(item.id, { status: nextStatus, admin_note }); load() } catch { setError('ثبت نتیجه بررسی انجام نشد.') }
  }
  return <div className="page"><div className="page-title"><div><p className="eyebrow">مدیریت دسترسی</p><h1>درخواست‌های ارتقای کاربران</h1><p className="muted">بررسی ارتقای سطح و فعال‌سازی سرویس ویژه</p></div><select className="filter" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">همه درخواست‌ها</option><option value="PENDING">در انتظار</option><option value="APPROVED">تأیید شده</option><option value="REJECTED">رد شده</option></select></div>
    {error && <p className="form-error">{error}</p>}<div className="admin-card-grid">{items.map((item) => <article className="review-request-card" key={item.id}><div className="review-user"><span>{item.user?.first_name?.[0] || item.user?.username?.[0]}</span><div><b>{item.user?.first_name} {item.user?.last_name}</b><small>@{item.user?.username} · سطح {item.user?.access_level}</small></div><em className={`request-${item.status.toLowerCase()}`}>{labels[item.status]}</em></div><h3>{item.request_type === 'PREMIUM' ? 'فعال‌سازی سرویس ویژه' : `ارتقا به سطح ${item.requested_level}`}</h3><p>{item.message || 'بدون توضیحات'}</p>{item.status === 'PENDING' && <div className="review-actions"><button onClick={() => review(item, 'REJECTED')}>رد درخواست</button><button className="green-action" onClick={() => review(item, 'APPROVED')}>تأیید و ارتقا</button></div>}</article>)}</div>
  </div>
}
