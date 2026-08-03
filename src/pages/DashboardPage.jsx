import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import { mediaUrl } from '../api/helpers'
import { formatDate } from '../utils/formatters'

const shortcuts = [
  ['آموزش', 'مسیر صفر تا صد آموزش', '/academy', '◇'], ['سیگنال', 'مشاهده سیگنال روزانه', '/signals', '↗'],
  ['تحلیل', 'تحلیل و اخبار روزانه', '/articles', '⌁'], ['لایو ترید', 'شرکت در لایو ترید', '/live', '◉'],
  ['کلاب VIP', 'خدمات ویژه اعضا', '/upgrade', '♛'], ['پشتیبانی', 'گفت‌وگو با پشتیبانی', '/chat/support', '◌'],
]
const markets = [
  ['EUR/USD', '1.0857', '+0.45%', '12,27 24,22 36,25 49,15 62,20 75,9 88,12 104,4'],
  ['GBP/USD', '1.2623', '+0.28%', '12,25 25,29 38,19 50,22 63,12 76,17 90,8 104,11'],
  ['USD/JPY', '147.82', '+0.19%', '12,28 25,21 38,23 50,14 64,18 76,10 90,13 104,5'],
  ['XAU/USD', '2,338.45', '-0.32%', '12,9 25,14 38,12 50,20 64,17 77,27 90,22 104,30'],
  ['AUD/USD', '0.6541', '+0.17%', '12,27 25,25 38,17 51,21 64,12 77,15 90,7 104,10'],
]

