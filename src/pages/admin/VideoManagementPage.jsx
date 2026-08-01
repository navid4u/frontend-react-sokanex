import { useCallback, useEffect, useState } from 'react'
import videosApi from '../../api/videos.api'
import { collectionOf } from '../../hooks/useRemoteList'
import { fieldErrors, mediaUrl, toFormData } from '../../api/helpers'
import AccessLevelPicker from '../../components/AccessLevelPicker'

const blank = { title: '', summary: '', source_type: 'UPLOAD', external_url: '', video_file: null, thumbnail: null, duration_seconds: '', category: '', status: 'DRAFT', allowed_levels: [1, 2, 3, 4, 5] }

export default function VideoManagementPage() {
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(blank)
  const [editing, setEditing] = useState(null)
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState({})
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [categoryName, setCategoryName] = useState('')
  const [editingCategory, setEditingCategory] = useState(null)

  const load = useCallback(async () => {
    const results = await Promise.allSettled([videosApi.manage(), videosApi.categories()])
    if (results[0].status === 'fulfilled') setItems(collectionOf(results[0].value.data))
    else setErrors(fieldErrors(results[0].reason))
    if (results[1].status === 'fulfilled') setCategories(collectionOf(results[1].value.data))
  }, [])

  useEffect(() => {
    const initialize = async () => { await load() }
    initialize()
  }, [load])

  const edit = async (item) => {
    try {
      const { data } = await videosApi.getBySlug(item.slug)
      const video = data?.data || data
      setEditing(video.slug)
      setForm({
        ...blank,
        title: video.title || '', summary: video.summary || '',
        source_type: video.video_file ? 'UPLOAD' : 'EXTERNAL',
        external_url: video.external_url || '', video_file: video.video_file || null,
        thumbnail: video.thumbnail || null, duration_seconds: video.duration_seconds || '',
        category: video.category?.id || video.category || '', status: video.status || 'DRAFT',
        allowed_levels: video.allowed_levels || blank.allowed_levels,
        original_filename: video.original_filename || '',
      })
      setErrors({})
      setShow(true)
    } catch (error) { setErrors(fieldErrors(error)) }
  }

  const selectVideo = (file) => {
    if (!file) return
    if (!file.type.startsWith('video/')) return setErrors({ video_file: 'فایل انتخاب‌شده باید ویدئو باشد.' })
    if (file.size > 500 * 1024 * 1024) return setErrors({ video_file: 'حجم ویدئو نباید بیشتر از ۵۰۰ مگابایت باشد.' })
    setErrors({})
    setForm((current) => ({ ...current, video_file: file }))
  }

  const selectThumbnail = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return setErrors({ thumbnail: 'تامبنیل باید یک فایل تصویری باشد.' })
    if (file.size > 8 * 1024 * 1024) return setErrors({ thumbnail: 'حجم تامبنیل نباید بیشتر از ۸ مگابایت باشد.' })
    setErrors({})
    setForm((current) => ({ ...current, thumbnail: file }))
  }

  const save = async (event) => {
    event.preventDefault()
    setUploading(true)
    setProgress(0)
    setErrors({})
    const payload = {
      title: form.title.trim(), summary: form.summary.trim(),
      external_url: form.source_type === 'EXTERNAL' ? form.external_url.trim() : '',
      video_file: form.source_type === 'UPLOAD' ? form.video_file : null,
      thumbnail: form.thumbnail, duration_seconds: form.duration_seconds,
      category: form.category, status: form.status, allowed_levels: form.allowed_levels,
    }
    const config = { onUploadProgress: ({ loaded, total }) => total && setProgress(Math.round((loaded * 100) / total)) }
    try {
      const data = toFormData(payload)
      if (editing) await videosApi.update(editing, data, config)
      else await videosApi.create(data, config)
      setShow(false)
      setEditing(null)
      setForm(blank)
      await load()
    } catch (error) { setErrors(fieldErrors(error)) }
    finally { setUploading(false) }
  }

  const saveCategory = async (event) => {
    event.preventDefault()
    if (!categoryName.trim()) return
    setErrors({})
    try {
      if (editingCategory) await videosApi.updateCategory(editingCategory, { name: categoryName.trim() })
      else await videosApi.createCategory({ name: categoryName.trim() })
      setCategoryName(''); setEditingCategory(null); await load()
    } catch (error) { setErrors(fieldErrors(error)) }
  }

  return <div className="page video-studio" dir="rtl">
    <header className="neo-page-head"><div><small>VIDEO STUDIO</small><h1>مدیریت ویدئوها</h1><p>آپلود مستقیم ویدئو یا اتصال منبع خارجی همراه تصویر و مشخصات فایل.</p></div><button className="create-user" onClick={() => { setForm(blank); setEditing(null); setErrors({}); setShow(true) }}>ویدئوی جدید</button></header>
    {errors._form && <p className="form-server-error">{errors._form}</p>}
    <section className="video-category-manager">
      <form onSubmit={saveCategory}><input value={categoryName} onChange={(event) => setCategoryName(event.target.value)} placeholder="نام دسته‌بندی ویدئو"/><button className="create-user">{editingCategory ? 'ذخیره ویرایش' : 'افزودن دسته‌بندی'}</button>{editingCategory && <button type="button" className="cancel-action" onClick={() => { setEditingCategory(null); setCategoryName('') }}>انصراف</button>}</form>
      <div>{categories.map((category) => <span key={category.id}>{category.name}<button type="button" onClick={() => { setEditingCategory(category.id); setCategoryName(category.name) }}>ویرایش</button><button type="button" className="delete-action" onClick={async () => { if (window.confirm(`دسته‌بندی «${category.name}» حذف شود؟`)) { try { await videosApi.removeCategory(category.id); await load() } catch (error) { setErrors(fieldErrors(error)) } } }}>حذف</button></span>)}</div>
    </section>
    {show && <form className="media-editor" onSubmit={save}>
      <header><h2>{editing ? 'ویرایش ویدئو' : 'انتشار ویدئو'}</h2><button type="button" onClick={() => setShow(false)}>×</button></header>
      <div className="form-grid">
        <label>عنوان<input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}/>{errors.title && <small>{errors.title}</small>}</label>
        <label>دسته‌بندی<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option value="">بدون دسته‌بندی</option>{categories.map((category) => <option value={category.id} key={category.id}>{category.name}</option>)}</select>{errors.category && <small>{errors.category}</small>}</label>
        <label className="span-all">خلاصه<textarea rows="3" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })}/>{errors.summary && <small>{errors.summary}</small>}</label>
        <div className="media-source-tabs"><button type="button" className={form.source_type === 'UPLOAD' ? 'active' : ''} onClick={() => setForm({ ...form, source_type: 'UPLOAD', external_url: '' })}>آپلود مستقیم</button><button type="button" className={form.source_type === 'EXTERNAL' ? 'active' : ''} onClick={() => setForm({ ...form, source_type: 'EXTERNAL', video_file: null })}>لینک خارجی</button></div>
        {form.source_type === 'UPLOAD'
          ? <label className="file-drop span-all">فایل ویدئو<input required={!editing} type="file" accept="video/*" onChange={(e) => selectVideo(e.target.files?.[0])}/><span>▷ {form.video_file instanceof File ? form.video_file.name : form.original_filename || 'انتخاب فایل تا ۵۰۰ مگابایت'}</span>{errors.video_file && <small>{errors.video_file}</small>}</label>
          : <label className="span-all">آدرس ویدئو<input required type="url" value={form.external_url} onChange={(e) => setForm({ ...form, external_url: e.target.value })}/>{errors.external_url && <small>{errors.external_url}</small>}</label>}
        <label className="file-drop">تامبنیل<input type="file" accept="image/*" onChange={(e) => selectThumbnail(e.target.files?.[0])}/>{form.thumbnail && !(form.thumbnail instanceof File) ? <img src={mediaUrl(form.thumbnail)} alt="تامبنیل فعلی"/> : <span>▧ {form.thumbnail?.name || 'انتخاب تصویر'}</span>}{errors.thumbnail && <small>{errors.thumbnail}</small>}</label>
        <label>مدت (ثانیه)<input type="number" min="0" value={form.duration_seconds || ''} onChange={(e) => setForm({ ...form, duration_seconds: e.target.value })}/>{errors.duration_seconds && <small>{errors.duration_seconds}</small>}</label>
        <label>وضعیت<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option value="DRAFT">پیش‌نویس</option><option value="PUBLISHED">منتشرشده</option></select>{errors.status && <small>{errors.status}</small>}</label>
        <AccessLevelPicker value={form.allowed_levels} onChange={(allowed_levels) => setForm({ ...form, allowed_levels })}/>
      </div>
      {uploading && <div className="upload-progress"><span style={{ width: `${progress}%` }}/><b>{progress}%</b></div>}
      <footer><button type="button" className="cancel-action" onClick={() => setShow(false)}>انصراف</button><button className="create-user" disabled={uploading}>{uploading ? 'در حال ارسال فایل…' : 'ذخیره ویدئو'}</button></footer>
    </form>}
    <div className="video-admin-grid">{items.map((video) => <article key={video.id}>{video.thumbnail ? <img src={mediaUrl(video.thumbnail)} alt=""/> : <span className="video-placeholder">▷</span>}<div><small>{video.category?.name || 'بدون دسته'} · {video.mime_type || 'منبع خارجی'}</small><h2>{video.title}</h2><p>{video.summary}</p>{video.file_size_bytes && <em>{(video.file_size_bytes / 1048576).toFixed(1)} MB · {video.width || '—'}×{video.height || '—'}</em>}<footer><button onClick={() => edit(video)}>ویرایش</button><button onClick={async () => { if (window.confirm('ویدئو حذف شود؟')) { await videosApi.remove(video.slug); load() } }}>حذف</button></footer></div></article>)}</div>
  </div>
}
