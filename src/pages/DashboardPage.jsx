import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import { mediaUrl } from '../api/helpers'
import { formatDate } from '../utils/formatters'
import LivePriceWidget from '../components/LivePriceWidget'
import TradingViewMarket from '../components/TradingViewMarket'
import ProductIcon from '../components/ProductIcon'
import FinancialNewsFeed from '../components/FinancialNewsFeed'

const shortcuts = [
  ['آموزش', 'مسیر صفر تا صد آموزش', '/academy', 'academy'], ['سیگنال', 'سیگنال‌های روزانه', '/signals', 'signal'],
  ['لایو ترید', 'همراهی با معامله زنده', '/live', 'live'], ['اخبار روزانه', 'رویدادها و تقویم اقتصادی', '/economic-calendar', 'news'],
  ['تحلیل داخلی', 'دلار، طلا، بورس، مسکن', '/internal-analysis', 'chart'], ['پشتیبانی', 'گفت‌وگوی زنده با پشتیبان', '/chat/support', 'support'],
  ['اتصال بروکر', 'مدیریت حساب معاملاتی', '/broker-connection', 'broker'],
]

export default function DashboardPage() {
  const { user, dashboard } = useAuth()
  if (!dashboard) return <div className="page"><div className="dashboard-loader"><i /></div></div>
  const stats = dashboard.stats || {}; const signals = dashboard.recent_signals || []; const notifications = dashboard.recent_notifications || []; const articles = dashboard.recent_articles || []; const videos = dashboard.recent_videos || []; const brokers = dashboard.recent_brokers || []
  const profileFields = [user?.first_name, user?.last_name, user?.phone, user?.avatar, user?.is_verified].filter(Boolean).length
  const completeness = Math.round((profileFields / 5) * 100)
  const displayName = [user?.first_name, user?.last_name].filter(Boolean).join(' ') || user?.username
  const finance = dashboard.finance || dashboard.balance || {}; const balance = Number(finance.balance || finance.total_balance || 0); const equity = Number(finance.equity || 0); const connected = Boolean(finance.connected || finance.broker_connected)
  const chartPoints = Array.isArray(finance.chart) && finance.chart.length ? finance.chart : [0,0,0,0,0,0,0]; const maxPoint = Math.max(...chartPoints.map(Number), 1)
  const spark = chartPoints.map((point, index) => `${(index / Math.max(chartPoints.length - 1, 1)) * 100},${34 - (Number(point) / maxPoint) * 28}`).join(' ')
  return <div className="page dashboard-page dashboard-light" dir="rtl">
    <section className="dashboard-hero-v2"><div className="dashboard-greeting"><div className="greeting-avatar">{user?.avatar ? <img src={mediaUrl(user.avatar)} alt={displayName} /> : <span>{displayName?.[0]}</span>}</div><div><small>سلام {displayName}، خوش آمدی</small><h1>مرکز هوش مالی تو</h1><p>آموزش، تحلیل و تصمیم‌گیری حرفه‌ای در یک تجربه یکپارچه.</p></div><Link to="/profile" className="complete-account-button">تکمیل حساب <b>←</b></Link></div>
      <article className={`balance-card ${connected ? 'connected' : 'disconnected'}`}><header><div><small>موجودی کل</small><b>{balance.toLocaleString('fa-IR')} <i>{finance.currency || 'USD'}</i></b></div><span>{connected ? 'متصل' : 'بدون اتصال'}</span></header><div className="balance-chart"><svg viewBox="0 0 100 38" preserveAspectRatio="none"><defs><linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1784ff" stopOpacity=".32"/><stop offset="1" stopColor="#1784ff" stopOpacity="0"/></linearGradient></defs><polyline points={spark}/><polygon points={`0,38 ${spark} 100,38`} /></svg></div><footer><span>Equity <b>{equity.toLocaleString('fa-IR')} {finance.currency || 'USD'}</b></span>{!connected && <Link to="/broker-connection">اتصال حساب بروکر</Link>}</footer></article></section>
    {completeness < 100 && <Link to="/profile" className="onboarding-callout"><span>{completeness.toLocaleString('fa-IR')}٪</span><div><b>ثبت‌نام خود را تکمیل کنید</b><p>اطلاعات هویتی و پروفایل سرمایه‌گذاری را کامل کنید.</p></div><strong>تکمیل اطلاعات ←</strong></Link>}
    <header className="compact-section-title"><div><small>QUICK ACCESS</small><h2>دسترسی سریع</h2></div></header>
    <section className="dashboard-shortcuts">{shortcuts.map(([title, subtitle, href, icon]) => href === '/chat/support' ? <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('sokanex:support-open'))} key={title}><span><ProductIcon name={icon}/></span><b>{title}</b><small>{subtitle}</small></button> : <Link to={href} key={title}><span><ProductIcon name={icon}/></span><b>{title}</b><small>{subtitle}</small></Link>)}</section>
    <LivePriceWidget/><FinancialNewsFeed compact/><TradingViewMarket/>
    <section className="dashboard-content-grid">
      <article className="compact-dashboard-panel signals"><header><div><small>DAILY SIGNALS</small><h2>سیگنال‌های روزانه</h2></div><Link to="/signals">مشاهده همه</Link></header><div>{signals.slice(0, 3).map((item) => <Link to={`/signals/${item.id}`} key={item.id}>{item.image && <img src={mediaUrl(item.image)} alt="" />}<div><b>{item.symbol || item.title}</b><small>{item.market || 'بازار مالی'} · {formatDate(item.created_at)}</small></div><span className={String(item.direction).toLowerCase() === 'sell' ? 'sell' : 'buy'}>مشاهده</span></Link>)}</div>{!signals.length && <p className="compact-empty">سیگنال تازه‌ای ثبت نشده است.</p>}</article>
      <article className="compact-dashboard-panel articles"><header><div><small>INSIGHTS</small><h2>مقالات</h2></div><Link to="/articles">همه مقالات</Link></header><div>{articles.slice(0, 3).map((item) => <Link to={`/articles/${item.slug}`} key={item.id}>{item.cover_image && <img src={mediaUrl(item.cover_image)} alt="" />}<div><b>{item.title}</b><small>{item.summary || formatDate(item.created_at)}</small></div></Link>)}</div>{!articles.length && <p className="compact-empty">مقاله تازه‌ای منتشر نشده است.</p>}</article>
      <article className="compact-dashboard-panel notices"><header><div><small>NOTIFICATIONS</small><h2>تازه‌ترین اعلان‌ها</h2></div><Link to="/notifications">{Number(stats.unread_notifications || 0).toLocaleString('fa-IR')} خوانده‌نشده</Link></header><div>{notifications.slice(0, 3).map((item) => <Link to={`/notifications/${item.id}`} key={item.id}><i className={item.is_read ? '' : 'unread'} /><div><b>{item.title}</b><small>{item.message}</small></div></Link>)}</div>{!notifications.length && <p className="compact-empty">اعلان تازه‌ای ندارید.</p>}</article>
      <article className="compact-dashboard-panel media-mini"><header><div><small>RECENT VIDEOS</small><h2>ویدئوهای اخیر</h2></div><Link to="/videos">مشاهده همه</Link></header><div>{videos.slice(0,2).map(item=><Link to={`/videos/${item.slug}`} key={item.id}>{item.thumbnail&&<img src={mediaUrl(item.thumbnail)} alt=""/>}<div><b>{item.title}</b><small>{item.summary||item.description||'ویدئوی آموزشی'}</small></div></Link>)}</div>{!videos.length&&<p className="compact-empty">ویدئوی تازه‌ای منتشر نشده است.</p>}</article>
      <article className="compact-dashboard-panel media-mini"><header><div><small>RECENT BROKERS</small><h2>بروکرهای اخیر</h2></div><Link to="/brokers">مشاهده همه</Link></header><div>{brokers.slice(0,2).map(item=><Link to={`/brokers/${item.slug}`} key={item.id}>{item.logo&&<img src={mediaUrl(item.logo)} alt=""/>}<div><b>{item.name}</b><small>{item.short_description||item.description||'معرفی بروکر'}</small></div></Link>)}</div>{!brokers.length&&<p className="compact-empty">بروکر تازه‌ای ثبت نشده است.</p>}</article>
    </section>
  </div>
}
