import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthProvider'
import { mediaUrl } from '../api/helpers'
import { formatWalletDisplay, formatDate } from '../utils/formatters'
import activityApi from '../api/activity.api'
import accountsApi from '../api/accounts.api'
import { collectionOf } from '../hooks/useRemoteList'

const roles = { SUPER_ADMIN: 'مدیر ارشد پلتفرم', ADMIN: 'مدیر سیستم', TRADER: 'تحلیل‌گر بازار', EMPLOYEE: 'کارشناس محتوا', USER: 'کاربر سوکانکس' }
const number = (value) => Number(value || 0).toLocaleString('fa-IR')
const signalArtwork = (item, index) => mediaUrl(item.image) || ['/brand/crypto-hero.webp', '/brand/trading-platform.webp', '/brand/network.png'][index % 3]
const modules = [
  ['signals', 'سیگنال‌ها', 'رصد فرصت‌های منتخب بازار', '/signals', '↗'], ['academy', 'آکادمی', 'یادگیری ساختاریافته و حرفه‌ای', '/academy', '◇'],
  ['articles', 'تحلیل‌ها', 'دانش و دیدگاه تازه بازار', '/articles', '▤'], ['videos', 'رسانه', 'ویدیوهای آموزشی تخصصی', '/videos', '▷'],
  ['chat_rooms', 'جامعه', 'تعامل با معامله‌گران', '/chat', '◌'], ['live_events', 'رویداد زنده', 'تحلیل و آموزش هم‌زمان', '/live', '◉'],
]
export default function DashboardPage() {
  const { user, dashboard, capabilities } = useAuth()
  const [activities,setActivities]=useState([]),[badges,setBadges]=useState([])
  useEffect(()=>{activityApi.recent().then(({data})=>setActivities(collectionOf(data).slice(0,4))).catch(()=>{});accountsApi.myBadges().then(({data})=>setBadges(collectionOf(data).slice(0,3))).catch(()=>{})},[])
  if (!dashboard) return <div className="page"><div className="loading-state">در حال آماده‌سازی فضای اختصاصی شما…</div></div>
  const stats = dashboard.stats || {}; const signals = dashboard.recent_signals || []; const notifications = dashboard.recent_notifications || []; const articles = dashboard.recent_articles || []; const lives = dashboard.upcoming_live_events || []
  const profileFields = [user?.first_name, user?.last_name, user?.email, user?.phone, user?.avatar].filter(Boolean).length
  const completeness = Math.round((profileFields / 5) * 100)
  const activeCapabilities = Object.values(capabilities || {}).filter(Boolean).length
  return <div className="page dashboard-page dashboard-v2">
    <section className="command-hero">
      <div className="hero-grid-lines" /><div className="hero-glow" /><div className="hero-copy"><span className="hero-kicker"><i /> مرکز فرمان مالی شما</span><h1>سلام {user?.first_name || user?.username}<br /><em>امروز هوشمندتر تصمیم بگیرید.</em></h1><p>سیگنال، دانش و ابزارهای حرفه‌ای بازار در یک فضای یکپارچه و شخصی‌سازی‌شده.</p><div className="hero-actions"><Link to="/signals" className="gold-action">مشاهده فرصت‌های بازار <b>←</b></Link><Link to="/academy">ادامه مسیر یادگیری</Link></div><div className="hero-trust-row"><span><b>●</b> داده‌های به‌روز</span><span><b>◆</b> دسترسی سطح {user?.access_level || 1}</span><span><b>✓</b> حساب {user?.is_verified ? 'تأییدشده' : 'در انتظار تأیید'}</span></div></div>
      <aside className="hero-account-card"><div className="account-card-shine" /><div className="account-identity">{user?.avatar ? <img src={mediaUrl(user.avatar)} alt="" /> : <span>{user?.first_name?.[0] || user?.username?.[0]}</span>}<div><small>SOKANEX MEMBER</small><b>{user?.first_name} {user?.last_name}</b><em>@{user?.username}</em></div><i>{user?.is_verified ? '✓' : '!'}</i></div><div className="level-visual"><div><span style={{ '--level-progress': `${(user?.access_level || 1) * 20}%` }}><b>{user?.access_level || 1}</b></span></div><section><small>سطح دسترسی</small><strong>{roles[user?.role] || user?.role}</strong><p>{activeCapabilities.toLocaleString('fa-IR')} قابلیت فعال</p></section></div><div className="member-meta"><span><small>عضویت از</small><b>{formatDate(user?.created_at) || '—'}</b></span><span><small>تکمیل پروفایل</small><b>{completeness.toLocaleString('fa-IR')}٪</b></span></div><Link to="/profile">مدیریت حساب کاربری ←</Link></aside>
    </section>

    <div className="dashboard-section-head"><div><span>فضای کاری</span><h2>ابزارهای حرفه‌ای شما</h2></div><p>دسترسی سریع به تمام بخش‌های اکوسیستم</p></div>
    <section className="module-grid">{modules.map(([key, title, description, href, icon], index) => <Link to={href} className={`module-card module-${index + 1}`} key={key}><span className="module-index">0{index + 1}</span><div className="module-icon">{icon}</div><strong>{number(stats[key])}</strong><h3>{title}</h3><p>{description}</p><b>ورود به بخش <i>←</i></b></Link>)}</section>

    <section className="intelligence-grid">
      <div className="signal-showcase panel-dark"><div className="panel-title"><div><span>MARKET INTELLIGENCE</span><h2>آخرین سیگنال‌های بازار</h2></div><Link to="/signals">مشاهده همه</Link></div><div className="featured-signals">{signals.slice(0, 2).map((item, index) => <Link to={`/signals/${item.id}`} className="featured-signal" key={item.id}><div className="signal-image"><img src={signalArtwork(item, index)} alt={item.title} /><span className={item.direction === 'buy' ? 'positive' : 'negative'}>{item.direction === 'buy' ? 'روند صعودی' : 'روند نزولی'}</span><i>{item.symbol}</i></div><div className="signal-card-copy"><small>{item.market || 'MARKET'} · {item.trader || 'SOKANEX'}</small><h3>{item.title}</h3><div><span><small>ورود</small><b>{item.entry_price || '—'}</b></span><span><small>هدف</small><b>{item.take_profit || '—'}</b></span><strong>مشاهده تحلیل ←</strong></div></div></Link>)}</div></div>
      <aside className="insight-column">
        <section className="wallet-luxury"><div className="wallet-orbit" /><span>دارایی قابل مشاهده</span><h2>{formatWalletDisplay(stats.wallet_balance)} <small>{stats.wallet_currency || 'USDT'}</small></h2><div className="wallet-mini-chart"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><footer><small>کیف پول امن سوکانکس</small><Link to="/wallet">جزئیات تراکنش‌ها ←</Link></footer></section>
        <section className="next-live"><div><span className="live-pulse" /><small>رویداد پیش رو</small></div>{lives[0] ? <><h3>{lives[0].title}</h3><p>{formatDate(lives[0].starts_at)} · {lives[0].host || 'تیم سوکانکس'}</p><Link to={`/live/${lives[0].slug}`}>مشاهده رویداد</Link></> : <><h3>رویدادی ثبت نشده</h3><p>برنامه رویدادهای بعدی به‌زودی اعلام می‌شود.</p></>}</section>
      </aside>
    </section>

    <section className="knowledge-notice-grid">
      <div className="knowledge-panel panel-dark"><div className="panel-title"><div><span>EDITOR'S CHOICE</span><h2>دانش منتخب برای شما</h2></div><Link to="/articles">همه تحلیل‌ها</Link></div><div className="knowledge-list">{articles.slice(0, 3).map((item, index) => <Link to={`/articles/${item.slug}`} key={item.id}><span>0{index + 1}</span>{item.cover_image && <img src={mediaUrl(item.cover_image)} alt="" />}<div><small>{formatDate(item.published_at || item.created_at)}</small><h3>{item.title}</h3><p>{item.summary}</p></div><b>←</b></Link>)}</div></div>
      <aside className="notice-panel panel-dark"><div className="panel-title"><div><span>NOTIFICATIONS</span><h2>تازه‌ترین اعلان‌ها</h2></div><Link to="/notifications">{number(stats.unread_notifications)} خوانده‌نشده</Link></div><div>{notifications.slice(0, 4).map((item) => <Link to={`/notifications/${item.id}`} key={item.id}><span className={!item.is_read ? 'unread-dot' : ''} /><div><b>{item.title}</b><p>{item.message}</p><small>{formatDate(item.created_at)}</small></div></Link>)}</div></aside>
    </section>
    <section className="dashboard-personal-grid"><div className="recent-activity-widget panel-dark"><header><div><small>RECENT ACTIVITY</small><h2>فعالیت‌های اخیر</h2></div><Link to="/activity">مشاهده ۲۵ فعالیت</Link></header>{activities.map(item=><article key={item.id}><span>⌁</span><div><b>{item.title}</b><p>{item.description||item.activity_type}</p></div><small>{formatDate(item.created_at)}</small></article>)}</div><div className="dashboard-badges panel-dark"><header><div><small>ACHIEVEMENTS</small><h2>دستاوردهای شما</h2></div><Link to="/badges">همه نشان‌ها</Link></header><div>{badges.map(item=><article key={item.id}>{item.badge?.icon?<img src={mediaUrl(item.badge.icon)} alt=""/>:<span>◆</span>}<b>{item.badge?.name}</b></article>)}</div></div></section>
  </div>
}
