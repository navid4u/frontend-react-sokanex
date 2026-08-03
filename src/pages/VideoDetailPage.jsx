import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import FeaturePage from '../components/FeaturePage'
import videosApi from '../api/videos.api'
import { embedUrl, safeExternalUrl } from '../utils/video'
import { mediaUrl } from '../api/helpers'
import { durationToHMS, formatDate } from '../utils/formatters'
import { contentAuthorName } from '../utils/userDisplay'

export default function VideoDetailPage() {
  const { slug } = useParams()
  const [item, setItem] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    videosApi.getBySlug(slug).then(({ data }) => setItem(data?.data || data)).catch((e) => setError(e?.response?.data?.detail || 'ویدئو از سرور دریافت نشد.'))
  }, [slug])

  const directSource = useMemo(() => mediaUrl(item?.video_file || item?.file || item?.video), [item])
  const embed = useMemo(() => embedUrl(item?.external_url || item?.video_url), [item])
  const fallback = useMemo(() => safeExternalUrl(item?.external_url || item?.video_url), [item])
  const poster = mediaUrl(item?.thumbnail)

  if (error) return <FeaturePage title="خطا" description={error} />
  if (!item) return <FeaturePage title="در حال دریافت…" />

  const hasPlayableVideo = Boolean(directSource || embed)
  return <FeaturePage title={item.title} description={item.summary || item.description}>
    <article className="video-detail-shell">
      <section className="video-player-stage">
        {!playing && <button className="video-poster" type="button" onClick={() => hasPlayableVideo && setPlaying(true)} disabled={!hasPlayableVideo}>
          {poster ? <img src={poster} alt={`کاور ${item.title}`} /> : <div className="video-cover-fallback">SOKANEX VIDEO</div>}
          {hasPlayableVideo && <><span className="video-play-button large">▶</span><b>پخش ویدئو</b></>}
        </button>}
        {playing && directSource && <video className="video-native-player" src={directSource} poster={poster || undefined} controls autoPlay playsInline preload="metadata">مرورگر شما از پخش ویدئو پشتیبانی نمی‌کند.</video>}
        {playing && !directSource && embed && <iframe className="video-embed-player" src={embed} title={item.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />}
      </section>
      <div className="video-detail-content">
        <div className="video-detail-tags"><span>{item.category?.name || 'بدون دسته‌بندی'}</span>{item.duration_seconds && <span>{durationToHMS(item.duration_seconds)}</span>}</div>
        <h1>{item.title}</h1>
        <div className="video-detail-meta"><span>{contentAuthorName(item, 'تیم محتوای سوکانکس')}</span><time>{formatDate(item.published_at || item.created_at)}</time></div>
        <p>{item.description || item.summary || 'توضیحی برای این ویدئو ثبت نشده است.'}</p>
        {!hasPlayableVideo && fallback && <a className="ui-button ui-button-primary" href={fallback} target="_blank" rel="noreferrer">مشاهده در منبع اصلی</a>}
        {!hasPlayableVideo && !fallback && <div className="video-unavailable">فایل یا نشانی قابل پخش برای این ویدئو ثبت نشده است.</div>}
      </div>
    </article>
  </FeaturePage>
}
