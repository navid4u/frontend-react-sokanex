import { Link } from 'react-router-dom'
import academyApi from '../api/academy.api'
import { mediaUrl } from '../api/helpers'
import useRemoteList from '../hooks/useRemoteList'
import PageHeader from '../components/PageHeader'
import { contentAuthorName } from '../utils/userDisplay'

export default function AcademyPage() {
  const { items, loading, error } = useRemoteList(() => academyApi.list(), [])
  return <div className="page">
    <PageHeader eyebrow="مرکز یادگیری" title="آکادمی سوکانکس" description="دوره‌های تخصصی متناسب با سطح دسترسی شما" />
    {loading ? <div className="loading-state">در حال دریافت دوره‌ها…</div> : error ? <div className="empty-state">{error}</div> :
      <div className="academy-grid">{items.map((course) => <Link className="course-card" to={`/academy/${course.slug}`} key={course.id}>
        <div className="course-cover">{course.cover_image ? <img src={mediaUrl(course.cover_image)} alt="" /> : <img src="/brand/trading-platform.webp" alt="" />}<span>سطح‌های {course.allowed_levels?.join('، ')}</span></div>
        <div className="course-body"><small>{contentAuthorName(course,'مدرس آکادمی')} · {course.sessions_count || 0} جلسه</small><h2>{course.title}</h2><p>{course.description || 'آموزش تخصصی بازارهای مالی و معامله‌گری.'}</p><strong>مشاهده دوره <b>←</b></strong></div>
      </Link>)}</div>}
  </div>
}
