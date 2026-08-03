import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FeaturePage from '../components/FeaturePage'
import Pagination from '../components/Pagination'
import videosApi from '../api/videos.api'
import { collectionOf } from '../hooks/useRemoteList'
import { mediaUrl } from '../api/helpers'
import { durationToHMS, formatDate } from '../utils/formatters'
import { contentAuthorName } from '../utils/userDisplay'

export default function VideosPage() {
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [page, setPage] = useState(1)
  const [count, setCount] = useState(0)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [error, setError] = useState('')

  useEffect(() => { videosApi.categories().then(({ data }) => setCategories(collectionOf(data))) }, [])
  useEffect(() => {
    videosApi.list({ page, search: search || undefined, category: category || undefined })
      .then(({ data }) => { setItems(collectionOf(data)); setCount(data.count || data.data?.count || 0) })
      .catch((e) => setError(e?.response?.data?.detail || 'دریافت ویدئوها انجام نشد.'))
  }, [page, search, category])

  return <FeaturePage title="ویدئوها" description="آموزش‌ها، تحلیل‌ها و محتوای ویدئویی سوکانکس.">
    <div className="library-toolbar">
      <input className="filter" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} placeholder="جستجو در ویدئوها" />
      <nav className="category-tabs"><button className={!category?'active':''} onClick={()=>{setCategory('');setPage(1)}}>همه</button>{categories.map((item)=>{const value=item.slug||item.id;return <button className={String(category)===String(value)?'active':''} onClick={()=>{setCategory(value);setPage(1)}} key={item.id}>{item.name}</button>})}</nav>
    </div>
    {error ? <p className="empty">{error}</p> : <>
      <div className="library-grid video-library-grid">
        {items.map((item) => <Link className="library-item video-library-card" to={`/videos/${item.slug}`} key={item.id}>
          <div className="video-card-cover">
            {item.thumbnail ? <img src={mediaUrl(item.thumbnail)} alt={`تصویر ${item.title}`} loading="lazy" /> : <div className="video-cover-fallback">SOKANEX</div>}
            <span className="video-play-button" aria-hidden="true">▶</span>
            {item.duration_seconds ? <small>{durationToHMS(item.duration_seconds)}</small> : null}
          </div>
          <div className="library-body">
            <span className="category-tag">{item.category?.name || 'بدون دسته‌بندی'}</span>
            <h2>{item.title}</h2>
            <p>{item.summary || item.description || 'برای مشاهده این محتوای ویدئویی وارد صفحه پخش شوید.'}</p>
            <footer><span>{contentAuthorName(item, 'تیم محتوای سوکانکس')}</span><time>{formatDate(item.published_at || item.created_at)}</time></footer>
          </div>
        </Link>)}
      </div>
      {!items.length && <p className="empty">ویدئویی برای نمایش وجود ندارد.</p>}
      <Pagination page={page} count={count} onChange={setPage} />
    </>}
  </FeaturePage>
}
