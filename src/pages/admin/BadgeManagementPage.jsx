import { useCallback, useEffect, useState } from 'react'
import accountsApi from '../../api/accounts.api'
import { collectionOf } from '../../hooks/useRemoteList'
import { fieldErrors, mediaUrl, toFormData } from '../../api/helpers'
import { emitFeedback } from '../../components/FeedbackProvider'
import UserAutocomplete from '../../components/UserAutocomplete'

const blank = { name: '', description: '', color: '#8c54e8', icon: null, is_active: true }
const blankAward = { user: '', badge_id: '', note: '' }

export default function BadgeManagementPage() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(blank)
  const [editing, setEditing] = useState(null)
  const [award, setAward] = useState(blankAward)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const loadBadges = useCallback(async () => {
    try {
      const { data } = await accountsApi.badges()
      setItems(collectionOf(data))
      setErrors((current) => ({ ...current, _form: undefined }))
    } catch (error) {
      setErrors(fieldErrors(error))
    }
  }, [])

  useEffect(() => {
    const initialize = async () => {
      await loadBadges()
      setLoading(false)
    }
    initialize()
  }, [loadBadges])

  const chooseIcon = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrors({ icon: 'فایل انتخاب‌شده باید تصویر باشد.' })
      return
    }
    if (file.size > 4 * 1024 * 1024) {
      setErrors({ icon: 'حجم آیکون نباید بیشتر از ۴ مگابایت باشد.' })
      return
    }
    setErrors({})
    setForm((current) => ({ ...current, icon: file }))
  }

  const save = async (event) => {
    event.preventDefault()
    setSaving(true)
    setErrors({})
    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      color: form.color,
      is_active: form.is_active,
      icon: form.icon,
    }
    try {
      if (editing) await accountsApi.updateBadge(editing, toFormData(payload))
      else await accountsApi.createBadge(toFormData(payload))
      setForm(blank)
      setEditing(null)
      await loadBadges()
      emitFeedback({ type: 'success', title: 'نشان ذخیره شد', message: 'اطلاعات دستاورد با موفقیت ثبت شد.' })
    } catch (error) {
      setErrors(fieldErrors(error))
    } finally {
      setSaving(false)
    }
  }

  const give = async (event) => {
    event.preventDefault()
    setErrors({})
    try {
      await accountsApi.awardBadge(award.user.id, { badge_id: Number(award.badge_id), note: award.note.trim() })
      setAward(blankAward)
      emitFeedback({ type: 'success', title: 'نشان اعطا شد', message: 'دستاورد به پروفایل کاربر اضافه شد.' })
    } catch (error) {
      setErrors(fieldErrors(error))
    }
  }

  const startEdit = (badge) => {
    setEditing(badge.slug)
    setForm({
      name: badge.name || '',
      description: badge.description || '',
      color: badge.color || '#8c54e8',
      icon: badge.icon || null,
      is_active: badge.is_active !== false,
    })
    setErrors({})
  }

  return <div className="page badge-admin" dir="rtl">
    <header className="neo-page-head"><div><small>ACHIEVEMENT STUDIO</small><h1>مدیریت نشان‌ها</h1><p>تعریف دستاورد و اعطای آن به اعضای جامعه.</p></div><span>♛</span></header>
    {errors._form && <p className="form-server-error">{errors._form}</p>}
    <section className="badge-admin-layout">
      <form className="badge-editor" onSubmit={save}>
        <h2>{editing ? 'ویرایش نشان' : 'نشان جدید'}</h2>
        <label>عنوان<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}/>{errors.name && <small>{errors.name}</small>}</label>
        <label>توضیحات<textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}/>{errors.description && <small>{errors.description}</small>}</label>
        <div>
          <label>رنگ<input type="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })}/></label>
          <label>آیکون<input type="file" accept="image/*" onChange={(e) => chooseIcon(e.target.files?.[0])}/>{errors.icon && <small>{errors.icon}</small>}</label>
        </div>
        {form.icon && !(form.icon instanceof File) && <img className="badge-icon-preview" src={mediaUrl(form.icon)} alt="آیکون فعلی نشان"/>}
        <label><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })}/> نشان فعال باشد</label>
        <button className="create-user" disabled={saving}>{saving ? 'در حال ذخیره…' : 'ذخیره نشان'}</button>
      </form>
      <form className="badge-award" onSubmit={give}>
        <h2>اعطای دستاورد</h2>
        <UserAutocomplete required value={award.user || null} onChange={(user) => setAward({ ...award, user: user || '' })}/>
        <label>نشان<select required value={award.badge_id} disabled={!items.length} onChange={(e) => setAward({ ...award, badge_id: e.target.value })}><option value="">{items.length ? 'انتخاب نشان' : 'ابتدا یک نشان بسازید'}</option>{items.map((badge) => <option value={badge.id} key={badge.id}>{badge.name}</option>)}</select></label>
        <label>یادداشت<input value={award.note} onChange={(e) => setAward({ ...award, note: e.target.value })}/>{errors.note && <small>{errors.note}</small>}</label>
        <button disabled={!award.user || !items.length}>اعطای نشان</button>
      </form>
    </section>
    {loading && <div className="app-spinner" aria-label="در حال دریافت اطلاعات"/>}
    {!loading && !items.length && !errors._form && <p className="empty">هنوز نشانی تعریف نشده است.</p>}
    <div className="badge-admin-grid">{items.map((badge) => <article key={badge.id} style={{ '--badge-color': badge.color }}>
      {badge.icon ? <img src={mediaUrl(badge.icon)} alt=""/> : <span>◆</span>}
      <div><h2>{badge.name}</h2><p>{badge.description}</p></div>
      <nav><button onClick={() => startEdit(badge)}>ویرایش</button><button onClick={async () => { if (window.confirm('نشان حذف شود؟')) { await accountsApi.deleteBadge(badge.slug); loadBadges() } }}>حذف</button></nav>
    </article>)}</div>
  </div>
}
