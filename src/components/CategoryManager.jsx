import { useEffect, useState } from 'react'
import { collectionOf } from '../hooks/useRemoteList'
import { fieldErrors } from '../api/helpers'

export default function CategoryManager({ title, api }) {
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [editing, setEditing] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const load = () => {
    setLoading(true)
    api.categories({ ordering: 'name' }).then(({ data }) => setItems(collectionOf(data))).catch((requestError) => setError(fieldErrors(requestError)._form)).finally(() => setLoading(false))
  }
  // eslint-disable-next-line react-hooks/set-state-in-effect, react-hooks/exhaustive-deps
  useEffect(load, [])
  const cancel = () => { setEditing(null); setName('') }
  const save = async (event) => {
    event.preventDefault()
    if (!name.trim()) return
    try {
      if (editing) await api.updateCategory(editing, { name: name.trim() })
      else await api.createCategory({ name: name.trim() })
      cancel(); load()
    } catch (requestError) { setError(fieldErrors(requestError)._form || 'ذخیره دسته‌بندی انجام نشد.') }
  }
  const remove = async (item) => {
    if (!window.confirm(`دسته‌بندی «${item.name}» حذف شود؟`)) return
    try {
      await api.removeCategory(item.id)
      setItems((current) => current.filter((value) => value.id !== item.id))
    } catch (requestError) { setError(fieldErrors(requestError)._form || 'حذف دسته‌بندی انجام نشد.') }
  }
  return <div className="page" dir="rtl">
    <div className="page-title"><div><p className="eyebrow">مدیریت محتوا</p><h1>{title}</h1><p className="muted">دسته‌بندی‌های محتوایی را ایجاد و ویرایش کنید.</p></div></div>
    <form className="card mb-5 flex flex-col gap-3 p-4 sm:flex-row" onSubmit={save}><input className="flex-1" value={name} onChange={(event) => setName(event.target.value)} placeholder="نام دسته‌بندی" /><button className="create-user">{editing ? 'ذخیره تغییرات' : 'افزودن دسته‌بندی'}</button>{editing && <button type="button" className="cancel-action" onClick={cancel}>انصراف</button>}</form>
    {error && <p className="mb-4 text-rose-600">{error}</p>}
    <div className="card table-card"><div className="table-wrap"><table><thead><tr><th>نام</th><th>شناسه</th><th>عملیات</th></tr></thead><tbody>{loading ? <tr><td colSpan="3">در حال دریافت…</td></tr> : items.length ? items.map((item) => <tr key={item.id}><td>{item.name}</td><td dir="ltr">{item.slug}</td><td><button onClick={() => { setEditing(item.id); setName(item.name) }}>ویرایش</button><button onClick={() => remove(item)}>حذف</button></td></tr>) : <tr><td colSpan="3">دسته‌بندی وجود ندارد.</td></tr>}</tbody></table></div></div>
  </div>
}
