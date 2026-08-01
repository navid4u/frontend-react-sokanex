import { useEffect, useRef, useState } from 'react'
import accountsApi from '../api/accounts.api'
import { collectionOf } from '../hooks/useRemoteList'
import { fieldErrors } from '../api/helpers'

const displayName = (user) => [user.first_name, user.last_name].filter(Boolean).join(' ') || user.username

export default function UserAutocomplete({ value, onChange, label = 'کاربر', required = false }) {
  const [query, setQuery] = useState('')
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const requestId = useRef(0)

  useEffect(() => {
    const term = query.trim()
    if (!open || term.length < 2) return
    const currentRequest = ++requestId.current
    const timer = setTimeout(async () => {
      setLoading(true); setError('')
      try {
        const { data } = await accountsApi.users({ search: term, page_size: 12 })
        if (currentRequest === requestId.current) setItems(collectionOf(data).slice(0, 12))
      } catch (requestError) {
        if (currentRequest === requestId.current) setError(fieldErrors(requestError)._form || 'جست‌وجوی کاربران انجام نشد.')
      } finally { if (currentRequest === requestId.current) setLoading(false) }
    }, 350)
    return () => clearTimeout(timer)
  }, [query, open])

  const select = (user) => {
    onChange(user)
    setQuery(displayName(user))
    setOpen(false)
  }

  return <label className="user-autocomplete">{label}
    <input required={required} autoComplete="off" value={query} placeholder="نام، نام کاربری یا شماره تلفن…" onFocus={() => setOpen(true)} onChange={(event) => { setQuery(event.target.value); setItems([]); setLoading(false); onChange(null); setOpen(true) }}/>
    {value && <small className="selected-user">@{value.username}{value.phone ? ` · ${value.phone}` : ''}</small>}
    {open && query.trim().length >= 2 && <div className="user-autocomplete-menu">
      {loading && <span>در حال جست‌وجو…</span>}
      {!loading && error && <span className="form-server-error">{error}</span>}
      {!loading && !error && !items.length && <span>کاربری پیدا نشد.</span>}
      {items.map((user) => <button type="button" key={user.id} onMouseDown={(event) => event.preventDefault()} onClick={() => select(user)}><strong>{displayName(user)}</strong><small>@{user.username}{user.phone ? ` · ${user.phone}` : ''}</small></button>)}
    </div>}
  </label>
}
