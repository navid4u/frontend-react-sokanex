import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import academyApi from '../api/academy.api'
import { mediaUrl } from '../api/helpers'
import { collectionOf } from '../hooks/useRemoteList'
import { useAuth } from '../auth/AuthProvider'

export default function CourseDetailPage() {
  const { slug } = useParams()
  const { can } = useAuth()
  const [course, setCourse] = useState(null)
  const [sessions, setSessions] = useState([])
  const [active, setActive] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    Promise.all([academyApi.get(slug), academyApi.sessions(slug)]).then(([courseResponse, sessionResponse]) => {
      const nextCourse = courseResponse.data?.data || courseResponse.data
      const nextSessions = collectionOf(sessionResponse.data)
      setCourse(nextCourse); setSessions(nextSessions); setActive(nextSessions[0] || null)
    }).catch(() => setError('دریافت محتوای دوره انجام نشد.'))
  }, [slug])
  if (error) return <div className="page"><div className="empty-state">{error}</div></div>
  if (!course) return <div className="page"><div className="loading-state">در حال بارگذاری دوره…</div></div>
  return <div className="page course-detail">
    <div className="course-hero">
      <div><Link to="/academy">آکادمی</Link><span> / {course.title}</span><h1>{course.title}</h1><p>{course.description}</p><div className="course-meta"><span>{course.instructor}</span><span>{sessions.length} جلسه</span><span>سطح‌های {course.allowed_levels?.join('، ')}</span></div></div>
      {course.cover_image && <img src={mediaUrl(course.cover_image)} alt={course.title} />}
      {can('can_teach_academy') && <Link className="course-manage-link" to={`/admin/academy/${course.slug}/sessions`}>مدیریت جلسات</Link>}
    </div>
    <div className="course-layout">
      <aside className="session-list"><h2>سرفصل دوره</h2>{sessions.map((item, index) => <button className={active?.id === item.id ? 'active' : ''} onClick={() => setActive(item)} key={item.id}><b>{index + 1}</b><span>{item.title}<small>جلسه {item.order}</small></span></button>)}</aside>
      <article className="lesson-panel">{active ? <><span className="lesson-index">جلسه {active.order}</span><h2>{active.title}</h2>{active.video_url && <div className="video-frame"><iframe src={active.video_url} title={active.title} allowFullScreen /></div>}{active.image && <img className="lesson-image" src={mediaUrl(active.image)} alt="" />}<div className="prose">{active.text}</div></> : <div className="empty-state">جلسه‌ای منتشر نشده است.</div>}</article>
    </div>
  </div>
}
