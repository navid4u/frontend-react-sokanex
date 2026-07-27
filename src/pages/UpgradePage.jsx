import { useEffect, useState } from 'react'
import accountsApi from '../api/accounts.api'
import { useAuth } from '../auth/AuthProvider'
import { collectionOf } from '../hooks/useRemoteList'
import { fieldErrors } from '../api/helpers'
import { getApiError } from '../utils/errorHandler'

const statusLabel = { PENDING: 'در انتظار بررسی', APPROVED: 'تأیید شده', REJECTED: 'رد شده' }
export default function UpgradePage() {
  const { user, refreshUser } = useAuth()
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ request_type: 'UPGRADE', requested_level: Math.min(5, (user?.access_level || 1) + 1), message: '' })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const load = () => accountsApi.upgradeRequests().then(({ data }) => setItems(collectionOf(data)))
  useEffect(() => { load().catch((error) => setErrors({ _form: getApiError(error) })) }, [])
  const submit = async (event) => {
    event.preventDefault(); setSaving(true); setErrors({})
    try { await accountsApi.createUpgradeRequest(form); await load(); await refreshUser() }
    catch (error) { setErrors(fieldErrors(error)) } finally { setSaving(false) }
  }
  const pending = items.some((item) => item.status === 'PENDING')
  return <div className="page upgrade-page">
    <div className="upgrade-hero"><div><span>ارتقای حساب</span><h1>دسترسی حرفه‌ای‌تر، فرصت‌های بیشتر</h1><p>سطح فعلی حساب شما <b>{user?.access_level || 1}</b> است. برای دسترسی به محتوای تخصصی‌تر درخواست خود را ارسال کنید.</p></div><img src="/brand/logo-dark.png" alt="سوکانکس" /></div>
    <div className="upgrade-layout"><form className="premium-form" onSubmit={submit}><h2>درخواست جدید</h2><p>نوع سرویس و سطح موردنظر را انتخاب کنید.</p>
      <div className="upgrade-types"><button type="button" className={form.request_type === 'UPGRADE' ? 'active' : ''} onClick={() => setForm({ ...form, request_type: 'UPGRADE' })}><b>ارتقای سطح</b><small>دسترسی مرحله‌ای به محتوای تخصصی</small></button><button type="button" className={form.request_type === 'PREMIUM' ? 'active gold' : 'gold'} onClick={() => setForm({ ...form, request_type: 'PREMIUM', requested_level: 5 })}><b>سرویس ویژه</b><small>کامل‌ترین سطح دسترسی سوکانکس</small></button></div>
      <label>سطح درخواستی<select value={form.requested_level} disabled={form.request_type === 'PREMIUM'} onChange={(e) => setForm({ ...form, requested_level: Number(e.target.value) })}>{[2, 3, 4, 5].filter((level) => level > (user?.access_level || 1)).map((level) => <option key={level} value={level}>سطح {level}</option>)}</select></label>
      <label>توضیحات<textarea rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="هدف یا توضیح کوتاهی درباره درخواست خود بنویسید…" /></label>
      {errors._form && <p className="form-error">{errors._form}</p>}<button className="green-action" disabled={saving || pending}>{pending ? 'یک درخواست در انتظار بررسی دارید' : saving ? 'در حال ارسال…' : 'ارسال درخواست ارتقا'}</button>
    </form><section className="request-history"><h2>سوابق درخواست‌ها</h2>{items.length ? items.map((item) => <article key={item.id}><div><b>{item.request_type === 'PREMIUM' ? 'سرویس ویژه' : `ارتقا به سطح ${item.requested_level}`}</b><small>{new Date(item.created_at).toLocaleDateString('fa-IR')}</small></div><span className={`request-${item.status.toLowerCase()}`}>{statusLabel[item.status]}</span>{item.admin_note && <p>{item.admin_note}</p>}</article>) : <div className="empty-state">هنوز درخواستی ثبت نکرده‌اید.</div>}</section></div>
  </div>
}