export default function DashboardPage() {
  const { user, dashboard } = useAuth()
  const [marketIndex, setMarketIndex] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setMarketIndex((index) => (index + 1) % markets.length), 3200)
    return () => window.clearInterval(timer)
  }, [])
  if (!dashboard) return <div className="page"><div className="dashboard-loader"><i /></div></div>
  const stats = dashboard.stats || {}; const signals = dashboard.recent_signals || []; const notifications = dashboard.recent_notifications || []; const articles = dashboard.recent_articles || []; const videos = dashboard.recent_videos || []; const brokers = dashboard.recent_brokers || []
  const profileFields = [user?.first_name, user?.last_name, user?.phone, user?.avatar, user?.is_verified].filter(Boolean).length
  const completeness = Math.round((profileFields / 5) * 100)
  const displayName = [user?.first_name, user?.last_name].filter(Boolean).join(' ') || user?.username
  return <div className="page dashboard-page dashboard-light" dir="rtl">
    <section className="dashboard-greeting"><div className="greeting-avatar">{user?.avatar ? <img src={mediaUrl(user.avatar)} alt={displayName} /> : <span>{displayName?.[0]}</span>}</div><div><small>سلام {displayName}</small><h1>به سوکانکس خوش آمدی</h1><p>همه‌چیز برای کسب درآمد روزانه آماده است.</p></div><Link to="/profile" className="complete-account-button">تکمیل حساب <b>←</b></Link></section>
    {completeness < 100 && <Link to="/profile" className="onboarding-callout"><span>{completeness.toLocaleString('fa-IR')}٪</span><div><b>ثبت‌نام خود را تکمیل کنید</b><p>اطلاعات هویتی و پروفایل سرمایه‌گذاری را کامل کنید تا تجربه دقیق‌تری داشته باشید.</p></div><strong>تکمیل اطلاعات ←</strong></Link>}
    <header className="compact-section-title"><div><small>QUICK ACCESS</small><h2>دسترسی سریع</h2></div></header>
    <section className="dashboard-shortcuts">{shortcuts.map(([title, subtitle, href, icon]) => <Link to={href} key={title}><span aria-hidden="true">{icon}</span><b>{title}</b><small>{subtitle}</small></Link>)}</section>
    <section className="market-strip"><header><div><small>FOREX WATCH</small><h2>نمای بازار</h2></div><em>داده نمایشی</em></header><div className="market-carousel">{markets.map(([symbol, price, change, points], index) => <article className={`${change.startsWith('-') ? 'down' : ''} ${index === marketIndex ? 'market-active' : ''}`} key={symbol}><span>{symbol}</span><b>{price}</b><small>{change}</small><svg viewBox="0 0 116 36" preserveAspectRatio="none"><polyline points={points} /></svg></article>)}</div><div className="market-dots" aria-hidden="true">{markets.map((market, index) => <i className={index === marketIndex ? 'active' : ''} key={market[0]} />)}</div></section>
    <section className="dashboard-content-grid">
      <article className="compact-dashboard-panel signals"><header><div><small>DAILY SIGNALS</small><h2>سیگنال‌های روزانه</h2></div><Link to="/signals">مشاهده همه</Link></header><div>{signals.slice(0, 3).map((item) => <Link to={`/signals/${item.id}`} key={item.id}>{item.image && <img src={mediaUrl(item.image)} alt="" />}<div><b>{item.symbol || item.title}</b><small>{item.market || 'بازار مالی'} · {formatDate(item.created_at)}</small></div><span className={String(item.direction).toLowerCase() === 'sell' ? 'sell' : 'buy'}>{String(item.direction).toLowerCase() === 'sell' ? 'فروش' : 'مشاهده'}</span></Link>)}</div>{!signals.length && <p className="compact-empty">سیگنال تازه‌ای ثبت نشده است.</p>}</article>
      <article className="compact-dashboard-panel articles"><header><div><small>INSIGHTS</small><h2>مقالات</h2></div><Link to="/articles">همه مقالات</Link></header><div>{articles.slice(0, 3).map((item) => <Link to={`/articles/${item.slug}`} key={item.id}>{item.cover_image && <img src={mediaUrl(item.cover_image)} alt="" />}<div><b>{item.title}</b><small>{item.summary || formatDate(item.created_at)}</small></div></Link>)}</div>{!articles.length && <p className="compact-empty">مقاله تازه‌ای منتشر نشده است.</p>}</article>
      <article className="compact-dashboard-panel notices"><header><div><small>NOTIFICATIONS</small><h2>تازه‌ترین اعلان‌ها</h2></div><Link to="/notifications">{Number(stats.unread_notifications || 0).toLocaleString('fa-IR')} خوانده‌نشده</Link></header><div>{notifications.slice(0, 3).map((item) => <Link to={`/notifications/${item.id}`} key={item.id}><i className={item.is_read ? '' : 'unread'} /><div><b>{item.title}</b><small>{item.message}</small></div></Link>)}</div>{!notifications.length && <p className="compact-empty">اعلان تازه‌ای ندارید.</p>}</article>
      <article className="compact-dashboard-panel media-mini"><header><div><small>RECENT VIDEOS</small><h2>ویدئوهای اخیر</h2></div><Link to="/videos">مشاهده همه</Link></header><div>{videos.slice(0,2).map(item=><Link to={`/videos/${item.slug}`} key={item.id}>{item.thumbnail&&<img src={mediaUrl(item.thumbnail)} alt=""/>}<div><b>{item.title}</b><small>{item.summary||item.description||'ویدئوی آموزشی'}</small></div></Link>)}</div>{!videos.length&&<p className="compact-empty">ویدئوی تازه‌ای منتشر نشده است.</p>}</article>
      <article className="compact-dashboard-panel media-mini"><header><div><small>RECENT BROKERS</small><h2>بروکرهای اخیر</h2></div><Link to="/brokers">مشاهده همه</Link></header><div>{brokers.slice(0,2).map(item=><Link to={`/brokers/${item.slug}`} key={item.id}>{item.logo&&<img src={mediaUrl(item.logo)} alt=""/>}<div><b>{item.name}</b><small>{item.short_description||item.description||'معرفی بروکر'}</small></div></Link>)}</div>{!brokers.length&&<p className="compact-empty">بروکر تازه‌ای ثبت نشده است.</p>}</article>
    </section>
  </div>
}
