import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import notificationsApi from '../api/notifications.api'
import { mediaUrl } from '../api/helpers'
import { applyTheme } from '../theme/ThemeProvider'
import SupportChatPopup from './SupportChatPopup'
import ProductIcon from './ProductIcon'

const Icon = ({ name }) => {
  const paths = {
    home: 'M3 11.5 12 4l9 7.5M5.5 10v10h13V10M9 20v-6h6v6', signal: 'M4 16l5-5 4 4 7-8M15 7h5v5',
    article: 'M6 3h9l4 4v14H6zM14 3v5h5M9 12h6M9 16h6', video: 'M4 6h16v12H4zM10 10l5 2-5 2z',
    academy: 'M3 8l9-5 9 5-9 5zM6 10v6c3 3 9 3 12 0v-6M21 9v7', broker: 'M4 20V9l8-5 8 5v11M8 20v-7h8v7',
    wallet: 'M3 7h16v13H3zM3 7l3-3h11l2 3M15 12h6v4h-6z', chat: 'M4 4h16v12H9l-5 4z',
    live: 'M8 8a6 6 0 0 0 0 8M5 5a10 10 0 0 0 0 14M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14M12 10v4',
    bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0',
    menu: 'M4 7h16M4 12h16M4 17h16', close: 'M5 5l14 14M19 5 5 19', moon: 'M20 15a8 8 0 0 1-11-11 8 8 0 1 0 11 11',
    settings: 'M14.7 6.3a4.1 4.1 0 0 0-5 5L3.5 17.5a2.1 2.1 0 0 0 3 3l6.2-6.2a4.1 4.1 0 0 0 5-5l-2.6 2.6-3-3z',
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name] || paths.home} /></svg>
}

const mainNav = [
  ['dashboard', 'خانه', 'home', 'نمای کلی و شخصی‌سازی‌شده'], ['academy', 'آموزش', 'academy', 'مسیر رشد حرفه‌ای'], ['signals', 'سیگنال‌ها', 'signal', 'فرصت‌های منتخب بازار'], ['live', 'لایو ترید', 'live', 'معامله و آموزش زنده'], ['economic-calendar', 'اخبار روزانه', 'article', 'تقویم رویدادهای اقتصادی'], ['internal-analysis', 'تحلیل داخلی', 'signal', 'دلار، طلا، بورس، مسکن'], ['chat/support', 'پشتیبانی', 'chat', 'گفت‌وگو با پشتیبان'], ['broker-connection', 'اتصال بروکر', 'broker', 'مدیریت حساب معاملاتی'],
  ['articles', 'مقالات', 'article', 'دانش و دیدگاه بازار'], ['videos', 'ویدیوها', 'video', 'آموزش‌های تصویری'], ['chat', 'شبکه اجتماعی', 'chat', 'جامعه تخصصی معامله‌گران'], ['assistant', 'دستیار هوشمند', 'academy', 'به‌زودی در سوکانکس'], ['wallet', 'کیف پول', 'wallet', 'به‌زودی در سوکانکس'], ['help', 'مرکز راهنما', 'settings', 'پاسخ به پرسش‌های شما'],
]
const routeNames = { dashboard: 'خانه', signals: 'سیگنال‌ها', assistant: 'دستیار هوشمند', academy: 'آموزش', articles: 'اخبار و تحلیل‌ها', videos: 'ویدیوها', brokers: 'بروکرها', wallet: 'کیف پول', chat: 'گفت‌وگو', help: 'مرکز راهنما', live: 'پخش زنده', notifications: 'اعلان‌ها', profile: 'حساب کاربری', settings: 'تنظیمات', upgrade: 'ارتقای حساب', admin: 'مدیریت' }

