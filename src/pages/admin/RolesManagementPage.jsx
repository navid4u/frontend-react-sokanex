import { useEffect, useState } from 'react'
import accountsApi from '../../api/accounts.api'
import { collectionOf } from '../../hooks/useRemoteList'
import { getApiError } from '../../utils/errorHandler'

const permissions = {
  CONTENT_MANAGE: ['مدیریت محتوا', 'ایجاد و ویرایش مقاله، ویدئو و محتوای عمومی'],
  CONTENT_VIEW_ALL: ['مشاهده تمام سطوح', 'دسترسی به محتوای محدودشده در همه سطوح'],
  SIGNAL_SUBMIT: ['ارسال سیگنال', 'ثبت و ارسال تحلیل معاملاتی'],
  SIGNAL_REVIEW: ['بررسی سیگنال', 'تأیید یا رد سیگنال‌های در انتظار'],
  ACADEMY_TEACH: ['تدریس در آکادمی', 'ایجاد دوره و جلسات آموزشی'],
  ACADEMY_MANAGE: ['مدیریت آکادمی', 'کنترل تمام دوره‌ها و مدرس‌ها'],
  USER_MANAGE: ['مدیریت کاربران', 'تغییر سطح، نقش و وضعیت حساب‌ها'],
  ROLE_MANAGE: ['مدیریت نقش‌ها', 'تعریف نقش سفارشی و مجوزهای آن'],
}
const blank = { name: '', description: '', permissions: [], is_active: true }
const ShieldIcon = () => <svg viewBox="0 0 24 24"><path d="M12 3 20 6v5c0 5-3.2 8.3-8 10-4.8-1.7-8-5-8-10V6l8-3Z"/><path d="m9 12 2 2 4-5"/></svg>

export default function RolesManagementPage() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(blank)
  const [editing, setEditing] = useState(null)
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [serverUnavailable, setServerUnavailable] = useState(false)
  const [loading, setLoading] = useState(true)
  const load = () => accountsApi.roles().then(({ data }) => { setItems(collectionOf(data)); setServerUnavailable(false); setError('') }).catch((requestError) => {
    if (requestError?.response?.status === 404) setServerUnavailable(true)
    else setError(getApiError(requestError))
  }).finally(() => setLoading(false))
  useEffect(() => { load() }, [])
  const save = async (event) => {
    event.preventDefault(); setError('')
    try {
      editing ? await accountsApi.updateRole(editing, form) : await accountsApi.createRole(form)
      setShow(false); setEditing(null); setForm(blank); await load()
    } catch (requestError) { setError(getApiError(requestError)) }
  }
  const edit = (item) => { setEditing(item.slug); setForm({ name: item.name, description: item.description || '', permissions: item.permissions || [], is_active: item.is_active }); setShow(true) }
  const remove = async (item) => {
    if (!window.confirm(`نقش «${item.name}» حذف شود؟`)) return
    try { await accountsApi.deleteRole(item.slug); await load() } catch (requestError) { setError(getApiError(requestError)) }
  }
  const togglePermission = (key) => setForm({ ...form, permissions: form.permissions.includes(key) ? form.permissions.filter((item) => item !== key) : [...form.permissions, key] })
  return <div className="page roles-command" dir="rtl">
    <div className="page-title"><div><p className="eyebrow">ACCESS ORCHESTRATION</p><h1>مدیریت نقش‌ها و دسترسی‌ها</h1><p className="muted">نقش‌های سازمانی را با ترکیب دقیق مجوزها تعریف و به کاربران اختصاص دهید.</p></div><button className="green-action" disabled={serverUnavailable} onClick={() => { setForm(blank); setEditing(null); setShow(true) }}>+ نقش جدید</button></div>
    {serverUnavailable && <div className="role-server-note"><ShieldIcon/><div><b>مدیریت نقش‌ها موقتاً در دسترس نیست</b><p>لطفاً کمی بعد دوباره تلاش کنید.</p></div></div>}
    {error && <p className="form-error">{error}</p>}
    {show && <form className="premium-form role-form" onSubmit={save}><header><div><small>ROLE ARCHITECT</small><h2>{editing ? 'ویرایش نقش' : 'تعریف نقش جدید'}</h2></div><button type="button" onClick={() => setShow(false)}>×</button></header>
      <div className="role-form-grid"><label>نام نقش<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label><label>توضیحات<textarea rows="3" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label></div>
      <fieldset><legend>ماتریس مجوزها</legend><div className="permission-grid">{Object.entries(permissions).map(([key, [title, description]]) => <label key={key} className={form.permissions.includes(key) ? 'checked' : ''}><input type="checkbox" checked={form.permissions.includes(key)} onChange={() => togglePermission(key)} /><i>{form.permissions.includes(key) ? '✓' : '+'}</i><span><b>{title}</b><small>{description}</small></span></label>)}</div></fieldset>
      <label className="switch-row"><input type="checkbox" checked={form.is_active} onChange={(event) => setForm({ ...form, is_active: event.target.checked })} /> نقش فعال باشد</label>
      <div className="review-actions"><button type="button" onClick={() => setShow(false)}>انصراف</button><button className="green-action">ذخیره نقش</button></div>
    </form>}
    {loading ? <div className="loading-state empty-state">در حال دریافت نقش‌ها…</div> : <div className="role-grid">{items.map((item) => <article className="role-card" key={item.id}><div><span className="role-icon"><ShieldIcon/></span><em className={item.is_active ? 'role-active' : 'role-inactive'}>{item.is_active ? '● فعال' : '● غیرفعال'}</em></div><h2>{item.name}</h2><p>{item.description || 'بدون توضیحات'}</p><small>{item.users_count || 0} کاربر · {item.permissions?.length || 0} مجوز</small><div className="role-tags">{item.permissions?.map((permission) => <span key={permission}>{permissions[permission]?.[0] || permission}</span>)}</div><footer><button onClick={() => edit(item)}>✎ ویرایش</button><button className="danger-action" onClick={() => remove(item)}>× حذف</button></footer></article>)}</div>}
  </div>
}
