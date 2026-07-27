import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import signalsApi from '../api/signals.api'
import { fieldErrors, toFormData } from '../api/helpers'
import { marketLabels, validateSignalPrices } from '../utils/signals'
import AccessLevelPicker from '../components/AccessLevelPicker'

const initialForm = { title: '', symbol: '', market: 'crypto', direction: 'buy', entry_price: '', stop_loss: '', take_profit: '', description: '', image: null, allowed_levels: [1, 2, 3, 4, 5] }
const labels = { title: 'عنوان', symbol: 'نماد', market: 'بازار', direction: 'جهت معامله', entry_price: 'قیمت ورود', stop_loss: 'حد ضرر', take_profit: 'حد سود' }
const maxImageSize = 8 * 1024 * 1024

export default function SubmitSignalPage() {
  const { can } = useAuth(); const navigate = useNavigate()
  const [form, setForm] = useState(initialForm); const [errors, setErrors] = useState({}); const [saving, setSaving] = useState(false); const [preview, setPreview] = useState(''); const previewUrl = useRef('')
  useEffect(() => () => { if (previewUrl.current) URL.revokeObjectURL(previewUrl.current) }, [])
  const change = (name, value) => { setForm((current) => ({ ...current, [name]: value })); setErrors((current) => ({ ...current, [name]: '', _form: '' })) }
  const selectImage = (file) => {
    if (!file) { if (previewUrl.current) URL.revokeObjectURL(previewUrl.current); previewUrl.current = ''; setPreview(''); return change('image', null) }
    if (!file.type.startsWith('image/')) return setErrors((current) => ({ ...current, image: 'فقط فایل تصویری قابل بارگذاری است.' }))
    if (file.size > maxImageSize) return setErrors((current) => ({ ...current, image: 'حجم تصویر باید حداکثر ۸ مگابایت باشد.' }))
    if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)
    previewUrl.current = URL.createObjectURL(file); setPreview(previewUrl.current); change('image', file)
  }
  const submit = async (event) => {
    event.preventDefault()
    const priceErrors = validateSignalPrices(form)
    if (Object.keys(priceErrors).length) { setErrors(priceErrors); return }
    setErrors({}); setSaving(true)
    try { await signalsApi.create(toFormData(form)); navigate('/my-signals') } catch (error) { setErrors(fieldErrors(error)) } finally { setSaving(false) }
  }
  if (!can('can_submit_signals')) return <div className="page"><div className="card empty-state">شما مجاز به ثبت سیگنال نیستید.</div></div>
  const input = (name, content) => <label key={name}>{labels[name]}{content}{errors[name] && <small className="text-rose-600">{errors[name]}</small>}</label>
  return <div className="page" dir="rtl"><div className="page-title"><div><p className="eyebrow">سیگنال‌ها</p><h1>ایجاد سیگنال جدید</h1><p className="muted">سیگنال پس از تأیید مدیر منتشر می‌شود.</p></div></div><div className="card editor-card compact"><form onSubmit={submit}>{errors._form && <p role="alert" className="mb-4 text-rose-600">{errors._form}</p>}<div className="form-grid">{input('title', <input required value={form.title} onChange={(e) => change('title', e.target.value)} />)}{input('symbol', <input required value={form.symbol} onChange={(e) => change('symbol', e.target.value)} />)}{input('market', <select value={form.market} onChange={(e) => change('market', e.target.value)}>{Object.entries(marketLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>)}{input('direction', <select value={form.direction} onChange={(e) => change('direction', e.target.value)}><option value="buy">خرید</option><option value="sell">فروش</option></select>)}{['entry_price', 'stop_loss', 'take_profit'].map((name) => input(name, <input required type="number" step="any" value={form[name]} onChange={(e) => change(name, e.target.value)} />))}<label>تصویر تحلیل<input type="file" accept="image/*" onChange={(e) => selectImage(e.target.files?.[0])} />{form.image && <small>{form.image.name}</small>}{errors.image && <small className="text-rose-600">{errors.image}</small>}{preview && <img className="mt-3 max-h-40 rounded-xl object-cover" src={preview} alt="پیش‌نمایش تصویر تحلیل" />}</label><label style={{ gridColumn: 'span 2' }}>توضیحات<textarea rows="4" value={form.description} onChange={(e) => change('description', e.target.value)} /></label><AccessLevelPicker value={form.allowed_levels} onChange={(value) => change('allowed_levels', value)} /></div><div className="form-actions"><button type="button" onClick={() => navigate('/signals')}>انصراف</button><button className="green-action" disabled={saving}>{saving ? 'در حال ثبت…' : 'ثبت سیگنال'}</button></div></form></div></div>
}
