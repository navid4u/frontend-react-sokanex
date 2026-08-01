import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../../auth/AuthProvider'
import accountsApi from '../../api/accounts.api'
import { collectionOf } from '../../hooks/useRemoteList'
import { fieldErrors } from '../../api/helpers'

const roleLabels = { SUPER_ADMIN: 'سوپرادمین', ADMIN: 'مدیر', TRADER: 'تریدر', EMPLOYEE: 'کارمند', USER: 'کاربر' }
const rolesWithAccessLevel = new Set(['USER', 'EMPLOYEE'])
const blank = { username: '', email: '', password: '', first_name: '', last_name: '', phone: '', role: 'USER', access_level: 1, custom_role: null, is_active: true, is_verified: false }
const detailLabels = {
  bio: 'درباره کاربر', birth_date: 'تاریخ تولد', gender: 'جنسیت', country: 'کشور', city: 'شهر', address: 'آدرس',
  education_level: 'تحصیلات', occupation: 'حوزه فعالیت', job_title: 'عنوان شغلی', company_name: 'شرکت',
  monthly_income_range: 'محدوده درآمد', income_sources: 'منابع درآمد', trading_experience_years: 'سابقه معامله',
  risk_tolerance: 'ریسک‌پذیری', investment_goal: 'هدف سرمایه‌گذاری', preferred_markets: 'بازارهای منتخب',
  trading_frequency: 'دفعات معامله', learning_hours_weekly: 'یادگیری هفتگی', interests: 'علایق',
}
const EyeIcon = () => <svg viewBox="0 0 24 24"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/></svg>
const EditIcon = () => <svg viewBox="0 0 24 24"><path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z"/><path d="m14 7 3 3"/></svg>
const TrashIcon = () => <svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/></svg>