export default function AppLayout() {
  const { user, logout, can } = useAuth()
  const [unread, setUnread] = useState(0); const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('sokanex-theme') || 'light')
  const navigate = useNavigate(); const location = useLocation()
  useEffect(() => { notificationsApi.unreadCount().then(({ data }) => { const value = data?.data || data; setUnread(value?.count ?? value?.unread_count ?? 0) }).catch(() => {}) }, [location.pathname])
  const toggleTheme = () => {
    const nextTheme = document.documentElement.classList.contains('dark') ? 'light' : 'dark'
    localStorage.setItem('sokanex-theme', nextTheme)
    setTheme(nextTheme)
    applyTheme(nextTheme)
  }
  const managementAccess = useMemo(() => [
    [can('can_submit_signals'), 'my-signals', 'سیگنال‌های من'], [can('can_review_signals'), 'admin/signals/pending', 'بررسی سیگنال‌ها'],
    [can('can_teach_academy'), 'admin/academy', 'مدیریت آکادمی'], [can('can_manage_content'), 'admin/articles', 'مدیریت مقالات'],
    [can('can_manage_content'), 'admin/videos', 'مدیریت ویدیوها'], [can('can_manage_content'), 'admin/live', 'مدیریت پخش زنده'],
    [can('can_manage_content'), 'admin/brokers', 'مدیریت بروکرها'], [can('can_manage_content'), 'admin/chat', 'مدیریت گفت‌وگوها'],
    [can('can_manage_content'), 'admin/notifications', 'مدیریت اعلان‌ها'], [can('can_manage_users'), 'admin/upgrade-requests', 'درخواست‌های ارتقا'],
    [can('can_manage_users'), 'admin/users', 'مدیریت کاربران'], [can('can_manage_roles'), 'admin/roles', 'نقش‌های سفارشی'], [can('can_manage_users'), 'admin/badges', 'مدیریت نشان‌ها'],
  ].filter(([visible]) => visible), [can])
  const management = managementAccess.length ? [[true, 'admin', 'پنل مدیریت']] : []
  const crumbs = location.pathname.split('/').filter(Boolean)
  const crumbLabel = (crumb, index) => {
    if (routeNames[crumb]) return routeNames[crumb]
    if (index === crumbs.length - 1 && crumbs[0] === 'academy') return 'جزئیات دوره'
    if (index === crumbs.length - 1 && crumbs[0] === 'signals') return 'جزئیات سیگنال'
    if (index === crumbs.length - 1 && crumbs[0] === 'articles') return 'جزئیات مقاله'
    if (index === crumbs.length - 1 && crumbs[0] === 'videos') return 'جزئیات ویدیو'
    return 'جزئیات'
  }
  const sidebar = <><div className="sidebar-aura" /><Link to="/dashboard" className="sidebar-logo"><img src="/brand/logo-dark.png" alt="Sokanex" /><span><i /> FINANCIAL INTELLIGENCE</span></Link><div className="sidebar-content"><p className="nav-label"><span>فضای اختصاصی</span><b>01</b></p><nav>{mainNav.map(([path, label, icon, hint]) => path === 'chat/support' ? <button type="button" className="sidebar-support-trigger" key={path} onClick={() => window.dispatchEvent(new CustomEvent('sokanex:support-open'))}><Icon name={icon}/><span><b>{label}</b><small>{hint}</small></span><i>←</i></button> : <NavLink key={path} to={`/${path}`}><Icon name={icon} /><span><b>{label}</b><small>{hint}</small></span><i>←</i></NavLink>)}</nav><NavLink className="settings-nav-link" to="/settings"><Icon name="settings" /><span><b>تنظیمات اپ</b><small>شخصی‌سازی تجربه کاربری</small></span><i>←</i></NavLink>{management.length > 0 && <><p className="nav-label management-label"><span>کنترل و مدیریت</span><b>02</b></p><nav className="management-nav">{management.map(([, path, label]) => <NavLink key={path} to={`/${path}`}><Icon name="settings" /><span><b>{label}</b></span><i>←</i></NavLink>)}</nav></>}</div><div className="sidebar-account"><Link to="/upgrade" className="premium-cta"><span><ProductIcon name="crown" size={20}/></span><div><b>ارتقای حساب</b><small>باز کردن قابلیت‌های حرفه‌ای</small></div><i>←</i></Link><Link to="/profile" className="user-mini">{user?.avatar ? <img src={mediaUrl(user.avatar)} alt="" /> : <span>{user?.first_name?.[0] || user?.username?.[0] || 'ک'}</span>}<div><b>{user?.first_name || user?.username}</b><small>{user?.is_verified ? 'حساب تأییدشده' : `سطح ${user?.access_level || 1}`}</small></div><em>•••</em></Link><button onClick={() => { logout(); navigate('/login') }}>خروج امن از حساب</button></div></>
  return <main className="app-frame" dir="rtl">
    <aside className="desktop-sidebar">{sidebar}</aside>
    <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}><button className="drawer-backdrop" onClick={() => setMenuOpen(false)} aria-label="بستن منو" /><aside onClick={(event) => { if (event.target.closest('a')) setMenuOpen(false) }}>{sidebar}</aside></div>
    <section className="main-stage">
      <header className="premium-header">
        <button className="hamburger" onClick={() => setMenuOpen(true)} aria-label="باز کردن منو"><Icon name="menu" /></button>
        <div className="breadcrumbs"><Link to="/dashboard">صفحه اصلی</Link>{crumbs.map((crumb, index) => <span key={`${crumb}-${index}`}>‹ {index === crumbs.length - 1 ? <b>{crumbLabel(crumb, index)}</b> : <Link to={`/${crumbs.slice(0, index + 1).join('/')}`}>{crumbLabel(crumb, index)}</Link>}</span>)}</div>
        <Link to="/dashboard" className="mobile-logo"><img src="/brand/logo-dark.png" alt="سوکانکس" /></Link>
        <div className="header-actions"><button type="button" className="header-theme-toggle" onClick={toggleTheme} aria-label={theme === 'dark' ? 'فعال‌کردن حالت روشن' : 'فعال‌کردن حالت تاریک'} title={theme === 'dark' ? 'حالت روشن' : 'حالت تاریک'}><Icon name="moon" /></button><Link to="/notifications" className="header-bell" aria-label="اعلان‌ها"><Icon name="bell" />{unread > 0 && <i>{unread > 99 ? '۹۹+' : unread.toLocaleString('fa-IR')}</i>}</Link></div>
      </header>
      <div className="route-stage" key={location.pathname}><Outlet />{location.pathname !== '/dashboard' && <Link className="route-back-button" to={location.pathname.startsWith('/admin') && location.pathname !== '/admin' ? '/admin' : '/dashboard'}>← {location.pathname.startsWith('/admin') && location.pathname !== '/admin' ? 'بازگشت به پنل مدیریت' : 'بازگشت به داشبورد'}</Link>}</div>
    </section>
    <nav className="mobile-bottom-nav"><NavLink to="/dashboard"><Icon name="home" /><span>خانه</span></NavLink><NavLink to="/signals"><Icon name="signal" /><span>بازارها</span></NavLink><NavLink to="/assistant"><Icon name="academy" /><span>معامله</span></NavLink><NavLink to="/academy"><Icon name="video" /><span>آموزش</span></NavLink><NavLink to="/profile"><Icon name="user" /><span>پروفایل</span></NavLink></nav>
    <SupportChatPopup />
  </main>
}
