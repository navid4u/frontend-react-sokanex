import { useEffect, useState } from 'react'
import { getApiError } from '../utils/errorHandler'

export const collectionOf = (payload) => payload?.results || payload?.data?.results || payload?.data || (Array.isArray(payload) ? payload : [])

export default function useRemoteList(request, dependencies = []) {
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('')
  // eslint-disable-next-line react-hooks/set-state-in-effect, react-hooks/exhaustive-deps
  useEffect(() => { let active = true; setLoading(true); setError(''); request().then(({ data }) => { if (active) setItems(collectionOf(data)) }).catch((requestError) => { if (active) setError(getApiError(requestError)) }).finally(() => { if (active) setLoading(false) }); return () => { active = false } }, dependencies)
  return { items, setItems, loading, error }
}
