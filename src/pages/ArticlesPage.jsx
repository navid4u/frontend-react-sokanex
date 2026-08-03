import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FeaturePage from '../components/FeaturePage'
import Pagination from '../components/Pagination'
import articlesApi from '../api/articles.api'
import { collectionOf } from '../hooks/useRemoteList'
import { mediaUrl } from '../api/helpers'
import { formatDate } from '../utils/formatters'
import { contentAuthorName } from '../utils/userDisplay'

export default function ArticlesPage() {
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [page, setPage] = useState(1)
  const [count, setCount] = useState(0)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => { articlesApi.categories().then(({ data }) => setCategories(collectionOf(data))) }, [])
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true)
    articlesApi.list({ page, search: search || undefined, category: category || undefined }).then(({ data }) => {
      setItems(collectionOf(data)); setCount(data.count || 0)
    }).catch((requestError) => setError(requestError?.response?.data?.detail || 'دریافت مطالب انجام نشد.')).finally(() => setLoading(false))
  }, [page, search, category])
  return <FeaturePage title="اخبار و تحلیل‌ها" description="تازه‌ترین دیدگاه‌ها، خبرها و تحلیل‌های تخصصی بازار.">
    <div className="library-toolbar"><input className="filter" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1) }} placeholder="جستجو در اخبار و تحلیل‌ها"/><nav className="category-tabs"><button className={!category?'active':''} onClick={()=>{setCategory('');setPage(1)}}>همه</button>{categories.map((item) => {const value=item.slug||item.id;return <button className={String(category)===String(value)?'active':''} onClick={()=>{setCategory(value);setPage(1)}} key={item.id}>{item.name}</button>})}</nav></div>
    {error ? <p className="empty">{error}</p> : <><div className="library-grid news-grid">{loading ? <div className="loading-state"/> : items.map((item) => <Link className="library-item card" to={`/articles/${item.slug}`} key={item.id}><div className="content-cover article-cover">{item.cover_image ? <img className="h-full w-full object-cover" src={mediaUrl(item.cover_image)} alt="" onError={(event) => { event.currentTarget.style.display = 'none' }}/> : '▤'}</div><div className="library-body"><span className="category-tag">{item.category?.name || 'تحلیل بازار'}</span><h2>{item.title}</h2><p>{item.summary}</p><small>{contentAuthorName(item, 'تیم تحلیل سوکانکس')} · {formatDate(item.published_at || item.created_at)}</small></div></Link>)}</div><Pagination page={page} count={count} onChange={setPage}/></>}
  </FeaturePage>
}
