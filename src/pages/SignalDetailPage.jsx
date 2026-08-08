import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import FeaturePage from '../components/FeaturePage'
import signalsApi from '../api/signals.api'
import { fieldErrors, mediaUrl, toFormData } from '../api/helpers'
import { formatDateTime } from '../utils/formatters'
import { marketLabels, signalStatusInfo, validateSignalPrices } from '../utils/signals'
import { useAuth } from '../auth/AuthProvider'
import AccessLevelPicker from '../components/AccessLevelPicker'

export default function SignalDetailPage() {
  const { id } = useParams()
  const { user, can } = useAuth()
  const [item, setItem] = useState(null)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(null)
  const [formErrors, setFormErrors] = useState({})
  const [saving, setSaving] = useState(false)
  useEffect(() => { signalsApi.getById(id).then(({ data }) => setItem(data?.data || data)).catch((requestError) => setError(requestError?.response?.data?.detail || 'سیگنال از سرور دریافت نشد.')) }, [id])
  if (error) return <FeaturePage title="خطا" description={error} />
  if (!item) return <FeaturePage title="در حال دریافت…" />
  const status = signalStatusInfo(item.status)
  const image = mediaUrl(item.image)
  const canEdit = can('can_manage_content') || user?.username === item.trader
  const openEditor = () => {
    setForm({ title: item.title, symbol: item.symbol, market: item.market, direction: item.direction, entry_price: item.entry_price, stop_loss: item.stop_loss, take_profit: item.take_profit, description: item.description || '', image: item.image || null, allowed_levels: item.allowed_levels || [1,2,3,4,5] })
    setFormErrors({}); setEditing(true)
  }
  const save = async (event) => {
    event.preventDefault()
    const priceErrors = validateSignalPrices(form)
    if (Object.keys(priceErrors).length) { setFormErrors(priceErrors); return }
    setSaving(true); setFormErrors({})
    try {
      const { data } = await signalsApi.update(item.id, toFormData(form))
      const saved = data?.data || data
      setItem((current) => ({ ...current, ...saved }))
      setEditing(false)
    } catch (requestError) { setFormErrors(fieldErrors(requestError)) }
    finally { setSaving(false) }
  }
  return <FeaturePage title={item.title} description={`${item.symbol} · ${item.direction === 'buy' ? 'خرید' : 'فروش'}`}>
    <article className="signal-detail-premium" dir="rtl">
      <div className="signal-detail-visual">
        {image ? <img src={image} alt={item.title} /> : <div className="signal-image-fallback"><span>MARKET ANALYSIS</span><b>{item.symbol}</b><small>تصویری برای این تحلیل ثبت نشده است</small></div>}
        <div className="signal-visual-overlay"><span className={status.className}>{status.label}</span><span className={item.direction === 'buy' ? 'buy' : 'sell'}>{item.direction === 'buy' ? 'خرید' : 'فروش'}</span><i>{marketLabels[item.market] || item.market}</i>{canEdit && <button className="signal-edit-trigger" onClick={openEditor}>✎ ویرایش سیگنال</button>}</div>
      </div>
      <div className="signal-price-strip">
        <article><span>شناسه سیگنال</span><b>#{item.signal_id || item.id}</b></article>
        <article><span>نوع سفارش</span><b>{item.order_type_display || item.order_type || (item.direction === 'buy' ? 'Buy' : 'Sell')}</b></article>
        <article><span>تایم‌فریم</span><b>{item.timeframe || '—'}</b></article>
        <article><span>قیمت ورود</span><b>{item.entry_price}</b></article>
        <article className="danger"><span>حد ضرر</span><b>{item.stop_loss}</b></article>
        <article className="success"><span>حد سود</span><b>{item.take_profit}</b></article>
        <article><span>نسبت هدف</span><b>{item.entry_price && item.take_profit ? 'هدف‌گذاری فعال' : '—'}</b></article>
      </div>
      <section className="signal-detail-content">
        <div><small>TRADER INSIGHT</small><h2>شرح و منطق تحلیل</h2><p>{item.description || 'توضیحی برای این سیگنال ثبت نشده است.'}</p>
          {item.status === 'rejected' && item.rejection_reason && <div className="signal-rejection"><strong>علت رد:</strong> {item.rejection_reason}</div>}
        </div>
        <aside><p><span>تریدر</span><b>{item.trader || '—'}</b></p><p><span>زمان ثبت</span><b>{formatDateTime(item.created_at) || '—'}</b></p><p><span>آخرین تغییر</span><b>{formatDateTime(item.updated_at) || '—'}</b></p>{item.reviewed_by && <p><span>بررسی‌کننده</span><b>{item.reviewed_by}</b></p>}</aside>
      </section>
      <section className="signal-updates"><header><small>LIVE UPDATES</small><h2>به‌روزرسانی‌های سیگنال</h2></header>{Array.isArray(item.updates) && item.updates.length ? <div>{item.updates.map((update) => <article key={update.id}><i/><div><b>{update.title || update.status_display || 'به‌روزرسانی'}</b><p>{update.message || update.description}</p><time>{formatDateTime(update.created_at)}</time></div></article>)}</div> : <p className="compact-empty">هنوز به‌روزرسانی جدیدی برای این سیگنال ثبت نشده است.</p>}</section>
    </article>
    {editing && <div className="signal-editor-backdrop" onMouseDown={() => setEditing(false)}><form className="signal-editor-modal" onSubmit={save} onMouseDown={(event) => event.stopPropagation()} dir="rtl">
      <header><div><small>SIGNAL STUDIO</small><h2>ویرایش کامل سیگنال</h2><p>تمام پارامترهای تحلیل را با دقت به‌روزرسانی کنید.</p></div><button type="button" onClick={() => setEditing(false)}>×</button></header>
      <div className="signal-editor-grid">
        <label>عنوان<input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })}/>{formErrors.title && <small>{formErrors.title}</small>}</label>
        <label>نماد<input required value={form.symbol} onChange={(event) => setForm({ ...form, symbol: event.target.value })}/></label>
        <label>بازار<select value={form.market} onChange={(event) => setForm({ ...form, market: event.target.value })}>{Object.entries(marketLabels).map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>
        <label>جهت<select value={form.direction} onChange={(event) => setForm({ ...form, direction: event.target.value })}><option value="buy">خرید</option><option value="sell">فروش</option></select></label>
        <label>قیمت ورود<input required type="number" step="any" value={form.entry_price} onChange={(event) => setForm({ ...form, entry_price: event.target.value })}/>{formErrors.entry_price && <small>{formErrors.entry_price}</small>}</label>
        <label>حد ضرر<input required type="number" step="any" value={form.stop_loss} onChange={(event) => setForm({ ...form, stop_loss: event.target.value })}/>{formErrors.stop_loss && <small>{formErrors.stop_loss}</small>}</label>
        <label>حد سود<input required type="number" step="any" value={form.take_profit} onChange={(event) => setForm({ ...form, take_profit: event.target.value })}/>{formErrors.take_profit && <small>{formErrors.take_profit}</small>}</label>
        <label>تصویر تحلیل<input type="file" accept="image/*" onChange={(event) => setForm({ ...form, image: event.target.files?.[0] || form.image })}/>{form.image instanceof File && <small>{form.image.name}</small>}</label>
        <label className="span-all">توضیحات<textarea rows="6" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })}/></label>
        <AccessLevelPicker value={form.allowed_levels} onChange={(allowed_levels) => setForm({ ...form, allowed_levels })}/>
      </div>
      {formErrors._form && <p className="form-error">{formErrors._form}</p>}
      <footer><button type="button" onClick={() => setEditing(false)}>انصراف</button><button className="green-action" disabled={saving}>{saving ? 'در حال ذخیره…' : 'ذخیره و اعمال تغییرات'}</button></footer>
    </form></div>}
  </FeaturePage>
}