export default function UserManagementPage() {
  const { user: currentUser, can } = useAuth()
  const canManageUsers = can('can_manage_users')
  const [users, setUsers] = useState([])
  const [roles, setRoles] = useState([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [drawer, setDrawer] = useState(null)
  const [form, setForm] = useState(blank)
  const [formErrors, setFormErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [details, setDetails] = useState(null)
  const [detailsLoading, setDetailsLoading] = useState(false)

  const load = () => accountsApi.users().then(({ data }) => setUsers(collectionOf(data))).catch(() => setError('دریافت اطلاعات کاربران انجام نشد.')).finally(() => setLoading(false))
  useEffect(() => {
    let active = true
    load()
    accountsApi.roles().then(({ data }) => active && setRoles(collectionOf(data))).catch(() => {})
    return () => { active = false }
  }, [])
  const filtered = useMemo(() => users.filter((item) => `${item.first_name || ''} ${item.last_name || ''} ${item.username || ''} ${item.email || ''}`.toLowerCase().includes(search.toLowerCase())), [users, search])
  const change = (name, value) => { setForm((valueNow) => ({ ...valueNow, [name]: value })); setFormErrors((current) => ({ ...current, [name]: '', _form: '' })) }
  const openCreate = () => { setForm(blank); setFormErrors({}); setDetails(null); setDrawer({ mode: 'create', user: null }) }
  const openEdit = async (row) => {
    setDrawer({ mode: 'edit', user: row }); setFormErrors({}); setDetails(null); setDetailsLoading(true)
    let value = row
    try { const { data } = await accountsApi.user(row.id); value = data?.data || data } catch { /* The row remains editable when detail CRUD is not deployed yet. */ }
    setForm({ ...blank, ...value, password: '', custom_role: value.custom_role?.id ?? value.custom_role ?? null })
    try { const { data } = await accountsApi.adminProfileDetails(row.id); setDetails(data?.data || data) } catch { setDetails(null) }
    finally { setDetailsLoading(false) }
  }
  const save = async (event) => {
    event.preventDefault(); setSaving(true); setFormErrors({})
    const payload = {
      ...form,
      access_level: rolesWithAccessLevel.has(form.role) ? form.access_level : 1,
      username: form.username.trim().toLowerCase(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      custom_role: form.custom_role || null,
    }
    if (!payload.password) delete payload.password
    try {
      drawer.mode === 'create' ? await accountsApi.createUser(payload) : await accountsApi.updateUser(drawer.user.id, payload)
      setDrawer(null); await load()
    } catch (requestError) { setFormErrors(fieldErrors(requestError)) }
    finally { setSaving(false) }
  }
  const remove = async (row) => {
    if (!window.confirm(`حساب «${row.username}» حذف شود؟`)) return
    setError('')
    try { await accountsApi.deleteUser(row.id); await load() } catch (requestError) { setError(fieldErrors(requestError)._form || 'حذف کاربر انجام نشد.') }
  }
  if (!canManageUsers) return <div className="page"><div className="empty-state">شما مجاز به مدیریت کاربران نیستید.</div></div>

  return <div className="page users-page" dir="rtl">
    <div className="page-title"><div><p className="eyebrow">کنترل دسترسی</p><h1>مدیریت کاربران</h1><p className="muted">ساخت، ویرایش، حذف و مشاهده پرونده کامل کاربران از یک مرکز کنترل.</p></div><button className="green-action" onClick={openCreate}>+ کاربر جدید</button></div>
    {error && <p className="form-error">{error}</p>}
    <div className="card table-card"><div className="table-toolbar"><label className="search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="جست‌وجوی نام، نام کاربری یا ایمیل…" /></label></div>
      {loading ? <div className="loading-state" aria-label="در حال دریافت کاربران"/> : <div className="table-wrap"><table><thead><tr><th>کاربر</th><th>ایمیل</th><th>نقش</th><th>سطح</th><th>نقش سفارشی</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>
        {filtered.map((row) => <tr key={row.id}><td><b>{row.first_name} {row.last_name}</b><small>@{row.username}</small></td><td>{row.email}</td><td><span className="role-cell">{roleLabels[row.role] || row.role}</span></td><td>{rolesWithAccessLevel.has(row.role) ? <span className="level-cell">L{row.access_level || 1}</span> : '—'}</td><td>{row.custom_role?.name || '—'}</td><td><span className={row.is_active ? 'status success' : 'status danger'}><i>{row.is_active ? '✓' : '!'}</i>{row.is_active ? 'فعال' : 'غیرفعال'}</span></td>
          <td><div className="table-action-group"><button className="table-icon-action action-view" title="مشاهده و ویرایش" onClick={() => openEdit(row)}><EyeIcon/><span>مشاهده</span></button><button className="table-icon-action action-edit" title="ویرایش" onClick={() => openEdit(row)}><EditIcon/></button><button className="table-icon-action action-delete" title="حذف" disabled={row.id === currentUser?.id} onClick={() => remove(row)}><TrashIcon/></button></div></td></tr>)}
      </tbody></table></div>}
    </div>

    {drawer && <div className="user-detail-backdrop" onMouseDown={() => setDrawer(null)}><section className="user-detail-drawer user-editor-drawer" onMouseDown={(event) => event.stopPropagation()}>
      <header><div><small>USER CONTROL CENTER</small><h2>{drawer.mode === 'create' ? 'ساخت کاربر جدید' : `ویرایش ${drawer.user.username}`}</h2><p>{drawer.mode === 'create' ? 'اطلاعات هویتی و سطح دسترسی را تعریف کنید.' : 'اطلاعات حساب و سطح دسترسی کاربر را مدیریت کنید.'}</p></div><button onClick={() => setDrawer(null)} aria-label="بستن">×</button></header>
      <form className="user-crud-form" onSubmit={save}>
        {formErrors._form && <p className="form-error">{formErrors._form}</p>}
        <div className="user-form-grid">
          <label>نام کاربری<input required disabled={drawer.mode === 'edit'} value={form.username} onChange={(event) => change('username', event.target.value)}/>{formErrors.username && <small>{formErrors.username}</small>}</label>
          <label>ایمیل<input type="email" value={form.email || ''} onChange={(event) => change('email', event.target.value)}/>{formErrors.email && <small>{formErrors.email}</small>}</label>
          <label>نام<input value={form.first_name || ''} onChange={(event) => change('first_name', event.target.value)}/></label>
          <label>نام خانوادگی<input value={form.last_name || ''} onChange={(event) => change('last_name', event.target.value)}/></label>
          <label>شماره تلفن<input value={form.phone || ''} onChange={(event) => change('phone', event.target.value)}/>{formErrors.phone && <small>{formErrors.phone}</small>}</label>
          <label>{drawer.mode === 'create' ? 'رمز عبور' : 'رمز جدید (اختیاری)'}<input required={drawer.mode === 'create'} type="password" value={form.password} onChange={(event) => change('password', event.target.value)}/>{formErrors.password && <small>{formErrors.password}</small>}</label>
          <label>نقش سیستمی<select value={form.role} onChange={(event) => { const role = event.target.value; setForm((current) => ({ ...current, role, access_level: rolesWithAccessLevel.has(role) ? current.access_level : 1 })) }}>{Object.entries(roleLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
          {rolesWithAccessLevel.has(form.role) && <label>سطح دسترسی<select value={form.access_level} onChange={(event) => change('access_level', Number(event.target.value))}>{[1,2,3,4,5].map((level) => <option key={level} value={level}>سطح {level}</option>)}</select></label>}
          <label>نقش سفارشی<select value={form.custom_role || ''} onChange={(event) => change('custom_role', event.target.value ? Number(event.target.value) : null)}><option value="">{roles.length ? 'بدون نقش سفارشی' : 'هنوز نقشی تعریف نشده'}</option>{roles.filter((role) => role.is_active).map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}</select></label>
          <div className="user-checks"><label><input type="checkbox" checked={form.is_active} onChange={(event) => change('is_active', event.target.checked)}/><span>حساب فعال</span></label><label><input type="checkbox" checked={form.is_verified} onChange={(event) => change('is_verified', event.target.checked)}/><span>حساب تأییدشده</span></label></div>
        </div>
        <footer><small>{drawer.mode === 'edit' && drawer.user.id === currentUser?.id ? 'برای حفظ امنیت حساب، بعضی گزینه‌های حساب فعلی قابل تغییر نیستند.' : 'پیش از ذخیره، اطلاعات و سطح دسترسی انتخاب‌شده را بررسی کنید.'}</small><button className="green-action" disabled={saving}>{saving ? <i className="inline-spinner"/> : drawer.mode === 'create' ? 'ساخت کاربر' : 'ذخیره تغییرات'}</button></footer>
      </form>
      {drawer.mode === 'edit' && <section className="managed-profile-details"><h3>پرونده تکمیلی کاربر</h3>{detailsLoading ? <div className="loading-state" aria-label="در حال دریافت پرونده"/> : details ? <div className="user-detail-grid">{Object.entries(detailLabels).map(([key, label]) => { const value = details[key]; return <article key={key}><span>{label}</span><b>{Array.isArray(value) ? value.join('، ') : value || '—'}</b></article> })}</div> : <p className="muted">برای این کاربر هنوز اطلاعات تکمیلی ثبت نشده است.</p>}</section>}
    </section></div>}
  </div>
}
