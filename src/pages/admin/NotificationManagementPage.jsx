import { useCallback, useEffect, useState } from 'react'
import notificationsApi from '../../api/notifications.api'
import { fieldErrors } from '../../api/helpers'
import { collectionOf } from '../../hooks/useRemoteList'
import { formatDateTime } from '../../utils/formatters'
import { emitFeedback } from '../../components/FeedbackProvider'

const emptyForm = { title: '', message: '', notification_type: 'GENERAL', target_role: 'ALL' }
const typeLabels = { GENERAL: 'عمومی', SYSTEM: 'سیستمی', SIGNAL: 'سیگنال', INFO: 'اطلاع‌رسانی', VIDEO: 'ویدیو' }

export default function NotificationManagementPage() {
  const [form, setForm] = useState(emptyForm)
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await notificationsApi.list({ page_size: 100 })
      setItems(collectionOf(data))
      setError('')
    } catch (requestError) {
      setError(fieldErrors(requestError)._form || 'دریافت اعلان‌ها انجام نشد.')
    } finally { setLoading(false) }
  }, [])

  useEffect(() => {
    // Initial server synchronization for the management workspace.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load()
  }, [load])

  const change = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const reset = () => { setForm(emptyForm); setEditing(null); setError('') }
  const startEdit = (item) => {
    setEditing(item.id)
    setForm({
      title: item.title || '',
      message: item.message || '',
      notification_type: item.notification_type || 'GENERAL',
      target_role: item.target_role || 'ALL',
    })
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const submit = async (event) => {
    event.preventDefault()
    setSaving(true); setError('')
    const payload = { ...form, recipient: null, target_role: form.target_role === 'ALL' ? '' : form.target_role }
    try {
      if (editing) {
        await notificationsApi.update(editing, payload)
        emitFeedback({ type: 'success', title: 'اعلان ویرایش شد', message: 'تغییرات اعلان با موفقیت ذخیره شد.' })
      }
      else await notificationsApi.create(payload)
      reset()
      await load()
    } catch (requestError) {
      const unavailable = editing && (!requestError?.response || [404, 405].includes(requestError.response.status))
      setError(unavailable ? 'ویرایش اعلان در حال حاضر در دسترس نیست.' : fieldErrors(requestError)._form || `${editing ? 'ویرایش' : 'ثبت'} اعلان انجام نشد.`)
    } finally { setSaving(false) }
  }
  const remove = async (item) => {
    if (!window.confirm(`اعلان «${item.title}» حذف شود؟`)) return
    try {
      await notificationsApi.remove(item.id)
      emitFeedback({ type: 'success', title: 'اعلان حذف شد', message: 'اعلان انتخاب‌شده از فهرست حذف شد.' })
      if (editing === item.id) reset()
      await load()
    } catch (requestError) {
      const unavailable = !requestError?.response || [404, 405].includes(requestError.response.status)
      setError(unavailable ? 'حذف اعلان در حال حاضر در دسترس نیست.' : fieldErrors(requestError)._form || 'حذف اعلان انجام نشد.')
    }
  }

  return <div className="page notification-admin" dir="rtl">
    <div className="page-title"><div><p className="eyebrow">NOTIFICATION CONTROL</p><h1>مدیریت اعلان‌ها</h1><p className="muted">ایجاد، مشاهده، ویرایش و حذف پیام‌های ارسالی پلتفرم.</p></div><span className="notification-admin-count">{items.length.toLocaleString('fa-IR')} اعلان</span></div>
    <form className="card editor-card notification-editor" onSubmit={submit}>
      <header><div><small>{editing ? 'EDIT MODE' : 'NEW MESSAGE'}</small><h2>{editing ? 'ویرایش اعلان انتخاب‌شده' : 'ارسال اعلان جدید'}</h2></div>{editing && <button type="button" className="cancel-action" onClick={reset}>لغو ویرایش</button>}</header>
      <div className="form-grid">
        <label>عنوان<input required value={form.title} onChange={(event) => change('title', event.target.value)} /></label>
        <label>نوع اعلان<select value={form.notification_type} onChange={(event) => change('notification_type', event.target.value)}>{Object.entries(typeLabels).map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
        <label>مخاطبان<select value={form.target_role} onChange={(event) => change('target_role', event.target.value)}><option value="ALL">همه کاربران</option><option value="USER">کاربران</option><option value="TRADER">تریدرها</option><option value="EMPLOYEE">کارمندان</option><option value="ADMIN">مدیران</option><option value="SUPER_ADMIN">مدیران ارشد</option></select></label>
        <label className="full-field">متن اعلان<textarea required rows="5" value={form.message} onChange={(event) => change('message', event.target.value)} /></label>
      </div>
      {error && <p className="form-server-error">{error}</p>}
      <div className="form-actions"><button className="create-user" disabled={saving}>{saving ? 'در حال ذخیره…' : editing ? 'ذخیره تغییرات' : 'ارسال اعلان'}</button></div>
    </form>

    <section className="card notification-library">
      <header><div><small>MESSAGE ARCHIVE</small><h2>اعلان‌های ثبت‌شده</h2></div><button type="button" onClick={load}>↻ تازه‌سازی</button></header>
      {loading ? <div className="notification-skeleton"><i /><i /><i /></div> : items.length === 0 ? <p className="empty">اعلانی برای نمایش وجود ندارد.</p> : <div className="notification-admin-list">{items.map((item) => <article key={item.id}>
        <span className={`notification-type type-${item.notification_type?.toLowerCase()}`}>{typeLabels[item.notification_type] || item.notification_type}</span>
        <div><h3>{item.title}</h3><p>{item.message}</p><small>{formatDateTime(item.created_at)} · {item.target_role || 'همه کاربران'}</small></div>
        <nav>
          <button type="button" className="action-icon view-action" onClick={() => startEdit(item)} title="ویرایش" aria-label={`ویرایش ${item.title}`}>✎</button>
          <button type="button" className="action-icon delete-action" onClick={() => remove(item)} title="حذف" aria-label={`حذف ${item.title}`}>⌫</button>
        </nav>
      </article>)}</div>}
    </section>
  </div>
}
